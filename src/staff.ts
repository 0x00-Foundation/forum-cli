import type { operations, paths } from './api/schema';
import { every } from './args';
import { call, raw, type Api, type Connection } from './client';
import { CliError, usage } from './errors';
import { STAFF_SCOPES, type Json, type StaffScope } from './forum';

type Status<O extends 'patchRfcsByIdStatus' | 'patchTicketsById'> = Json<operations[O]>['status'];

export const RFC_STATUSES = every<Status<'patchRfcsByIdStatus'>>()([
	'draft',
	'discussion',
	'accepted',
	'rejected',
	'implemented',
	'withdrawn',
]);
export const TICKET_STATUSES = every<Status<'patchTicketsById'>>()([
	'open',
	'in_progress',
	'waiting',
	'resolved',
	'closed',
]);
export const BOARD_KINDS = { flat: 0, projects: 2 } as const;
export const THREAD_ACTIONS = every<Json<operations['postThreadsByIdModerate']>['action']>()([
	'pin',
	'unpin',
	'lock',
	'unlock',
	'delete',
]);

type Method = 'get' | 'post' | 'put' | 'patch' | 'delete';
type StaffPath = {
	[P in keyof paths]: { [M in Method]: paths[P][M] extends undefined | never ? never : P }[Method];
}[keyof paths];
export type StaffKey = `${Uppercase<Method>} ${StaffPath}`;

export const STAFF_OPERATIONS = {
	'POST /topics': 'moderate',
	'PATCH /topics/{slug}': 'moderate',
	'POST /articles/{id}/lock': 'moderate',
	'POST /articles/{id}/featured': 'moderate',
	'POST /articles/{id}/boards/{board}/pin': 'moderate',
	'PATCH /rfcs/{id}/status': 'moderate',
	'PATCH /tickets/{id}': 'moderate',
	'POST /revisions/{id}/restore': 'moderate',
	'POST /announcements': 'admin',
	'DELETE /announcements/{id}': 'admin',
	'POST /boards': 'admin',
	'PATCH /boards/{board}': 'admin',
	'PUT /boards/{board}/topics': 'admin',
	'PATCH /boards/{board}/{space}': 'admin',
	'DELETE /boards/{board}/{space}': 'admin',
	'GET /site/access': 'admin',
	'POST /site/groups': 'admin',
	'PATCH /site/groups/{id}': 'admin',
	'DELETE /site/groups/{id}': 'admin',
	'POST /site/groups/{id}/policies': 'admin',
	'DELETE /site/groups/{id}/policies/{binding}': 'admin',
	'POST /site/groups/{id}/members': 'admin',
	'DELETE /site/groups/{id}/members/{name}': 'admin',
	'GET /boards/{board}/access': 'admin',
	'POST /boards/{board}/groups': 'admin',
	'PATCH /boards/{board}/groups/{id}': 'admin',
	'DELETE /boards/{board}/groups/{id}': 'admin',
	'POST /boards/{board}/groups/{id}/policies': 'admin',
	'DELETE /boards/{board}/groups/{id}/policies/{binding}': 'admin',
	'POST /boards/{board}/groups/{id}/members': 'admin',
	'DELETE /boards/{board}/groups/{id}/members/{name}': 'admin',
} as const satisfies Partial<Record<StaffKey, StaffScope>>;

interface Served {
	paths?: Record<string, Record<string, { tags?: string[]; 'x-scope'?: string }>>;
}

export async function discoverStaff(conn: Connection): Promise<StaffScope[]> {
	if (!conn.token) return [];
	const doc = (await raw(conn, 'GET', '/openapi.json')) as Served;
	const scopes = Object.values(doc.paths ?? {}).flatMap((ops) =>
		Object.values(ops).flatMap((op) => (op.tags?.includes('staff') && op['x-scope'] ? [op['x-scope']] : [])),
	);
	return STAFF_SCOPES.filter((s) => scopes.includes(s));
}

export const heldStaff = async (saved: { staff?: StaffScope[] } | null, conn: Connection) =>
	saved ? (saved.staff ?? []) : discoverStaff(conn);

export const missingScope = (scope: StaffScope) =>
	new CliError(
		'MISSING_SCOPE',
		'forbidden',
		`This needs a token with the ${scope} scope that your role still allows; sign in with \`0x00-forum login --scope read,${scope}\`.`,
	);

const id = (n: number) => ({ id: n });

