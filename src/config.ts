import { chmodSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import type { StaffScope } from './forum';

export const DEFAULT_SITE = 'https://0x00.community';

export type Env = Record<string, string | undefined>;

export interface Saved {
	site: string;
	token: string;
	staff?: StaffScope[];
	expires_at?: number | null;
}

export interface Credentials {
	site: string;
	token: string | null;
	saved: Partial<Saved> | null;
}

export const configPath = (env: Env) =>
	join(env.XDG_CONFIG_HOME || join(env.HOME || homedir(), '.config'), '0x00-forum', 'config.json');

function read(env: Env): Partial<Saved> {
	try {
		const { host, ...raw } = JSON.parse(readFileSync(configPath(env), 'utf8')) as Partial<Saved> & { host?: string };
		return { ...raw, site: raw.site ?? host };
	} catch {
		return {};
	}
}

export const envToken = (env: Env) => env.FORUM_CLI_TOKEN || env.FORUM_TOKEN || null;

export function credentials(env: Env, siteFlag?: string): Credentials {
	const saved = read(env);
	const site = (siteFlag || env.FORUM_CLI_SITE || env.FORUM_HOST || saved.site || DEFAULT_SITE).replace(/\/+$/, '');
	const own = !envToken(env) && saved.site === site && !!saved.token;
	return { site, token: envToken(env) ?? (own ? saved.token! : null), saved: own ? saved : null };
}

export function save(env: Env, saved: Saved) {
	const path = configPath(env);
	mkdirSync(dirname(path), { recursive: true, mode: 0o700 });
	writeFileSync(path, `${JSON.stringify(saved, null, '\t')}\n`, { mode: 0o600 });
	chmodSync(path, 0o600);
}

export const forget = (env: Env) => rmSync(configPath(env), { force: true });
