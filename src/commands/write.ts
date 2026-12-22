import { readFile } from 'node:fs/promises';
import { basename, extname } from 'node:path';
import type { operations } from '../api/schema';
import { every, id, oneOf, required } from '../args';
import { call } from '../client';
import type { Command, Context } from '../cli';
import { usage } from '../errors';
import { absolute } from '../format';
import { body, list, needBody } from '../input';
import { forumUrl } from '../render';

type Json<O> = O extends { requestBody?: { content: { 'application/json': infer B } } } ? B : never;
type ModAction = Json<operations['postThreadsByIdModerate']>['action'];
type CommentKind = operations['postByKindByIdComments']['parameters']['path']['kind'];

const KINDS = every<NonNullable<Json<operations['postThreads']>['kind']>>()(['discussion', 'question', 'showcase']);
const ACTIONS = every<ModAction>()(['pin', 'unpin', 'lock', 'unlock', 'delete']);
const TARGETS = { thread: 'threads', article: 'articles', rfc: 'rfcs' } as const satisfies Record<string, CommentKind>;
const IMAGES: Record<string, string> = {
	'.png': 'image/png',
	'.jpg': 'image/jpeg',
	'.jpeg': 'image/jpeg',
	'.webp': 'image/webp',
	'.gif': 'image/gif',
	'.avif': 'image/avif',
};

function created(ctx: Context, r: { id: number }, verb: string, path: string, hint?: string) {
	const url = forumUrl(ctx.site, path);
	ctx.print({ ...r, url }, () => [`${verb}: ${url}`, ...(hint ? [ctx.s.dim(hint)] : [])]);
}

const done = (ctx: Context, r: unknown, message: string) => ctx.print(r, () => [message]);

const TARGET_NAMES = Object.keys(TARGETS) as (keyof typeof TARGETS)[];
const target = (name: string | undefined) =>
	TARGETS[oneOf(TARGET_NAMES, required(name, 'thread, article or rfc'), 'target')!];

