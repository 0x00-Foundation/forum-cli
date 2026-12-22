import type { components, operations } from '../api/schema';
import { every, id, oneOf, page, required } from '../args';
import { call, connect } from '../client';
import type { Command, Context } from '../cli';
import { envToken, forget, save } from '../config';
import { CliError, siteError, usage } from '../errors';
import { date, type Style } from '../format';
import { staffIn, TOKEN_SCOPES } from '../forum';
import { tokenInfo, type TokenInfo } from '../staff';
import { list } from '../input';
import type { Io } from '../io';
import { articleLine, more, noticeLine, rfcLine } from '../render';

type NoticeQuery = NonNullable<operations['getNotifications']['parameters']['query']>;
type Api = Context['api'];
type Started = components['schemas']['CliLogin'];

const FILTERS = every<NonNullable<NoticeQuery['filter']>>()(['all', 'unread', 'mentions']);

async function signedIn(api: Api) {
	const { user } = await call(api.GET('/session'));
	if (!user) throw siteError('auth', 401);
	return user;
}

const expiry = (s: Style, t: TokenInfo) => [
	s.dim(
		t.fixed_expiry
			? `Expires ${date(t.expires_at)}${t.staff ? ', however much it is used' : ''}.`
			: `Expires ${date(t.expires_at)} unless it is used before then.`,
	),
];

async function readToken({ args, io }: Context): Promise<string> {
	const value = args[1] ?? (io.interactive ? undefined : (await io.stdin()).trim());
	return required(value, 'token: give it as an argument or on standard input');
}

const scopesOf = (value: string | undefined) =>
	value === undefined ? undefined : list(value)!.map((x) => oneOf(TOKEN_SCOPES, x, '--scope')!);

async function approved(api: Api, io: Io, { device_code, expires_in, interval }: Started) {
	for (let waited = 0; waited < expires_in; waited += interval) {
		await io.sleep(interval * 1000);
		try {
			return await call(api.POST('/cli/token', { body: { device_code } }));
		} catch (e) {
			if (!(e instanceof CliError && e.code === 'PENDING')) throw e;
		}
	}
	throw new CliError('LOGIN_EXPIRED', 'auth', 'The code expired before it was approved; run `0x00-forum login` again.');
}

