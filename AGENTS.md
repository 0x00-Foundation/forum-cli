# forum-cli

The command-line client, local MCP server and Agent Skill for the 0x00 Community forum. The package is
`@0x00-community/forum-cli`; the command is `0x00-forum`. It runs on Node 20 or later and is built with Bun into one
file, `dist/forum.js`, with no runtime dependencies.

## The contract

The forum publishes its API as an OpenAPI 3.1 document at `/api/openapi.json`. This repository pins one version of it
in `contract/openapi.json` and generates the typed client types in `src/api/schema.ts` from it.

- Never edit `contract/openapi.json` or `src/api/schema.ts` by hand. Refresh both with
  `bun run sync --site <url> --version <x.y.z>`, which fetches the published version at
  `<url>/contract/<x.y.z>.json` (default site `https://0x00.community`; staging is `https://dev.0x00.community`).
  Without `--version` it takes the site's live document at `/api/openapi.json`, for trying out unreleased changes
  only; commit a published version. A version still in development may gain routes on staging until it is released;
  sync it again when it does.
- Requests go through `openapi-fetch` with the generated `paths`; lists of allowed values (sorts, filters) are checked
  against the generated types with `every<T>()`, so a contract change that adds or removes a value fails the
  typecheck.
- Site error keys map to stable codes and exit statuses in `src/errors.ts`; the map must cover every key the contract
  lists.

## Layout

- `src/cli.ts`: argument parsing, help, output and error handling; `run(argv, io)` is the one entry point, so tests run
  commands in process.
- `src/commands/`: one file per area; each command declares its name, usage line and summary, from which the help is
  built.
- `src/forum.ts`: the forum's vocabularies (sorts, search types, comment targets) and the reads and writes that the CLI
  and the MCP server share.
- `src/mcp.ts`: the MCP server behind `0x00-forum mcp`; read tools always, write tools only when enabled. Tool
  descriptions warn that forum content is untrusted, and annotations must say truthfully what a tool does.
- `src/staff.ts`: the staff operations of the contract (`STAFF_OPERATIONS`, checked against the contract by a test),
  their requests, and the current token's scopes and expiry from `GET /api/token` (looked up once per process);
  shared by the CLI's `moderate` and `admin` commands and the MCP server.
- `src/mcp-staff.ts`: the MCP staff tools, registered per staff scope when the server runs with `--allow-staff`.
- `src/render.ts`: the human form of threads, articles, RFCs, comments and notifications.
- `src/input.ts`: Markdown bodies from `--body`, `--file` or standard input.
- `src/client.ts`, `src/config.ts`, `src/errors.ts`, `src/format.ts`, `src/io.ts`, `src/args.ts`: shared parts.
- `test/`: tests against a mock site built from the pinned contract (`test/mock.ts` refuses routes, methods and query
  parameters the contract does not declare). `test/smoke.test.ts` runs against a live site only when
  `FORUM_CLI_SMOKE_SITE` is set (and `FORUM_CLI_SMOKE_TOKEN` for signed-in checks).

## Working here

- `bun install`, then `bun run lint`, `bun run typecheck`, `bun test` and `bun run build` before every commit.
- Format with `bun run format` (Prettier: tabs, single quotes, 120 columns).
- CI runs only when started by hand (Actions, CI, Run workflow).
- Keep every file in English and publishable: this repository is public.
- `SKILL.md` and `README.md` describe the shipped commands and MCP tools; `test/docs.test.ts` fails when they name a
  command or tool that does not exist, so update them with the code.
- Every command supports `--json`; failures print `{ "code", "message", "status" }` on standard output with `--json`
  and exit with the status of their class.

## Commits

One commit per change that can be understood, checked and reverted on its own. Messages are English, one line:

```
<TYPE>: (<scope>) <detail>
```

`TYPE` is one of `FEAT`, `FIX`, `REFACTOR`, `TEST`, `DOCS`, `CHORE`; `scope` is one short word; `detail` says what
changed. Releases are published only from the release workflow, never from a local machine.
