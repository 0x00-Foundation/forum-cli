import { parseArgs, type ParseArgsConfig } from 'node:util';
import pkg from '../package.json' with { type: 'json' };
import { connect, type Api, type ClientKind, type Connection } from './client';
import { accountCommands } from './commands/account';
import { mcpCommand } from './commands/agents';
import { readCommands } from './commands/read';
import { staffCommands } from './commands/staff';
import { supportCommands } from './commands/support';
import { apiCommand } from './commands/api';
import { writeCommands } from './commands/write';
import { credentials, type Credentials, type Saved } from './config';
import { CliError, usage } from './errors';
import { style, type Style } from './format';
import type { StaffScope } from './forum';
import type { Io } from './io';
import { discoverStaff, missingScope } from './staff';

export const VERSION = pkg.version;
export const BIN = '0x00-forum';

const OPTIONS = {
	site: { type: 'string' },
	host: { type: 'string' },
	json: { type: 'boolean' },
	help: { type: 'boolean', short: 'h' },
	version: { type: 'boolean', short: 'v' },
	board: { type: 'string', short: 'b' },
	space: { type: 'string', short: 's' },
	topic: { type: 'string' },
	sort: { type: 'string' },
	unsolved: { type: 'boolean' },
	type: { type: 'string' },
	lang: { type: 'string' },
	page: { type: 'string', short: 'p' },
	user: { type: 'string' },
	status: { type: 'string' },
	mine: { type: 'boolean' },
	filter: { type: 'string' },
	title: { type: 'string', short: 't' },
	body: { type: 'string' },
	file: { type: 'string', short: 'f' },
	kind: { type: 'string' },
	topics: { type: 'string' },
	summary: { type: 'string' },
	cover: { type: 'string' },
	project: { type: 'string' },
	series: { type: 'string' },
	draft: { type: 'boolean' },
	publish: { type: 'boolean' },
	reply: { type: 'string' },
	data: { type: 'string', short: 'd' },
	'allow-writes': { type: 'boolean' },
	scope: { type: 'string' },
	'no-browser': { type: 'boolean' },
	name: { type: 'string' },
	slug: { type: 'string' },
	description: { type: 'string' },
	note: { type: 'string' },
	assignee: { type: 'string' },
	intro: { type: 'string' },
	repo: { type: 'string' },
	homepage: { type: 'string' },
	off: { type: 'boolean' },
} satisfies ParseArgsConfig['options'];

export type Options = ReturnType<typeof parseArgs<{ options: typeof OPTIONS; allowPositionals: true }>>['values'];

export interface Context {
	args: string[];
	opts: Options;
	io: Io;
	s: Style;
	site: string;
	conn: Connection;
	api: Api;
	saved: Partial<Saved> | null;
	print: <T>(value: T, human: (value: T) => string[]) => void;
}

export interface Command {
	name: string;
	group: 'Account' | 'Reading' | 'Writing' | 'Moderation' | 'Administration' | 'Support' | 'Agents' | 'Other';
	scope?: StaffScope;
	usage: string;
	summary: string;
	run: (ctx: Context) => Promise<void>;
}

export const COMMANDS: Command[] = [
	...accountCommands,
	...readCommands,
	...writeCommands,
	...staffCommands,
	...supportCommands,
	mcpCommand,
	apiCommand,
];

export const connection = (io: Io, creds: Credentials, kind: ClientKind): Connection => ({
	site: creds.site,
	token: creds.token,
	kind,
	version: VERSION,
	fetch: io.fetch,
});

export const heldStaff = async (creds: Credentials, conn: Connection): Promise<StaffScope[]> =>
	creds.saved ? (creds.saved.staff ?? []) : discoverStaff(conn);

function help(s: Style, held: readonly StaffScope[]): string {
	const shown = COMMANDS.filter((c) => !c.scope || held.includes(c.scope));
	const groups = [...new Set(shown.map((c) => c.group))];
	const width = Math.max(...shown.map((c) => c.name.length)) + 4;
	const line = (c: Command) => [
		`  ${c.name.padEnd(width)}${c.summary}`,
		...(c.usage ? [`  ${' '.repeat(width)}${s.dim(c.usage)}`] : []),
	];
	return [
		`${s.bold(BIN)} ${VERSION} — the 0x00 Community forum from the terminal`,
		...groups.flatMap((g) => ['', s.bold(g), ...shown.filter((c) => c.group === g).flatMap(line)]),
		'',
		s.bold('Options'),
		'  --site <url>    Forum to talk to (default https://0x00.community, or $FORUM_CLI_SITE)',
		'  --json          Print JSON; failures print {"code", "message", "status"}',
		'  --body, --file  A Markdown body as text, or from a file (- is standard input); piped input works too',
		'  --help, --version',
		'',
		'$FORUM_CLI_TOKEN overrides the saved token. Moderation and administration commands are listed when the saved',
		'token carries the moderate or admin scope.',
	].join('\n');
}

function parse(argv: string[]) {
	try {
		return parseArgs({ args: argv, options: OPTIONS, allowPositionals: true, strict: true });
	} catch (e) {
		throw usage(e instanceof Error ? e.message : String(e));
	}
}

export async function run(argv: string[], io: Io): Promise<number> {
	const s = style(io.color);
	const json = argv.includes('--json');
	try {
		const { values: opts, positionals } = parse(argv);
		const [name] = positionals;
		if (opts.version) return (io.stdout(`${VERSION}\n`), 0);
		const creds = credentials(io.env, opts.site ?? opts.host);
		if (!name || name === 'help' || opts.help) return (io.stdout(`${help(s, creds.saved?.staff ?? [])}\n`), 0);
		const command = COMMANDS.find((c) => c.name === positionals.slice(0, c.name.split(' ').length).join(' '));
		if (!command) {
			const subs = COMMANDS.filter((c) => c.name.startsWith(`${name} `)).map((c) => c.name.split(' ')[1]);
			throw usage(subs.length ? `${name} needs one of: ${subs.join(', ')}` : `unknown command: ${name}`);
		}
		const args = positionals.slice(command.name.split(' ').length);
		const print: Context['print'] = (value, human) =>
			io.stdout(`${json ? JSON.stringify(value, null, 2) : human(value).join('\n')}\n`);
		const conn = connection(io, creds, 'cli');
		if (command.scope && !(await heldStaff(creds, conn)).includes(command.scope)) throw missingScope(command.scope);
		await command.run({ args, opts, io, s, site: creds.site, conn, api: connect(conn), print, saved: creds.saved });
		return 0;
	} catch (e) {
		const error =
			e instanceof CliError ? e : new CliError('INTERNAL', 'internal', e instanceof Error ? e.message : String(e));
		if (json) io.stdout(`${JSON.stringify(error, null, 2)}\n`);
		else io.stderr(`${BIN}: ${error.message}${error.cls === 'usage' ? `\nSee: ${BIN} --help` : ''}\n`);
		return error.exitStatus;
	}
}
