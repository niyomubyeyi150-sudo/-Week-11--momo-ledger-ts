# JavaScript Risks — MoMo Ledger

This document identifies potential JavaScript risks in the MoMo Ledger project based on the workshop requirements and examples. The original JavaScript project files were not provided, so these are potential risks that need to be checked during migration.

## 1. Loose Equality (`==`)

**Potential risk:** JavaScript allows type coercion when using `==`. This can cause unexpected comparisons.

**Example:**
```js
if (transaction.amount == "1000") {
  // ...
}
```

**TypeScript improvement:** Use strict equality (`===`) and define the expected types.

## 2. Inconsistent Date Types

**Potential risk:** Dates may be represented as JavaScript `Date` objects in some places and strings in others. Comparing or formatting them inconsistently can produce unexpected results.

**TypeScript improvement:** Define a consistent date representation, such as `string`, and convert it to `Date` when date operations are required.

## 3. CLI Amounts Are Strings

**Potential risk:** Command-line arguments are received as strings. Treating an amount as a number without converting it can cause incorrect calculations.

**Example:**
```js
const amount = "5000";
```

**TypeScript improvement:** Convert and validate the value before using it as a number.

## 4. Optional Transaction Properties

**Potential risk:** Different transaction types have different properties. For example, a send transaction may have `contact`, while an airtime transaction may have `phone`. Accessing `transaction.contact` without checking the transaction type may return `undefined`.

**TypeScript improvement:** Use discriminated unions to ensure that each transaction type has the correct properties.

## 5. Missing or Invalid Transaction Data

**Potential risk:** Data loaded from JSON files may not contain all required properties or may have incorrect values.

**TypeScript improvement:** Define transaction models and validate external data before treating it as a valid transaction.

## Conclusion

TypeScript can help identify incorrect types, missing properties, and unsafe operations during development. However, runtime validation is still necessary for data received from external sources such as JSON files and CLI arguments.