export const accountCommands: Command[] = [
	{
		name: 'login',
		group: 'Account',
		usage: `[--scope ${TOKEN_SCOPES.join(',')}] [--no-browser]`,
		summary: 'Sign in by approving a code in the browser; asks for the member scopes unless --scope names others',
		run: async ({ conn, io, opts, s, site, print }) => {
			const scopes = scopesOf(opts.scope);
			const api = connect({ ...conn, token: null });
			const started = await call(api.POST('/cli/login', { body: { scopes } }));
			io.stderr(`Approve this sign-in with the code ${s.bold(started.user_code)} at\n  ${started.verify_url}\n`);
			if (!opts['no-browser']) io.open(started.verify_url);
			const { token, user } = await approved(api, io, started);
			const info = await tokenInfo({ ...conn, token })!;
			save(io.env, { site, token, staff: staffIn(info.scopes) });
			if (envToken(io.env)) io.stderr('Note: FORUM_CLI_TOKEN is set and overrides the saved token.\n');
			print({ site, name: user?.name ?? null, token: info }, (r) => [
				`Signed in to ${r.site} as ${s.bold(r.name ?? '(no name yet)')} with ${r.token.scopes.join(', ')}.`,
				...expiry(s, r.token),
			]);
		},
	},
	{
		name: 'logout',
		group: 'Account',
		usage: '',
		summary: 'Revoke the token on the site and forget it here',
		run: async ({ api, conn, io, print }) => {
			if (conn.token) await call(api.POST('/auth/logout'));
			forget(io.env);
			const kept = envToken(io.env) ? ' The token came from FORUM_CLI_TOKEN; unset it.' : '';
			print({ revoked: !!conn.token }, (r) => [`${r.revoked ? 'Signed out.' : 'Not signed in.'}${kept}`]);
		},
	},
	{
		name: 'auth',
		group: 'Account',
		usage: 'token [<value>]',
		summary: 'Save a personal access token (or read it from standard input)',
		run: async (ctx) => {
			if (ctx.args[0] !== 'token') throw usage('expected: auth token [<value>]');
			const token = await readToken(ctx);
			const { user } = await call(connect({ ...ctx.conn, token }).GET('/session'));
			if (!user)
				throw new CliError(
					'AUTH_REQUIRED',
					'auth',
					'The site did not accept this token, or it lacks the read scope.',
					401,
				);
			const info = await tokenInfo({ ...ctx.conn, token })!;
			save(ctx.io.env, { site: ctx.site, token, staff: staffIn(info.scopes) });
			if (envToken(ctx.io.env)) ctx.io.stderr('Note: FORUM_CLI_TOKEN is set and overrides the saved token.\n');
			ctx.print({ site: ctx.site, name: user.name, token: info }, (r) => [
				`Signed in to ${r.site} as ${ctx.s.bold(r.name ?? '(no name yet)')} with ${r.token.scopes.join(', ')}.`,
				...expiry(ctx.s, r.token),
			]);
		},
	},
	{
		name: 'whoami',
		group: 'Account',
		usage: '',
		summary: 'Who you are signed in as',
		run: async ({ api, conn, s, site, print }) => {
			const [user, token] = await Promise.all([signedIn(api), tokenInfo(conn)]);
			print({ ...user, token }, (u) => [
				`${s.bold(u.name ?? '(no name yet)')} <${u.email}>`,
				s.dim(
					`${site} · member since ${date(u.created_at)}${u.github_login ? ` · github.com/${u.github_login}` : ''} · ${u.unread_notifications} unread`,
				),
				...(u.token ? [`Token ${u.token.name}: ${u.token.scopes.join(', ')}`, ...expiry(s, u.token)] : []),
			]);
		},
	},
	{
		name: 'rename',
		group: 'Account',
		usage: '<name>',
		summary: 'Set your forum name',
		run: async ({ api, args, s, print }) => {
			const r = await call(api.PATCH('/session', { body: { name: required(args[0], 'name') } }));
			print(r, ({ user }) => [`You are now ${s.bold(user?.name ?? '')}.`]);
		},
	},
	{
		name: 'notifications',
		group: 'Account',
		usage: '[--filter all|unread|mentions] [--page n]',
		summary: 'Your notifications',
		run: async ({ api, opts, s, site, print }) => {
			const query = { filter: oneOf(FILTERS, opts.filter, '--filter'), page: page(opts.page) };
			const r = await call(api.GET('/notifications', { params: { query } }));
			print(r, ({ rows, unread, more: next }) => [
				s.dim(`${unread} unread`),
				...rows.map((n) => noticeLine(s, site, n)),
				...more(s, next),
			]);
		},
	},
	{
		name: 'mark-read',
		group: 'Account',
		usage: '[<id>]',
		summary: 'Mark one notification read, or all of them',
		run: async ({ api, args, print }) => {
			const target = args[0] === undefined ? null : id(args[0]);
			const r = await call(api.POST('/notifications/read', { body: { id: target } }));
			print(r, ({ unread }) => [`${unread} unread.`]);
		},
	},
	{
		name: 'drafts',
		group: 'Account',
		usage: '',
		summary: 'Your unpublished articles and RFCs',
		run: async ({ api, s, print }) => {
			const r = await call(api.GET('/drafts'));
			print(r, ({ articles, rfcs }) => [
				...articles.map((a) => articleLine(s, a)),
				...rfcs.map((x) => rfcLine(s, x)),
				...(articles.length || rfcs.length ? [] : [s.dim('No drafts.')]),
			]);
		},
	},
];
