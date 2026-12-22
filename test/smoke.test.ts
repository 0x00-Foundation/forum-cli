import { describe, expect, test } from 'bun:test';
import { cli } from './mock';

const site = process.env.FORUM_CLI_SMOKE_SITE;
const env = {
	FORUM_CLI_SITE: site ?? '',
	...(process.env.FORUM_CLI_SMOKE_TOKEN ? { FORUM_CLI_TOKEN: process.env.FORUM_CLI_SMOKE_TOKEN } : {}),
};
const live = { fetch: (request: Request) => fetch(request) };

describe.skipIf(!site)('smoke against a live site ($FORUM_CLI_SMOKE_SITE)', () => {
	test('threads', async () => {
		const r = await cli(['threads', '--json'], live, env);
		expect(r.status).toBe(0);
		expect(r.json()).toHaveProperty('rows');
	});

	test('search', async () => {
		const r = await cli(['search', 'forum', '--json'], live, env);
		expect(r.status).toBe(0);
		expect(r.json()).toHaveProperty('hits');
	});
});
