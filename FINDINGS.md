# TypeScript Migration Findings

| # | Bug / Risk Found | File | How TypeScript Found It | Fix |
|---|---|---|---|---|
| 1 | Function parameters had implicit `any` types (`amount` and `date`). | format.js | `checkJs` reported TS7006 for both parameters under strict checking. | Added `amount: number` and `date: string`, with explicit `string` return types, during migration to `format.ts`. |
| 2 | The `file` parameter had an implicit `any` type in `loadLedger`. | storage.js | `checkJs` reported TS7006 under strict checking. | Added the `string` type to the file parameter in `storage.ts`. |
| 3 | The caught error was treated as `unknown`, so accessing `err.code` directly was unsafe. | storage.js | TypeScript reported TS18046. | Used `instanceof Error` and checked for the `code` property before comparing it with `ENOENT`. |
| 4 | The `file` and `ledger` parameters had implicit `any` types in `saveLedger`. | storage.js | `checkJs` reported TS7006 for both parameters. | Added `file: string` and `ledger: Ledger` in `storage.ts`. |
