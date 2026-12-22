# @0x00-community/forum-cli

The [0x00 Community forum](https://0x00.community/forum/) from the terminal: `0x00-forum`.

```sh
npm i -g @0x00-community/forum-cli
0x00-forum threads --board tech
0x00-forum search "garbage collector"
0x00-forum threads --json
0x00-forum --help
```

## Output and errors

Every command accepts `--json`. With `--json`, a failure prints `{ "code", "message", "status" }` on standard output
instead of a message on standard error; `code` is stable and `status` is the HTTP status (or `null`).

| Exit status | Class          | Example codes                                     |
| ----------- | -------------- | ------------------------------------------------- |
| 0           | success        |                                                   |
| 1           | internal       | `INTERNAL`, `SITE_ERROR`                          |
| 2           | usage          | `USAGE`                                           |
| 3           | authentication | `AUTH_REQUIRED`                                   |
| 4           | permission     | `FORBIDDEN`, `LOCKED`, `BANNED`                   |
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
