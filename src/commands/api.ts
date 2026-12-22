import { oneOf, required } from '../args';
import { METHODS, raw } from '../client';
import type { Command } from '../cli';
import { usage } from '../errors';

export const apiCommand: Command = {
	name: 'api',
	group: 'Other',
	usage: '<METHOD> <path> [--data json]',
	summary: 'Call any /api endpoint and print its JSON',
	run: async ({ args, opts, conn, io }) => {
		const method = oneOf(METHODS, required(args[0], 'method').toUpperCase(), 'method')!;
		const path = required(args[1], 'path').replace(/^\/api(?=\/)/, '');
		let data: unknown;
		try {
			data = opts.data === undefined ? undefined : JSON.parse(opts.data);
		} catch {
			throw usage('--data is not valid JSON');
		}
		const r = await raw(conn, method, path.startsWith('/') ? path : `/${path}`, data);
		io.stdout(`${JSON.stringify(r, null, 2)}\n`);
	},
};
