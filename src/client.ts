import createClient from 'openapi-fetch';
import type { paths } from './api/schema';
import { CliError, siteError } from './errors';

export type ClientKind = 'cli' | 'mcp';

export interface Connection {
	site: string;
	token: string | null;
	kind: ClientKind;
	version: string;
	fetch: (request: Request) => Promise<Response>;
}

export type Api = ReturnType<typeof connect>;

export const connect = (c: Connection) =>
	createClient<paths>({
		baseUrl: `${c.site}/api`,
		fetch: c.fetch,
		headers: {
			'user-agent': `0x00-forum/${c.version}`,
			'x-forum-client': c.kind,
			...(c.token ? { authorization: `Bearer ${c.token}` } : {}),
		},
	});

interface Answer<T> {
	data?: T;
	error?: unknown;
	response: Response;
}

export async function call<T>(request: Promise<Answer<T>>): Promise<T> {
	let answer: Answer<T>;
	try {
		answer = await request;
	} catch (e) {
		throw new CliError('NETWORK', 'network', `The site could not be reached: ${e instanceof Error ? e.message : e}`);
	}
	if (answer.response.ok && answer.data !== undefined) return answer.data;
	const key = (answer.error as { error?: unknown } | undefined)?.error;
	throw siteError(typeof key === 'string' ? key : undefined, answer.response.status);
}