export const moderate = {
	thread: (api: Api, thread: number, action: (typeof THREAD_ACTIONS)[number]) =>
		call(api.POST('/threads/{id}/moderate', { params: { path: id(thread) }, body: { action } })),

	createTopic: (api: Api, topic: { slug: string; name: string; description: string }) =>
		call(api.POST('/topics', { body: topic })),

	async editTopic(api: Api, slug: string, edit: { name?: string; description?: string }) {
		const { topic } = await call(api.GET('/topics/{slug}', { params: { path: { slug } } }));
		const body = { name: edit.name ?? topic.name, description: edit.description ?? topic.description };
		return call(api.PATCH('/topics/{slug}', { params: { path: { slug } }, body }));
	},

	lockArticle: (api: Api, article: number, locked: boolean) =>
		call(api.POST('/articles/{id}/lock', { params: { path: id(article) }, body: { locked } })),

	featureArticle: (api: Api, article: number, featured: boolean) =>
		call(api.POST('/articles/{id}/featured', { params: { path: id(article) }, body: { featured } })),

	pinArticle: (api: Api, article: number, board: string, pinned: boolean) =>
		call(api.POST('/articles/{id}/boards/{board}/pin', { params: { path: { id: article, board } }, body: { pinned } })),

	async decideRfc(api: Api, rfc: number, status: (typeof RFC_STATUSES)[number], note: string) {
		const { rfc: current } = await call(api.GET('/rfcs/{id}', { params: { path: id(rfc) } }));
		const body = { status, note, version: current.version };
		return call(api.PATCH('/rfcs/{id}/status', { params: { path: id(rfc) }, body }));
	},

	async updateTicket(
		api: Api,
		ticket: number,
		change: { status?: (typeof TICKET_STATUSES)[number]; assignee?: string | null },
	) {
		const page = await call(api.GET('/tickets/{id}', { params: { path: id(ticket) } }));
		const agent = change.assignee ? page.agents.find((a) => a.name === change.assignee) : undefined;
		if (change.assignee && !agent) throw usage(`${change.assignee} cannot be assigned tickets`);
		const assignee = change.assignee === undefined ? page.ticket.assignee_id : (agent?.id ?? null);
		const body = { status: change.status ?? page.ticket.status, version: page.ticket.version, assignee };
		return call(api.PATCH('/tickets/{id}', { params: { path: id(ticket) }, body }));
	},

	restoreRevision: (api: Api, revision: number) =>
		call(api.POST('/revisions/{id}/restore', { params: { path: id(revision) } })),
};

type GroupInput = { name: string; description: string; space?: string | null };

export const admin = {
	announce: (api: Api, announcement: { title: string; body: string }) =>
		call(api.POST('/announcements', { body: announcement })),

	deleteAnnouncement: (api: Api, announcement: number) =>
		call(api.DELETE('/announcements/{id}', { params: { path: id(announcement) } })),

	createBoard: (api: Api, board: { slug: string; name: string; description: string; kind: keyof typeof BOARD_KINDS }) =>
		call(api.POST('/boards', { body: { ...board, kind: BOARD_KINDS[board.kind] } })),

	async editBoard(
		api: Api,
		board: string,
		edit: { name?: string; description?: string; intro?: string; cover?: string },
	) {
		const { board: current } = await call(api.GET('/boards/{board}', { params: { path: { board } } }));
		const body = {
			name: edit.name ?? current.name,
			description: edit.description ?? current.description,
			intro: edit.intro ?? current.intro,
			cover: edit.cover ?? current.cover ?? undefined,
		};
		return call(api.PATCH('/boards/{board}', { params: { path: { board } }, body }));
	},

	setBoardTopics: (api: Api, board: string, topics: string[]) =>
		call(api.PUT('/boards/{board}/topics', { params: { path: { board } }, body: { topics } })),

	editSpace: (
		api: Api,
		board: string,
		space: string,
		edit: { name: string; summary: string; repo_url?: string; homepage?: string },
	) => call(api.PATCH('/boards/{board}/{space}', { params: { path: { board, space } }, body: edit })),

	deleteSpace: (api: Api, board: string, space: string) =>
		call(api.DELETE('/boards/{board}/{space}', { params: { path: { board, space } } })),

	access: (api: Api, board?: string) =>
		board ? call(api.GET('/boards/{board}/access', { params: { path: { board } } })) : call(api.GET('/site/access')),

	createGroup: (api: Api, board: string | undefined, g: GroupInput) => {
		const body = { name: g.name, description: g.description, space: g.space ?? null };
		return board
			? call(api.POST('/boards/{board}/groups', { params: { path: { board } }, body }))
			: call(api.POST('/site/groups', { body }));
	},

	editGroup: (api: Api, board: string | undefined, group: number, g: Omit<GroupInput, 'space'>) =>
		board
			? call(api.PATCH('/boards/{board}/groups/{id}', { params: { path: { board, id: group } }, body: g }))
			: call(api.PATCH('/site/groups/{id}', { params: { path: id(group) }, body: g })),

	deleteGroup: (api: Api, board: string | undefined, group: number) =>
		board
			? call(api.DELETE('/boards/{board}/groups/{id}', { params: { path: { board, id: group } } }))
			: call(api.DELETE('/site/groups/{id}', { params: { path: id(group) } })),

	bind: (api: Api, board: string | undefined, group: number, grant: { policy: string; resource: string }) =>
		board
			? call(api.POST('/boards/{board}/groups/{id}/policies', { params: { path: { board, id: group } }, body: grant }))
			: call(api.POST('/site/groups/{id}/policies', { params: { path: id(group) }, body: grant })),

	unbind: (api: Api, board: string | undefined, group: number, binding: number) =>
		board
			? call(
					api.DELETE('/boards/{board}/groups/{id}/policies/{binding}', {
						params: { path: { board, id: group, binding } },
					}),
				)
			: call(api.DELETE('/site/groups/{id}/policies/{binding}', { params: { path: { id: group, binding } } })),

	addMember: (api: Api, board: string | undefined, group: number, name: string) =>
		board
			? call(
					api.POST('/boards/{board}/groups/{id}/members', { params: { path: { board, id: group } }, body: { name } }),
				)
			: call(api.POST('/site/groups/{id}/members', { params: { path: id(group) }, body: { name } })),

	removeMember: (api: Api, board: string | undefined, group: number, name: string) =>
		board
			? call(api.DELETE('/boards/{board}/groups/{id}/members/{name}', { params: { path: { board, id: group, name } } }))
			: call(api.DELETE('/site/groups/{id}/members/{name}', { params: { path: { id: group, name } } })),
};
