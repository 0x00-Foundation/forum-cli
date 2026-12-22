import type { components, operations } from '../api/schema';
import { every, id, oneOf, page, required } from '../args';
import { call, connect } from '../client';
import type { Command, Context } from '../cli';
import { envToken, forget, save } from '../config';
import { siteError, usage } from '../errors';
import { date, type Style } from '../format';
import { articleLine, more, noticeLine, rfcLine } from '../render';

type NoticeQuery = NonNullable<operations['getNotifications']['parameters']['query']>;
type Device = components['schemas']['Device'];

const FILTERS = every<NonNullable<NoticeQuery['filter']>>()(['all', 'unread', 'mentions']);

async function signedIn(api: Context['api']) {
	const { user } = await call(api.GET('/session'));
	if (!user) throw siteError('auth', 401);
	return user;
}

async function readToken({ args, io }: Context): Promise<string> {
	const value = args[1] ?? (io.interactive ? undefined : (await io.stdin()).trim());
	return required(value, 'token: give it as an argument or on standard input');
}

function deviceLine(s: Style, d: Device): string {
	const what = d.client === 1 ? 'command line' : 'browser';
	const agent = d.user_agent ? ` ${s.dim(d.user_agent)}` : '';
	const when = `signed in ${date(d.created_at)} · last used ${date(d.last_used_at)} · expires ${date(d.expires_at)}`;
	return `${s.accent(String(d.id).padEnd(6))} ${s.bold(what)}${d.current ? s.warn(' (this one)') : ''}${agent}\n       ${s.dim(when)}`;
}

export const accountCommands: Command[] = [
	{
		name: 'auth',
		group: 'Account',
		usage: 'token [<value>]',
		summary: 'Save a personal access token (or read it from standard input)',
		run: async (ctx) => {
			if (ctx.args[0] !== 'token') throw usage('expected: auth token [<value>]');
			const token = await readToken(ctx);
			const user = await signedIn(connect({ ...ctx.conn, token }));
			save(ctx.io.env, { site: ctx.site, token });
			if (envToken(ctx.io.env)) ctx.io.stderr('Note: FORUM_CLI_TOKEN is set and overrides the saved token.\n');
			ctx.print({ site: ctx.site, name: user.name }, (r) => [
				`Signed in to ${r.site} as ${ctx.s.bold(r.name ?? '(no name yet)')}.`,
			]);
		},
	},
	{
		name: 'whoami',
		group: 'Account',
		usage: '',
		summary: 'Who you are signed in as',
		run: async ({ api, s, site, print }) => {
			const user = await signedIn(api);
			print(user, (u) => [
				`${s.bold(u.name ?? '(no name yet)')} <${u.email}>`,
				s.dim(
					`${site} · member since ${date(u.created_at)}${u.github_login ? ` · github.com/${u.github_login}` : ''} · ${u.unread_notifications} unread`,
				),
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
		name: 'devices',
		group: 'Account',
		usage: '',
		summary: 'Signed-in browsers and terminals',
		run: async ({ api, s, print }) => {
			const rows = await call(api.GET('/security/devices'));
			print(rows, (list) => list.map((d) => deviceLine(s, d)));
		},
	},
	{
		name: 'signout-device',
		group: 'Account',
		usage: '<id>',
		summary: 'Sign one of them out',
		run: async ({ api, args, io, print }) => {
			const n = id(args[0]);
			const current = (await call(api.GET('/security/devices'))).find((d) => d.current)?.id === n;
			const r = await call(api.DELETE('/security/devices/{id}', { params: { path: { id: n } } }));
			if (current && !envToken(io.env)) forget(io.env);
			print({ ...r, current }, () => [current ? 'Signed out this terminal.' : `Signed out device ${n}.`]);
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
