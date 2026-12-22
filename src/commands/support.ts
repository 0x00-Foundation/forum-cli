import type { components, operations } from '../api/schema';
import { every, id, oneOf, page, required } from '../args';
import { call } from '../client';
import type { Command } from '../cli';
import { date, type Style } from '../format';
import { needBody } from '../input';
import { forumUrl, more } from '../render';

type TicketQuery = NonNullable<operations['getTickets']['parameters']['query']>;
type Ticket = components['schemas']['Ticket'];

const STATUSES = every<NonNullable<TicketQuery['status']>>()(['open', 'in_progress', 'waiting', 'resolved', 'closed']);

const ticketLine = (s: Style, t: Ticket) =>
	`${s.accent(`#${t.id}`.padEnd(7))} ${s.warn(t.status.padEnd(12))} ${s.bold(t.title)} ${s.dim(`${t.author ?? '?'} · ${date(t.updated_at)}`)}`;

export const supportCommands: Command[] = [
	{
		name: 'tickets',
		group: 'Support',
		usage: '[--status s] [--mine] [--page n]',
		summary: 'Support tickets you can see',
		run: async ({ api, opts, s, print }) => {
			const query = {
				status: oneOf(STATUSES, opts.status, '--status'),
				mine: opts.mine ? ('1' as const) : undefined,
				page: page(opts.page),
			};
			const r = await call(api.GET('/tickets', { params: { query } }));
			print(r, ({ rows, more: next }) => [...rows.map((t) => ticketLine(s, t)), ...more(s, next)]);
		},
	},
	{
		name: 'ticket',
		group: 'Support',
		usage: '<id>',
		summary: 'A ticket and its messages',
		run: async ({ api, args, s, print }) => {
			const r = await call(api.GET('/tickets/{id}', { params: { path: { id: id(args[0]) } } }));
			print(r, ({ ticket, messages }) => [
				ticketLine(s, ticket),
				s.dim(`v${ticket.version}${ticket.assignee ? ` · assigned to ${ticket.assignee}` : ''}`),
				'',
				ticket.body,
				...messages.flatMap((m) => [
					'',
					`${s.bold(m.author ?? '?')} ${s.dim(`${m.kind} · ${date(m.created_at)}`)}`,
					m.body,
				]),
			]);
		},
	},
	{
		name: 'ticket-new',
		group: 'Support',
		usage: '--title T',
		summary: 'Open a private ticket with the maintainers',
		run: async (ctx) => {
			const input = { title: required(ctx.opts.title, '--title'), body: await needBody(ctx) };
			const r = await call(ctx.api.POST('/tickets', { body: input }));
			const url = forumUrl(ctx.site, `/tickets/${r.id}`);
			ctx.print({ ...r, url }, () => [`Opened ticket #${r.id}: ${url}`]);
		},
	},
	{
		name: 'ticket-reply',
		group: 'Support',
		usage: '<id>',
		summary: 'Reply to a ticket',
		run: async (ctx) => {
			const path = { id: id(ctx.args[0]) };
			const reply = await needBody(ctx);
			const { ticket } = await call(ctx.api.GET('/tickets/{id}', { params: { path } }));
			const r = await call(
				ctx.api.POST('/tickets/{id}/messages', { params: { path }, body: { body: reply, version: ticket.version } }),
			);
			ctx.print(r, () => ['Replied.']);
		},
	},
];