export const writeCommands: Command[] = [
	{
		name: 'post',
		group: 'Writing',
		usage: '--board b [--space s] --title T [--kind k] [--topics a,b]',
		summary: 'Start a thread',
		run: async (ctx) => {
			const { api, opts } = ctx;
			const input = {
				board: required(opts.board, '--board'),
				space: opts.space,
				title: required(opts.title, '--title'),
				body: await needBody(ctx),
				kind: oneOf(KINDS, opts.kind, '--kind'),
				topics: list(opts.topics),
			};
			const r = await call(api.POST('/threads', { body: input }));
			created(ctx, r, `Posted #${r.id}`, `/t/${r.id}`);
		},
	},
	{
		name: 'edit-thread',
		group: 'Writing',
		usage: '<id> [--title T] [--kind k] [--topics a,b] [body]',
		summary: 'Edit a thread; what you leave out stays',
		run: async (ctx) => {
			const { api, args, opts } = ctx;
			const n = id(args[0]);
			const { thread } = await call(api.GET('/threads/{id}', { params: { path: { id: n } } }));
			const input = {
				title: opts.title ?? thread.title,
				body: (await body(ctx)) ?? thread.body,
				kind: oneOf(KINDS, opts.kind, '--kind') ?? thread.kind,
				topics: list(opts.topics) ?? thread.topics.map((t) => t.slug),
			};
			const r = await call(api.PATCH('/threads/{id}', { params: { path: { id: n } }, body: input }));
			done(ctx, r, `Saved #${n}.`);
		},
	},
	{
		name: 'delete-thread',
		group: 'Writing',
		usage: '<id>',
		summary: 'Delete your thread',
		run: async (ctx) => {
			const n = id(ctx.args[0]);
			done(ctx, await call(ctx.api.DELETE('/threads/{id}', { params: { path: { id: n } } })), `Deleted #${n}.`);
		},
	},
	{
		name: 'mod',
		group: 'Writing',
		usage: '<id> pin|unpin|lock|unlock|delete',
		summary: 'Moderate a thread',
		run: async (ctx) => {
			const n = id(ctx.args[0]);
			const action = oneOf(ACTIONS, required(ctx.args[1], 'action'), 'action')!;
			const r = await call(ctx.api.POST('/threads/{id}/moderate', { params: { path: { id: n } }, body: { action } }));
			done(ctx, r, 'Done.');
		},
	},
	{
		name: 'accept',
		group: 'Writing',
		usage: '<thread-id> <comment-id|none>',
		summary: 'Mark the answer to your question',
		run: async (ctx) => {
			const n = id(ctx.args[0]);
			const answer = required(ctx.args[1], 'comment id, or none');
			const comment = answer === 'none' ? null : id(answer, 'comment id');
			const r = await call(ctx.api.POST('/threads/{id}/accepted', { params: { path: { id: n } }, body: { comment } }));
			done(ctx, r, comment ? `Accepted c${comment}.` : 'Cleared the answer.');
		},
	},
	{
		name: 'write',
		group: 'Writing',
		usage: '--title T [--summary S] [--cover url] [--topics a,b] [--project p] [--series s] [--draft]',
		summary: 'Publish an article, or save it as a draft',
		run: async (ctx) => {
			const { api, opts } = ctx;
			const input = {
				title: required(opts.title, '--title'),
				summary: opts.summary ?? '',
				cover: opts.cover,
				body: await needBody(ctx),
				topics: list(opts.topics),
				project: opts.project,
				series: opts.series,
				published: !opts.draft,
			};
			const r = await call(api.POST('/articles', { body: input }));
			const hint = opts.draft ? undefined : `Put it in a board with: 0x00-forum publish ${r.id} <board>`;
			created(ctx, r, `${opts.draft ? 'Saved draft' : 'Published'} #${r.id}`, `/a/${r.id}`, hint);
		},
	},
	{
		name: 'edit-article',
		group: 'Writing',
		usage: '<id> [--title T] [--summary S] [--cover url] [--topics a,b] [--publish|--draft] [body]',
		summary: 'Edit an article; what you leave out stays',
		run: async (ctx) => {
			const { api, args, opts } = ctx;
			if (opts.publish && opts.draft) throw usage('--publish and --draft contradict each other');
			const n = id(args[0]);
			const { article: a } = await call(api.GET('/articles/{id}', { params: { path: { id: n } } }));
			const input = {
				title: opts.title ?? a.title,
				summary: opts.summary ?? a.summary,
				cover: opts.cover ?? a.cover ?? undefined,
				body: (await body(ctx)) ?? a.body,
				topics: list(opts.topics) ?? a.topics.map((t) => t.slug),
				project: opts.project ?? a.project ?? undefined,
				series: opts.series ?? a.series ?? undefined,
				series_order: a.series_order ?? undefined,
				published: opts.publish ? true : opts.draft ? false : !!a.published,
			};
			const r = await call(api.PATCH('/articles/{id}', { params: { path: { id: n } }, body: input }));
			done(ctx, r, `Saved #${n}${input.published ? '' : ' as a draft'}.`);
		},
	},
	{
		name: 'delete-article',
		group: 'Writing',
		usage: '<id>',
		summary: 'Delete your article',
		run: async (ctx) => {
			const n = id(ctx.args[0]);
			done(ctx, await call(ctx.api.DELETE('/articles/{id}', { params: { path: { id: n } } })), `Deleted #${n}.`);
		},
	},
	{
		name: 'publish',
		group: 'Writing',
		usage: '<article-id> <board>',
		summary: 'Put a published article into a board',
		run: async (ctx) => {
			const path = { id: id(ctx.args[0], 'article id'), board: required(ctx.args[1], 'board') };
			done(ctx, await call(ctx.api.PUT('/articles/{id}/boards/{board}', { params: { path } })), `In ${path.board}.`);
		},
	},
	{
		name: 'unpublish',
		group: 'Writing',
		usage: '<article-id> <board>',
		summary: 'Take an article out of a board',
		run: async (ctx) => {
			const path = { id: id(ctx.args[0], 'article id'), board: required(ctx.args[1], 'board') };
			const r = await call(ctx.api.DELETE('/articles/{id}/boards/{board}', { params: { path } }));
			done(ctx, r, `Taken out of ${path.board}.`);
		},
	},
	{
		name: 'comment',
		group: 'Writing',
		usage: '<thread|article|rfc> <id> [--reply <comment-id>]',
		summary: 'Comment, or reply to a comment',
		run: async (ctx) => {
			const path = { kind: target(ctx.args[0]), id: id(ctx.args[1]) };
			const input = {
				body: await needBody(ctx),
				parent: ctx.opts.reply ? id(ctx.opts.reply, 'comment id') : undefined,
			};
			const r = await call(ctx.api.POST('/{kind}/{id}/comments', { params: { path }, body: input }));
			created(ctx, r, `Commented c${r.id}`, `/c/${r.id}`);
		},
	},
	{
		name: 'edit-comment',
		group: 'Writing',
		usage: '<id>',
		summary: 'Edit your comment',
		run: async (ctx) => {
			const n = id(ctx.args[0], 'comment id');
			const input = { body: await needBody(ctx) };
			done(ctx, await call(ctx.api.PATCH('/comments/{id}', { params: { path: { id: n } }, body: input })), 'Saved.');
		},
	},
	{
		name: 'delete-comment',
		group: 'Writing',
		usage: '<id>',
		summary: 'Delete your comment',
		run: async (ctx) => {
			const n = id(ctx.args[0], 'comment id');
			done(ctx, await call(ctx.api.DELETE('/comments/{id}', { params: { path: { id: n } } })), `Deleted c${n}.`);
		},
	},
	{
		name: 'upload',
		group: 'Writing',
		usage: '<image>',
		summary: 'Upload an image and print its URL',
		run: async ({ api, args, site, s, print }) => {
			const file = required(args[0], 'image path');
			const type = IMAGES[extname(file).toLowerCase()];
			if (!type) throw usage(`${basename(file)}: not a PNG, JPEG, WebP, GIF or AVIF file`);
			const bytes = new Uint8Array(await readFile(file));
			const { url } = await call(
				api.POST('/uploads', {
					body: bytes as unknown as string,
					bodySerializer: (b) => b,
					headers: { 'content-type': type },
				}),
			);
			const r = { url: absolute(site, url), markdown: `![](${url})` };
			print(r, () => [r.url, s.dim(`Markdown: ${r.markdown}`)]);
		},
	},
];
