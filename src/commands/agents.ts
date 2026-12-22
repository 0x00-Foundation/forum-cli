import type { Command } from '../cli';
import { heldStaff } from '../staff';

export const WRITES_ENV = 'FORUM_CLI_MCP_WRITES';
export const STAFF_ENV = 'FORUM_CLI_MCP_STAFF';

export const mcpCommand: Command = {
	name: 'mcp',
	group: 'Agents',
	usage: '[--allow-writes] [--allow-staff]',
	summary: `Serve the forum to an agent over MCP on standard input and output (writes need --allow-writes or ${WRITES_ENV}=1; staff tools need --allow-staff or ${STAFF_ENV}=1 and a staff-scoped token)`,
	run: async ({ conn, opts, io }) => {
		const [{ mcpServer }, { StdioServerTransport }] = await Promise.all([
			import('../mcp'),
			import('@modelcontextprotocol/sdk/server/stdio.js'),
		]);
		const writes = !!opts['allow-writes'] || io.env[WRITES_ENV] === '1';
		const staff = opts['allow-staff'] || io.env[STAFF_ENV] === '1' ? await heldStaff(conn).catch(() => []) : [];
		const server = mcpServer(conn, { writes, staff });
		const closed = new Promise<void>((resolve) => (server.server.onclose = resolve));
		process.stdin.once('end', () => void server.close());
		await server.connect(new StdioServerTransport());
		await closed;
	},
};
