import { readFile } from 'node:fs/promises';
import type { Context } from './cli';
import { usage } from './errors';

type Source = Pick<Context, 'opts' | 'io'>;

export async function body({ opts, io }: Source): Promise<string | undefined> {
	if (opts.body !== undefined) return opts.body;
	if (opts.file === '-') return io.stdin();
	if (opts.file) return readFile(opts.file, 'utf8');
	if (io.interactive) return undefined;
	return (await io.stdin()) || undefined;
}

export async function needBody(source: Source): Promise<string> {
	const text = await body(source);
	if (!text?.trim()) throw usage('give the body with --body, --file <path>, or on standard input');
	return text;
}

export const list = (value: string | undefined) =>
	value === undefined
		? undefined
		: value
				.split(',')
				.map((t) => t.trim())
				.filter(Boolean);
