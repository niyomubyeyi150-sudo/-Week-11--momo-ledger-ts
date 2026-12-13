# TypeScript Migration Findings

| # | Bug / Risk Found | File | How TypeScript Found It | Fix |
|---|---|---|---|---|
| 1 | Function parameters had implicit `any` types (`amount` and `date`). | format.js | `checkJs` reported TS7006 for both parameters under strict checking. | Added `amount: number` and `date: string`, with explicit `string` return types, during migration to `format.ts`. |