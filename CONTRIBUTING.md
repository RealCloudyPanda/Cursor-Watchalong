# Contributing

1. Use Node 22 and pnpm 10, then run `pnpm install`.
2. Keep each change focused, and add a test when behavior changes.
3. Before opening a pull request, run the same checks as CI:

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

Changes to streaming, permissions or the overlay should also pass the browser tests:

```bash
pnpm --filter @watchalong/web e2e
```

Wire messages live in `packages/protocol`. Every new message needs a schema there, and anything
that acts on the host's page must be listed in `CONTROL_MESSAGE_TYPES`.
