# Business OS

One repo, fifteen packs. Each folder in `packs/` is a complete business system: a Postgres schema, Claude Code commands and small Node scripts. Work inside one pack at a time and follow that pack's own `CLAUDE.md`.

- `bin/business-os.mjs` is the only root code: `list`, `new <pack> [folder]`, `demo <pack>`, `test [pack]`.
- A new pack copies the closest existing one and must pass `npm test` from the root.
- Nothing in a pack sends email or messages. Drafts go to `drafts/` for a person to send.
- No em dashes in any copy.
