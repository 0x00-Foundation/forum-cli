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

const headers = (c: Connection): Record<string, string> => ({
	'user-agent': `0x00-forum/${c.version}`,
	'x-forum-client': `${c.kind} 0x00-forum/${c.version}`,
	...(c.token ? { authorization: `Bearer ${c.token}` } : {}),
});

const typed = (fetch: Connection['fetch']) => (request: Request) => {
	if (request.method !== 'GET' && !request.headers.has('content-type'))
		request.headers.set('content-type', 'application/json');
	return fetch(request);
};

export const connect = (c: Connection) =>
	createClient<paths>({ baseUrl: `${c.site}/api`, fetch: typed(c.fetch), headers: headers(c) });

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

export const METHODS = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'] as const;
export type Method = (typeof METHODS)[number];

async function send(c: Connection, method: Method, path: string, body: unknown): Promise<Answer<unknown>> {
	const response = await typed(c.fetch)(
		new Request(`${c.site}/api${path}`, {
			method,
			headers: headers(c),
			body: body === undefined ? undefined : JSON.stringify(body),
		}),
	);
	const parsed: unknown = await response.json().catch(() => null);
	return response.ok ? { data: parsed, response } : { error: parsed, response };
}

export const raw = (c: Connection, method: Method, path: string, body?: unknown) => call(send(c, method, path, body));
