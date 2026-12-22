import { parseArgs, type ParseArgsConfig } from 'node:util';
import pkg from '../package.json' with { type: 'json' };
import { connect, type Api, type ClientKind, type Connection } from './client';
import { accountCommands } from './commands/account';
import { mcpCommand } from './commands/agents';
import { readCommands } from './commands/read';
import { supportCommands } from './commands/support';
import { apiCommand } from './commands/api';
import { writeCommands } from './commands/write';
import { credentials, type Credentials } from './config';
import { CliError, usage } from './errors';
import { style, type Style } from './format';
import type { Io } from './io';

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
	print: <T>(value: T, human: (value: T) => string[]) => void;
}

export interface Command {
	name: string;
	group: 'Account' | 'Reading' | 'Writing' | 'Support' | 'Agents' | 'Other';
	usage: string;
	summary: string;
	run: (ctx: Context) => Promise<void>;
}

export const COMMANDS: Command[] = [
	...accountCommands,
	...readCommands,
	...writeCommands,
	...supportCommands,
	mcpCommand,
	apiCommand,
];

export const connection = (io: Io, creds: Credentials, kind: ClientKind): Connection => ({
	...creds,
	kind,
	version: VERSION,
	fetch: io.fetch,
});

function help(s: Style): string {
	const groups = [...new Set(COMMANDS.map((c) => c.group))];
	const width = Math.max(...COMMANDS.map((c) => c.name.length)) + 4;
	const line = (c: Command) => [
		`  ${c.name.padEnd(width)}${c.summary}`,
		...(c.usage ? [`  ${' '.repeat(width)}${s.dim(c.usage)}`] : []),
	];
	return [
		`${s.bold(BIN)} ${VERSION} — the 0x00 Community forum from the terminal`,
		...groups.flatMap((g) => ['', s.bold(g), ...COMMANDS.filter((c) => c.group === g).flatMap(line)]),
		'',
		s.bold('Options'),
		'  --site <url>    Forum to talk to (default https://0x00.community, or $FORUM_CLI_SITE)',
		'  --json          Print JSON; failures print {"code", "message", "status"}',
		'  --body, --file  A Markdown body as text, or from a file (- is standard input); piped input works too',
		'  --help, --version',
		'',
		'$FORUM_CLI_TOKEN overrides the saved token.',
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
		const [name, ...args] = positionals;
		if (opts.version) return (io.stdout(`${VERSION}\n`), 0);
		if (!name || name === 'help' || opts.help) return (io.stdout(`${help(s)}\n`), 0);
		const command = COMMANDS.find((c) => c.name === name);
		if (!command) throw usage(`unknown command: ${name}`);
		const creds = credentials(io.env, opts.site ?? opts.host);
		const print: Context['print'] = (value, human) =>
			io.stdout(`${json ? JSON.stringify(value, null, 2) : human(value).join('\n')}\n`);
		const conn = connection(io, creds, 'cli');
		await command.run({ args, opts, io, s, site: creds.site, conn, api: connect(conn), print });
		return 0;
	} catch (e) {
		const error =
			e instanceof CliError ? e : new CliError('INTERNAL', 'internal', e instanceof Error ? e.message : String(e));
		if (json) io.stdout(`${JSON.stringify(error, null, 2)}\n`);
		else io.stderr(`${BIN}: ${error.message}${error.cls === 'usage' ? `\nSee: ${BIN} --help` : ''}\n`);
		return error.exitStatus;
	}
}
