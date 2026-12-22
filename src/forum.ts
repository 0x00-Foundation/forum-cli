import { readFile } from 'node:fs/promises';
import { basename, extname } from 'node:path';
import type { operations } from './api/schema';
import { every } from './args';
import { call, type Api } from './client';
import { usage } from './errors';
import { absolute } from './format';
import { forumUrl } from './render';

type Query<O extends keyof operations> = NonNullable<operations[O]['parameters']['query']>;
export type Json<O> = O extends { requestBody?: { content: { 'application/json': infer B } } } ? B : never;
type CommentKind = operations['postByKindByIdComments']['parameters']['path']['kind'];
type ThreadInput = Json<operations['postThreads']>;
type ArticleInput = Json<operations['postArticles']>;

export type Target = keyof typeof TARGETS;
export type NewArticle = Omit<ArticleInput, 'published' | 'draft' | 'summary'> & { summary?: string; draft?: boolean };

export const SORTS = every<NonNullable<Query<'getThreads'>['sort']>>()([
	'active',
	'new',
	'top-week',
	'top-month',
	'top-all',
]);
export const SEARCH_TYPES = every<NonNullable<Query<'getSearch'>['type']>>()([
	'all',
	'docs',
	'articles',
	'threads',
	'rfcs',
	'comments',
	'members',
]);
export const LANGS = every<NonNullable<Query<'getSearch'>['lang']>>()(['en', 'zh-CN']);
export const THREAD_KINDS = every<NonNullable<Json<operations['postThreads']>['kind']>>()([
	'discussion',
	'question',
	'showcase',
]);
export type TokenScope = NonNullable<Json<operations['postCliLogin']>['scopes']>[number];
export const MEMBER_SCOPES = ['read', 'post', 'comment', 'upload', 'notifications'] as const;
export const STAFF_SCOPES = ['moderate', 'admin'] as const;
export type StaffScope = (typeof STAFF_SCOPES)[number];
export const TOKEN_SCOPES = every<TokenScope>()([...MEMBER_SCOPES, ...STAFF_SCOPES] as const);
export const STAFF_TOKEN_DAYS = 7;
export const staffIn = (scopes: readonly string[]) => STAFF_SCOPES.filter((s) => scopes.includes(s));
export const TARGETS = { thread: 'threads', article: 'articles', rfc: 'rfcs' } as const satisfies Record<
	string,
	CommentKind
>;
export const TARGET_NAMES = Object.keys(TARGETS) as (keyof typeof TARGETS)[];

const IMAGES: Record<string, string> = {
	'.png': 'image/png',
	'.jpg': 'image/jpeg',
	'.jpeg': 'image/jpeg',
	'.webp': 'image/webp',
	'.gif': 'image/gif',
	'.avif': 'image/avif',
};

const commentsOf = (api: Api, kind: CommentKind, id: number, page?: number) =>
	call(api.GET('/{kind}/{id}/comments', { params: { path: { kind, id }, query: { page } } }));

export async function thread(api: Api, id: number, page?: number) {
	const [t, comments] = await Promise.all([
		call(api.GET('/threads/{id}', { params: { path: { id } } })),
		commentsOf(api, 'threads', id, page),
	]);
	return { ...t, comments };
}

export async function article(api: Api, id: number, page?: number) {
	const a = await call(api.GET('/articles/{id}', { params: { path: { id } } }));
	return { ...a, comments: a.article.published ? await commentsOf(api, 'articles', id, page) : null };
}

export async function rfc(api: Api, id: number, page?: number) {
	const [r, comments] = await Promise.all([
		call(api.GET('/rfcs/{id}', { params: { path: { id } } })),
		commentsOf(api, 'rfcs', id, page),
	]);
	return { ...r, comments };
}

export async function upload(api: Api, site: string, file: string) {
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
	return { url: absolute(site, url), markdown: `![](${url})` };
}

export async function postThread(api: Api, site: string, input: Omit<ThreadInput, 'draft'>) {
	const { id } = await call(api.POST('/threads', { body: input }));
	return { id, url: forumUrl(site, `/t/${id}`) };
}

export async function writeArticle(api: Api, site: string, { draft, summary, ...rest }: NewArticle) {
	const published = !draft;
	const { id } = await call(api.POST('/articles', { body: { ...rest, summary: summary ?? '', published } }));
	return { id, published, url: forumUrl(site, `/a/${id}`) };
}

export async function comment(api: Api, site: string, on: Target, id: number, body: string, parent?: number) {
	const path = { kind: TARGETS[on], id };
	const r = await call(api.POST('/{kind}/{id}/comments', { params: { path }, body: { body, parent } }));
	return { id: r.id, url: forumUrl(site, `/c/${r.id}`) };
}
