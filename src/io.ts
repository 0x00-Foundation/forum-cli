import { spawn } from 'node:child_process';
import type { Env } from './config';

export interface Io {
	env: Env;
	fetch: (request: Request) => Promise<Response>;
	stdout: (text: string) => void;
	stderr: (text: string) => void;
	stdin: () => Promise<string>;
	interactive: boolean;
	color: boolean;
	sleep: (ms: number) => Promise<void>;
	open: (url: string) => void;
}

export async function readAll(stream: AsyncIterable<Uint8Array | string>): Promise<string> {
	const chunks: Buffer[] = [];
	for await (const c of stream) chunks.push(typeof c === 'string' ? Buffer.from(c) : Buffer.from(c));
	return Buffer.concat(chunks).toString('utf8');
}

const opener = (url: string): [string, ...string[]] =>
	process.platform === 'darwin'
		? ['open', url]
		: process.platform === 'win32'
			? ['cmd', '/c', 'start', '', url]
			: ['xdg-open', url];

function openBrowser(url: string) {
	const [command, ...args] = opener(url);
	try {
		spawn(command, args, { stdio: 'ignore', detached: true })
			.on('error', () => undefined)
			.unref();
	} catch {
		return;
	}
}

export const processIo = (): Io => ({
	env: process.env,
	fetch: (request) => fetch(request),
	stdout: (text) => process.stdout.write(text),
	stderr: (text) => process.stderr.write(text),
	stdin: () => readAll(process.stdin),
	interactive: !!process.stdin.isTTY,
	color: !!process.stdout.isTTY && !process.env.NO_COLOR,
	sleep: (ms) => new Promise((resolve) => setTimeout(resolve, ms)),
	open: openBrowser,
});
