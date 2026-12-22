import { describe, expect, test } from 'bun:test';
import { EXIT_STATUS } from '../src/errors';
import { cli, mockSite } from './mock';

const failing = (status: number, body: unknown) => mockSite({ 'GET /threads': () => ({ status, body }) });

describe('errors', () => {
	test.each([
		[401, 'auth', 'AUTH_REQUIRED', EXIT_STATUS.auth],
		[403, 'forbidden', 'FORBIDDEN', EXIT_STATUS.forbidden],
		[403, 'scope', 'MISSING_SCOPE', EXIT_STATUS.forbidden],
		[404, 'notFound', 'NOT_FOUND', EXIT_STATUS.not_found],
		[429, 'rate', 'RATE_LIMITED', EXIT_STATUS.rate],
		[400, 'title', 'INVALID_TITLE', EXIT_STATUS.invalid],
		[409, 'conflict', 'CONFLICT', EXIT_STATUS.conflict],
	])('a %i with key %s prints code %s and exits %i', async (status, key, code, exit) => {
		const r = await cli(['threads', '--json'], failing(status, { error: key }));
		expect(r.status).toBe(exit);
		expect(r.json()).toMatchObject({ code, status });
	});

	test('an unknown key falls back to the class of its status', async () => {
		const r = await cli(['threads', '--json'], failing(403, { error: 'somethingNew' }));
		expect(r.status).toBe(EXIT_STATUS.forbidden);
		expect(r.json()).toMatchObject({ code: 'SITE_ERROR', status: 403 });
	});

	test('a site that cannot be reached is a network error', async () => {
		const r = await cli(['threads', '--json'], { fetch: async () => Promise.reject(new Error('offline')) });
		expect(r.status).toBe(EXIT_STATUS.network);
		expect(r.json()).toMatchObject({ code: 'NETWORK', status: null });
	});

	test('usage errors exit 2, with a message on stderr without --json', async () => {
		const r = await cli(['threads', '--sort', 'sideways'], mockSite({}));
		expect(r.status).toBe(EXIT_STATUS.usage);
		expect(r.stderr).toContain('--sort is one of');
		expect((await cli(['frobnicate', '--json'], mockSite({}))).json()).toMatchObject({ code: 'USAGE' });
	});
});
