import { id, oneOf, required } from '../args';
import type { Command, Context } from '../cli';
import { date, type Style } from '../format';
import { needBody } from '../input';
import { admin, BOARD_KINDS, moderate, RFC_STATUSES, TICKET_STATUSES } from '../staff';
import type { StaffScope } from '../forum';

type Staff = Omit<Command, 'group' | 'scope'>;

const done = (ctx: Context, r: unknown, message: string) => ctx.print(r, () => [message]);
const board = (ctx: Context) => ctx.opts.board;
const where = (ctx: Context) => (board(ctx) ? `board ${board(ctx)}` : 'the site');
const groupId = (ctx: Context) => id(ctx.args[0], 'group id');

interface Group {
	id: number;
	name: string;
	space_slug: string | null;
	builtin: string | null;
	bindings: { id: number; policy: string; resource: string }[];
	members: { name: string | null }[];
}

const groupLines = (s: Style, g: Group) => [
	`${s.accent(String(g.id).padEnd(6))} ${s.bold(g.name)}${g.space_slug ? s.dim(` · ${g.space_slug}`) : ''}${g.builtin ? s.dim(' · built in') : ''}`,
	...g.bindings.map((b) => `       ${s.dim(`binding ${b.id}`)} ${b.policy} @ ${b.resource}`),
	...(g.members.length ? [`       ${s.dim('members')} ${g.members.map((m) => m.name ?? '?').join(', ')}`] : []),
];

const moderation: Staff[] = [
	{
		name: 'topic-create',
		usage: '--slug s --name n [--description d]',
		summary: 'Create a topic',
		run: async (ctx) => {
			const { opts } = ctx;
			const topic = {
				slug: required(opts.slug, '--slug'),
				name: required(opts.name, '--name'),
				description: opts.description ?? '',
			};
			const r = await moderate.createTopic(ctx.api, topic);
			done(ctx, r, `Created topic #${r.slug}.`);
		},
	},
	{
		name: 'topic-edit',
		usage: '<slug> [--name n] [--description d]',
		summary: 'Rename or describe a topic',
		run: async (ctx) => {
			const slug = required(ctx.args[0], 'topic slug');
			const r = await moderate.editTopic(ctx.api, slug, { name: ctx.opts.name, description: ctx.opts.description });
			done(ctx, r, `Saved topic #${slug}.`);
		},
	},
	{
		name: 'article-lock',
		usage: '<id> [--unlock]',
		summary: 'Lock the comments of an article, or unlock them with --unlock',
		run: async (ctx) => {
			const n = id(ctx.args[0], 'article id');
			const locked = !ctx.opts.unlock;
			done(ctx, await moderate.lockArticle(ctx.api, n, locked), locked ? `Locked #${n}.` : `Unlocked #${n}.`);
		},
	},
	{
		name: 'article-feature',
		usage: '<id> [--unfeature]',
		summary: 'Feature an article on the blog, or stop featuring it with --unfeature',
		run: async (ctx) => {
			const n = id(ctx.args[0], 'article id');
			const r = await moderate.featureArticle(ctx.api, n, !ctx.opts.unfeature);
			done(ctx, r, r.featured_at ? `Featured #${n} since ${date(r.featured_at)}.` : `#${n} is no longer featured.`);
		},
	},
	{
		name: 'article-pin',
		usage: '<id> <board> [--unpin]',
		summary: 'Pin an article in a board, or unpin it with --unpin',
		run: async (ctx) => {
			const n = id(ctx.args[0], 'article id');
			const where = required(ctx.args[1], 'board');
			const pinned = !ctx.opts.unpin;
			const r = await moderate.pinArticle(ctx.api, n, where, pinned);
			done(ctx, r, pinned ? `Pinned #${n} in ${where}.` : `Unpinned #${n} in ${where}.`);
		},
	},
	{
		name: 'rfc-status',
		usage: `<id> <${RFC_STATUSES.join('|')}> --note text`,
		summary: 'Move an RFC to another status, with a note',
		run: async (ctx) => {
			const n = id(ctx.args[0], 'RFC id');
			const status = oneOf(RFC_STATUSES, required(ctx.args[1], 'status'), 'status')!;
			const r = await moderate.decideRfc(ctx.api, n, status, required(ctx.opts.note, '--note'));
			done(ctx, r, `RFC #${n} is now ${status}.`);
		},
	},
	{
		name: 'ticket-update',
		usage: `<id> [--status ${TICKET_STATUSES.join('|')}] [--assignee name|none]`,
		summary: 'Change the status or assignee of a ticket',
		run: async (ctx) => {
			const n = id(ctx.args[0], 'ticket id');
			const status = oneOf(TICKET_STATUSES, ctx.opts.status, '--status');
			const assignee = ctx.opts.assignee === 'none' ? null : ctx.opts.assignee;
			done(ctx, await moderate.updateTicket(ctx.api, n, { status, assignee }), `Updated ticket #${n}.`);
		},
	},
	{
		name: 'revision-restore',
		usage: '<revision-id>',
		summary: 'Restore an earlier version of a thread, article or comment',
		run: async (ctx) => {
			const r = await moderate.restoreRevision(ctx.api, id(ctx.args[0], 'revision id'));
			ctx.print({ ...r, url: `${ctx.site}${r.href}` }, (x) => [`Restored: ${x.url}`]);
		},
	},
];

