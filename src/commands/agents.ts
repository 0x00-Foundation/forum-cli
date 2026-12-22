import type { Command } from '../cli';

export const WRITES_ENV = 'FORUM_CLI_MCP_WRITES';

export const mcpCommand: Command = {
	name: 'mcp',
	group: 'Agents',
	usage: '[--allow-writes]',
	summary: `Serve the forum to an agent over MCP on standard input and output (writes need --allow-writes or ${WRITES_ENV}=1)`,
	run: async ({ conn, opts, io }) => {
		const [{ mcpServer }, { StdioServerTransport }] = await Promise.all([
			import('../mcp'),
			import('@modelcontextprotocol/sdk/server/stdio.js'),
		]);
		const server = mcpServer(conn, !!opts['allow-writes'] || io.env[WRITES_ENV] === '1');
		const closed = new Promise<void>((resolve) => (server.server.onclose = resolve));
		process.stdin.once('end', () => void server.close());
		await server.connect(new StdioServerTransport());
		await closed;
	},
};
