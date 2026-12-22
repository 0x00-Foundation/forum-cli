import { describe, expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { COMMANDS } from '../src/cli';
import { mcpServer } from '../src/mcp';

const read = (name: string) => readFileSync(join(import.meta.dir, '..', name), 'utf8');
const skill = read('SKILL.md');

async function toolNames() {
	const conn = { site: 'https://forum.test', token: null, kind: 'mcp' as const, version: '0', fetch };
	const [a, b] = InMemoryTransport.createLinkedPair();
	await mcpServer(conn, { writes: true, staff: ['moderate', 'admin'] }).connect(a);
	const client = new Client({ name: 'docs', version: '1' });
	await client.connect(b);
	return (await client.listTools()).tools.map((t) => t.name);
}

describe('SKILL.md', () => {
	test('has Agent Skill frontmatter', () => {
		const front = /^---\nname: ([a-z0-9-]+)\ndescription: (.+)\n---\n/.exec(skill);
		expect(front?.[1]).toBe('0x00-forum');
		expect(front?.[2]!.length).toBeLessThanOrEqual(1024);
	});

	test.each(['SKILL.md', 'README.md'])('%s names only commands the CLI has', (file) => {
		const names = new Set(COMMANDS.map((c) => c.name));
		const groups = new Set(COMMANDS.filter((c) => c.scope).map((c) => c.name.split(' ')[0]!));
		const used = [...read(file).matchAll(/0x00-forum ([a-z][a-z-]*)(?: ([a-z][a-z-]*))?/g)].map(([, a, b]) =>
			groups.has(a!) && b ? `${a} ${b}` : a!,
		);
		expect(used.filter((n) => !names.has(n) && !groups.has(n))).toEqual([]);
	});

	test('lists every MCP tool, and no others', async () => {
		const tools = await toolNames();
		const mentioned = [...skill.matchAll(/\b([a-z]+_[a-z_]+|search|upload|reply)\b/g)].map((m) => m[1]!);
		for (const t of tools) expect(skill).toContain(t);
		expect(mentioned.filter((m) => m.includes('_') && !tools.includes(m))).toEqual([]);
	});
});
