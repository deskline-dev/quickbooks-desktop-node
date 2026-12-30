# Contributing

## Setup

```sh
npm install
npm run build
```

## Tests

```sh
npm test
```

Tests run against a fake fetch transport and need no Deskline
account and no QuickBooks company file.

## Generated code

The resource modules under `src/resources/qbd/` and the bundled
`openapi.json` come from the Deskline OpenAPI document. When the API
changes, regenerate from the new document instead of editing
generated files by hand. Hand-written code belongs in `src/core`,
`src/client.ts`, and the non-generated resource wrappers.

## Releases

Releases are cut by release-please from conventional commits on
`main`. Do not bump versions by hand.
