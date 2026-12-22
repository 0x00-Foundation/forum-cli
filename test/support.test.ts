import { describe, expect, test } from 'bun:test';
import * as f from './fixtures';
import { cli, mockSite } from './mock';

describe('tickets', () => {
	test('tickets filter by status and mine', async () => {
		const site = mockSite({ 'GET /tickets': () => ({ rows: [f.ticket], more: false, staff: false }) });
		const r = await cli(['tickets', '--status', 'open', '--mine'], site);
		expect(Object.fromEntries(site.seen[0]!.query)).toEqual({ status: 'open', mine: '1' });
		expect(r.stdout).toContain('Cannot upload');
	});

	test('ticket shows its messages', async () => {
		const r = await cli(['ticket', '3'], mockSite({ 'GET /tickets/{id}': () => f.ticketPage }));
		expect(r.stdout).toContain('Looking into it.');
	});

	test('ticket-new opens one', async () => {
		const site = mockSite({ 'POST /tickets': () => ({ id: 3 }) });
		const r = await cli(['ticket-new', '-t', 'Help', '--json'], site, { stdin: 'It broke.' });
		expect(site.seen[0]!.body).toEqual({ title: 'Help', body: 'It broke.' });
		expect(r.json()).toEqual({ id: 3, url: 'https://forum.test/forum/tickets/3' });
	});

	test('ticket-reply answers the version it read', async () => {
		const site = mockSite({ 'GET /tickets/{id}': () => f.ticketPage, 'POST /tickets/{id}/messages': () => f.ok });
		await cli(['ticket-reply', '3', '--body', 'Thanks'], site);
		expect(site.seen[1]!.body).toEqual({ body: 'Thanks', version: 4 });
	});
});
