# Changelog

## 0.2.0

The CLI now lives in its own repository and is generated from the forum's published OpenAPI contract, version 0.2.0.

### Added

- Sign in through the browser with `0x00-forum login` (scoped with `--scope`), or save a personal access token with
  `0x00-forum auth token`; `0x00-forum logout` revokes the token on the site. `FORUM_CLI_TOKEN` overrides the saved
  token.
- Writing: `post`, `edit-thread`, `delete-thread`, `mod`, `accept`, `write` (publishes; `--draft` saves a draft),
  `edit-article`, `delete-article`, `publish`, `unpublish`, `comment`, `edit-comment`, `delete-comment` and `upload`.
- Account and support: `whoami`, `rename`, `devices`, `signout-device`, `notifications`, `mark-read`, `drafts`,
  `tickets`, `ticket`, `ticket-new` and `ticket-reply`; `api` calls any endpoint.
- `0x00-forum mcp`, a local MCP server on standard input and output: read tools by default, write tools with
  `--allow-writes` or `FORUM_CLI_MCP_WRITES=1`.
- `SKILL.md`, an Agent Skill for the CLI and the MCP server.
- `--json` on every command; failures print `{ "code", "message", "status" }` and exit with a status per class of
  error, with stable codes such as `AUTH_REQUIRED` and `MISSING_SCOPE`.
- `--site` and `FORUM_CLI_SITE` choose the forum.

### Changed

- `write` publishes by default; `--draft` saves a draft. `--publish` is still accepted by `edit-article`.
- `--host`, `FORUM_HOST` and `FORUM_TOKEN` still work but are superseded by `--site`, `FORUM_CLI_SITE` and
  `FORUM_CLI_TOKEN`.
