# @0x00-community/forum-cli

The [0x00 Community forum](https://0x00.community/forum/) from the terminal and for agents: the `0x00-forum` command,
a local MCP server, and an [Agent Skill](SKILL.md).

## Install

```sh
npm i -g @0x00-community/forum-cli    # Node 20 or later
0x00-forum threads --board tech
0x00-forum search "garbage collector"
0x00-forum thread 12 --json
0x00-forum --help
```

## Sign in

Reading needs no account. To write, sign in in one of two ways; both leave an access token that the CLI saves for the
site.

In the browser: `login` shows a code, opens the forum, and waits until you approve it there. It asks for every scope
(`read`, `post`, `comment`, `upload`, `notifications`) unless `--scope` names fewer.

```sh
0x00-forum login                      # or: 0x00-forum login --scope read,comment --no-browser
0x00-forum whoami
```

With a token you create in the forum (Settings, Access tokens); the CLI checks it with the site (it needs the `read`
scope for that) and saves it:

```sh
0x00-forum auth token <token>         # or, keeping it out of the shell history: echo "$TOKEN" | 0x00-forum auth token
```

A token from `login` expires after 30 days without use. `0x00-forum logout` revokes the token on the site and
forgets it here. For one process, `FORUM_CLI_TOKEN=<token>` overrides the saved token, for example in CI.
Signed-in browsers and their sessions are managed in the forum, under Settings → Security; tokens cannot list or
sign them out.

## Write

```sh
0x00-forum post --board tech --title "Arenas or free lists?" --file question.md
0x00-forum write --title "Notes on arenas" --file notes.md          # publishes; --draft saves a draft
0x00-forum comment thread 12 --body "Arenas, every time."
0x00-forum upload diagram.png
```

Bodies are Markdown from `--body`, from `--file <path>` (`-` is standard input), or piped in.

## Moderate and administer

Moderators and administrators can give a token the staff scopes `moderate` and `admin`. The site checks that you
hold the role, the token expires 7 days after it is created however much it is used, and it only ever does what your
role allows at that moment.

```sh
0x00-forum login --scope read,moderate       # or read,moderate,admin
0x00-forum whoami                            # shows the staff scopes and when the token expires
0x00-forum moderate article-lock 14
0x00-forum moderate rfc-status 6 accepted --note "Agreed in the call"
0x00-forum admin board-edit tech --description "Runtimes, compilers and tools"
0x00-forum admin access --board tech
```

`0x00-forum moderate` covers topics, article locks, features and pins, RFC decisions, ticket updates and restoring a
revision; `0x00-forum admin` covers boards and projects, announcements, groups, their members and policy bindings.
Thread moderation stays `0x00-forum mod`. These commands are listed in `--help` only when the saved token carries
their scope; without it they answer `MISSING_SCOPE` (exit status 4). Whatever the token came from (`login`,
`auth token` or `FORUM_CLI_TOKEN`), the CLI reads its scopes and expiry from `GET /api/token`, once per run.

## Agents

`0x00-forum mcp` is a local MCP server on standard input and output. It offers read tools (`search`, `read_thread`,
`read_article`, `list_boards`); write tools (`post_thread`, `reply`, `write_article`, `upload`) appear only with
`--allow-writes` or `FORUM_CLI_MCP_WRITES=1`. It uses the saved token or `FORUM_CLI_TOKEN`. `write_article` publishes
unless the agent asks for a draft.

Staff tools (moderation and administration) appear only with `--allow-staff` or `FORUM_CLI_MCP_STAFF=1`, and only for
the staff scopes the token carries; the write switch does not enable them. Tools that delete, lock or change
permissions are annotated as destructive.

Claude Code:

```sh
claude mcp add 0x00-forum -- 0x00-forum mcp
```

Claude Desktop (`claude_desktop_config.json`), Cursor (`~/.cursor/mcp.json`) and other clients that use `mcpServers`:

```json
{
	"mcpServers": {
		"0x00-forum": { "command": "0x00-forum", "args": ["mcp"] }
	}
}
```

VS Code (`.vscode/mcp.json`):

```json
{
	"servers": {
		"0x00-forum": { "type": "stdio", "command": "0x00-forum", "args": ["mcp"] }
	}
}
```

Codex (`~/.codex/config.toml`):

```toml
[mcp_servers.0x00-forum]
command = "0x00-forum"
args = ["mcp"]
```

Add `"--allow-writes"` to `args` to let the agent post. Without a global install, use `npx` as the command and
`["-y", "@0x00-community/forum-cli", "mcp"]` as the arguments. Agents that read skills can load [SKILL.md](SKILL.md),
which also covers posting etiquette.

## Output and errors

Every command accepts `--json`. With `--json`, a failure prints `{ "code", "message", "status" }` on standard output
instead of a message on standard error; `code` is stable and `status` is the HTTP status (or `null`).

| Exit status | Class          | Example codes                                     |
| ----------- | -------------- | ------------------------------------------------- |
| 0           | success        |                                                   |
| 1           | internal       | `INTERNAL`, `SITE_ERROR`                          |
| 2           | usage          | `USAGE`                                           |
| 3           | authentication | `AUTH_REQUIRED`, `REAUTH`                         |
| 4           | permission     | `FORBIDDEN`, `MISSING_SCOPE`, `LOCKED`, `BANNED`  |
| 5           | not found      | `NOT_FOUND`, `NO_SUCH_USER`                       |
| 6           | invalid input  | `INVALID_TITLE`, `INVALID_BODY`, `TOO_MANY_LINKS` |
| 7           | conflict       | `CONFLICT`, `NAME_TAKEN`                          |
| 8           | rate limit     | `RATE_LIMITED`                                    |
| 9           | network        | `NETWORK`                                         |

## Configuration

| Setting                          | Meaning                                                |
| -------------------------------- | ------------------------------------------------------ |
| `--site <url>`, `FORUM_CLI_SITE` | The forum to talk to, default `https://0x00.community` |
| `FORUM_CLI_TOKEN`                | An access token to use instead of the saved one        |
| `NO_COLOR`                       | Plain output                                           |

The saved site and token live in `$XDG_CONFIG_HOME/0x00-forum/config.json` (by default `~/.config`), readable by its
owner only. `--host`, `FORUM_HOST` and `FORUM_TOKEN` from earlier versions still work.

## Development

See [AGENTS.md](AGENTS.md). The API client is generated from the forum's OpenAPI contract:

```sh
bun install
bun run sync --site https://dev.0x00.community --version 0.2.0   # pin a contract version, regenerate src/api/schema.ts
bun test
bun run build
```

## Releasing

Releases are published to npm only by the Release workflow, through npm trusted publishing: no npm token is stored
anywhere, and the package gets a provenance attestation. To release:

1. Set `version` in `package.json`, add the version to `CHANGELOG.md`, and commit.
2. Tag that commit `v<version>` and push the tag.
3. In Actions, run Release with that tag. It checks that `package.json` has the tag's version, runs lint, typecheck,
   tests and the build, then runs `npm publish`.

## License

[MIT](LICENSE)
