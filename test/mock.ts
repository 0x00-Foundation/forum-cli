import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import contract from '../contract/openapi.json' with { type: 'json' };
import { run } from '../src/cli';
import type { Io } from '../src/io';

type Operation = { parameters?: { in: string; name: string }[] };
const paths = contract.paths as unknown as Record<string, Record<string, Operation>>;

export interface Seen {
	method: string;
	path: string;
	query: URLSearchParams;
	headers: Headers;
	body: unknown;
}

export type Reply = { status: number; body: unknown };
export type Handler = (req: Seen & { params: Record<string, string> }) => Reply | unknown;

const pattern = (template: string) => new RegExp(`^${template.replace(/\{(\w+)\}/g, '(?<$1>[^/]+)')}$`);

function operation(method: string, path: string) {
	for (const [template, ops] of Object.entries(paths)) {
		const match = pattern(template).exec(path);
		const op = ops[method.toLowerCase()];
		if (match && op) return { template, op, params: { ...match.groups } };
	}
	return null;
}

type Served = { paths: Record<string, Record<string, { tags?: string[]; 'x-scope'?: string }>> };

export const servedDocument = (scopes: string[] = []): Served => ({
	...(contract as unknown as Served),
	paths: Object.fromEntries(
		Object.entries((contract as unknown as Served).paths).map(([path, ops]) => [
			path,
			Object.fromEntries(
				Object.entries(ops).filter(([, op]) => !op.tags?.includes('staff') || scopes.includes(op['x-scope'] ?? '')),
			),
		]),
	),
});

export function mockSite(handlers: Record<string, Handler>) {
	const seen: Seen[] = [];
	const fetch = async (request: Request) => {
		const url = new URL(request.url);
		const path = url.pathname.replace(/^\/api/, '');
		const json = request.headers.get('content-type')?.startsWith('application/json');
		const bytes = request.method === 'GET' ? null : new Uint8Array(await request.arrayBuffer());
		const text = bytes && json ? new TextDecoder().decode(bytes) : '';
		const req: Seen = {
			method: request.method,
			path,
			query: url.searchParams,
			headers: request.headers,
			body: text ? JSON.parse(text) : bytes?.length ? bytes : undefined,
		};
		seen.push(req);
		const type = request.headers.get('content-type') ?? '';
		const media = /^image\//.test(type) && path === '/uploads';
		if (request.method !== 'GET' && !type.startsWith('application/json') && !media)
			return Response.json({ error: 'origin' }, { status: 403 });
		if (request.method === 'GET' && path === '/openapi.json') {
			const served = handlers['GET /openapi.json']?.({ ...req, params: {} }) ?? servedDocument();
			return Response.json(served);
		}
		const found = operation(request.method, path);
		if (!found) throw new Error(`not in the contract: ${request.method} ${path}`);
		const declared = new Set((found.op.parameters ?? []).filter((p) => p.in === 'query').map((p) => p.name));
		for (const name of url.searchParams.keys())
			if (!declared.has(name)) throw new Error(`undeclared query parameter ${name} on ${found.template}`);
		const handler = handlers[`${request.method} ${found.template}`];
		if (!handler) throw new Error(`no handler for ${request.method} ${found.template}`);
		const out = handler({ ...req, params: found.params });
		const reply =
			out && typeof out === 'object' && 'status' in out && 'body' in out ? (out as Reply) : { status: 200, body: out };
		return new Response(JSON.stringify(reply.body), {
			status: reply.status,
			headers: { 'content-type': 'application/json' },
		});
	};
	return { fetch, seen };
}

export const home = () => ({ XDG_CONFIG_HOME: mkdtempSync(join(tmpdir(), 'forum-cli-')) });

export interface Terminal {
	env?: Record<string, string>;
	stdin?: string;
}

export async function cli(argv: string[], site: { fetch: Io['fetch'] }, { env = {}, stdin = '' }: Terminal = {}) {
	let stdout = '';
	let stderr = '';
	const opened: string[] = [];
	const slept: number[] = [];
	const io: Io = {
		env: { ...home(), FORUM_CLI_SITE: 'https://forum.test', ...env },
		fetch: site.fetch,
		stdout: (t) => void (stdout += t),
		stderr: (t) => void (stderr += t),
		stdin: async () => stdin,
		interactive: false,
		color: false,
		sleep: async (ms) => void slept.push(ms),
		open: (url) => void opened.push(url),
	};
	const status = await run(argv, io);
	return { status, stdout, stderr, env: io.env, opened, slept, json: <T = unknown>() => JSON.parse(stdout) as T };
}