const administration: Staff[] = [
	{
		name: 'announce',
		usage: '--title T',
		summary: 'Post an announcement; the body comes from --body, --file or standard input',
		run: async (ctx) => {
			const body = { title: required(ctx.opts.title, '--title'), body: await needBody(ctx) };
			const r = await admin.announce(ctx.api, body);
			done(ctx, r, `Posted announcement #${r.id}.`);
		},
	},
	{
		name: 'announcement-delete',
		usage: '<id>',
		summary: 'Delete an announcement',
		run: async (ctx) => {
			const n = id(ctx.args[0], 'announcement id');
			done(ctx, await admin.deleteAnnouncement(ctx.api, n), `Deleted announcement #${n}.`);
		},
	},
	{
		name: 'board-create',
		usage: '--slug s --name n [--description d] [--kind flat|projects]',
		summary: 'Create a board',
		run: async (ctx) => {
			const { opts } = ctx;
			const kinds = Object.keys(BOARD_KINDS) as (keyof typeof BOARD_KINDS)[];
			const r = await admin.createBoard(ctx.api, {
				slug: required(opts.slug, '--slug'),
				name: required(opts.name, '--name'),
				description: opts.description ?? '',
				kind: oneOf(kinds, opts.kind, '--kind') ?? 'flat',
			});
			done(ctx, r, `Created board ${r.slug}.`);
		},
	},
	{
		name: 'board-edit',
		usage: '<board> [--name n] [--description d] [--intro text] [--cover url]',
		summary: 'Edit a board; what you leave out stays',
		run: async (ctx) => {
			const slug = required(ctx.args[0], 'board');
			const { name, description, intro, cover } = ctx.opts;
			done(ctx, await admin.editBoard(ctx.api, slug, { name, description, intro, cover }), `Saved board ${slug}.`);
		},
	},
	{
		name: 'board-topics',
		usage: '<board> <topic>...',
		summary: 'Choose the topics of a board',
		run: async (ctx) => {
			const slug = required(ctx.args[0], 'board');
			const r = await admin.setBoardTopics(ctx.api, slug, ctx.args.slice(1));
			ctx.print(r, (list) => [`${slug}: ${list.map((t) => `#${t.slug}`).join(' ') || 'no topics'}`]);
		},
	},
	{
		name: 'space-edit',
		usage: '<board> <project> --name n --summary s [--repo url] [--homepage url]',
		summary: 'Edit a project',
		run: async (ctx) => {
			const [b, p] = [required(ctx.args[0], 'board'), required(ctx.args[1], 'project')];
			const edit = {
				name: required(ctx.opts.name, '--name'),
				summary: required(ctx.opts.summary, '--summary'),
				repo_url: ctx.opts.repo,
				homepage: ctx.opts.homepage,
			};
			done(ctx, await admin.editSpace(ctx.api, b, p, edit), `Saved ${b}/${p}.`);
		},
	},
	{
		name: 'space-delete',
		usage: '<board> <project>',
		summary: 'Delete a project',
		run: async (ctx) => {
			const [b, p] = [required(ctx.args[0], 'board'), required(ctx.args[1], 'project')];
			done(ctx, await admin.deleteSpace(ctx.api, b, p), `Deleted ${b}/${p}.`);
		},
	},
	{
		name: 'access',
		usage: '[--board b]',
		summary: 'Groups, their bindings and members, of the site or of a board',
		run: async (ctx) => {
			const r = await admin.access(ctx.api, board(ctx));
			ctx.print(r, (x) => [ctx.s.dim(x.scope), ...x.groups.flatMap((g) => groupLines(ctx.s, g))]);
		},
	},
	{
		name: 'group-create',
		usage: '--name n [--description d] [--board b [--space project]]',
		summary: 'Create a group of the site or of a board',
		run: async (ctx) => {
			const g = {
				name: required(ctx.opts.name, '--name'),
				description: ctx.opts.description ?? '',
				space: ctx.opts.space,
			};
			done(ctx, await admin.createGroup(ctx.api, board(ctx), g), `Created group ${g.name} in ${where(ctx)}.`);
		},
	},
	{
		name: 'group-edit',
		usage: '<group-id> --name n [--description d] [--board b]',
		summary: 'Rename or describe a group',
		run: async (ctx) => {
			const g = { name: required(ctx.opts.name, '--name'), description: ctx.opts.description ?? '' };
			done(ctx, await admin.editGroup(ctx.api, board(ctx), groupId(ctx), g), `Saved group ${groupId(ctx)}.`);
		},
	},
	{
		name: 'group-delete',
		usage: '<group-id> [--board b]',
		summary: 'Delete a group',
		run: async (ctx) => done(ctx, await admin.deleteGroup(ctx.api, board(ctx), groupId(ctx)), 'Deleted.'),
	},
	{
		name: 'bind',
		usage: '<group-id> <policy> <resource> [--board b]',
		summary: 'Bind a policy to a group at a resource',
		run: async (ctx) => {
			const grant = { policy: required(ctx.args[1], 'policy'), resource: required(ctx.args[2], 'resource') };
			const r = await admin.bind(ctx.api, board(ctx), groupId(ctx), grant);
			done(ctx, r, `Bound ${grant.policy} @ ${grant.resource}.`);
		},
	},
	{
		name: 'unbind',
		usage: '<group-id> <binding-id> [--board b]',
		summary: 'Remove a policy binding from a group',
		run: async (ctx) => {
			const binding = id(ctx.args[1], 'binding id');
			done(ctx, await admin.unbind(ctx.api, board(ctx), groupId(ctx), binding), 'Removed.');
		},
	},
	{
		name: 'member-add',
		usage: '<group-id> <name> [--board b]',
		summary: 'Add a member to a group',
		run: async (ctx) => {
			const name = required(ctx.args[1], 'member name');
			done(ctx, await admin.addMember(ctx.api, board(ctx), groupId(ctx), name), `Added ${name}.`);
		},
	},
	{
		name: 'member-remove',
		usage: '<group-id> <name> [--board b]',
		summary: 'Remove a member from a group',
		run: async (ctx) => {
			const name = required(ctx.args[1], 'member name');
			done(ctx, await admin.removeMember(ctx.api, board(ctx), groupId(ctx), name), `Removed ${name}.`);
		},
	},
];

const under = (prefix: string, scope: StaffScope, group: Command['group'], list: Staff[]): Command[] =>
	list.map((c) => ({ ...c, name: `${prefix} ${c.name}`, scope, group }));

export const staffCommands: Command[] = [
	...under('moderate', 'moderate', 'Moderation', moderation),
	...under('admin', 'admin', 'Administration', administration),
];
