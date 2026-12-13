
# JavaScript Risks — MoMo Ledger

This document identifies potential JavaScript risks in the MoMo Ledger project based on the workshop requirements and examples. The original JavaScript project files were not provided, so these are potential risks that need to be checked during migration rather than confirmed bugs in the original implementation.

## 1. Loose Equality (`==`)

**Potential risk:** JavaScript allows type coercion when using loose equality (`==`). This can cause unexpected comparisons when values have different types.

**Example:**

```js
if (transaction.amount == "1000") {
  // ...
}
```

**TypeScript improvement:** Use strict equality (`===`) and define the expected types of values. TypeScript helps detect incompatible comparisons during development.

## 2. Inconsistent Date Types

**Potential risk:** Dates may be represented as JavaScript `Date` objects in some parts of the application and strings in others. Comparing, storing, or formatting them inconsistently can produce unexpected results.

**Example:**

```js
const transactionDate = new Date();
const savedDate = "2026-12-13";
```

**TypeScript improvement:** Define a consistent date representation, such as `string`, in the transaction model. Convert the string to a `Date` object when date operations are required.

## 3. CLI Amounts Are Strings

**Potential risk:** Command-line arguments are received as strings. Treating an amount as a number without converting and validating it can cause incorrect calculations.

**Example:**

```js
const amount = "5000";
const total = amount + 1000;
```

In this example, JavaScript may concatenate the values instead of performing numerical addition.

**TypeScript improvement:** Convert CLI arguments to numbers and validate them before using them in calculations. Define function parameters that represent amounts as `number`.

## 4. Optional Transaction Properties

**Potential risk:** Different transaction types have different properties. For example, a send transaction may have a `contact` property, while an airtime transaction may have a `phone` property. Accessing a property without checking the transaction type may return `undefined`.

**Example:**

```js
const transaction = {
  type: "airtime",
  amount: 1000,
  phone: "0780000000"
};

console.log(transaction.contact);
```

**TypeScript improvement:** Use discriminated unions to define the properties required by each transaction type. TypeScript can then narrow the transaction type and prevent access to properties that do not belong to that type.

## 5. Missing or Invalid Transaction Data

**Potential risk:** Data loaded from JSON files may be missing required properties, contain incorrect values, or have an unexpected structure. Using this data without validation can cause runtime errors or incorrect ledger calculations.

**Example:**

```js
const transaction = JSON.parse(jsonData);

console.log(transaction.amount.toFixed(2));
```

If `amount` is missing or is not a number, this operation may fail.

**TypeScript improvement:** Define transaction and ledger models to describe the expected data structure. Validate external JSON data at runtime before treating it as a valid ledger because TypeScript types alone cannot guarantee that external data is correct.

## 6. Unsafe Error Handling

**Potential risk:** JavaScript code may assume that every caught error is an Error object with a specific property, such as `code`. Accessing that property without checking the error structure can cause unsafe operations.

**Example:**

```js
try {
  // Read ledger file
} catch (err) {
  if (err.code === "ENOENT") {
    // Handle missing file
  }
}
```

**TypeScript improvement:** Treat caught errors as `unknown` and narrow their types before accessing properties. This helps prevent unsafe assumptions about the structure of an error.

## Conclusion

JavaScript is flexible, but its dynamic typing can allow incorrect values, missing properties, and unsafe operations to go unnoticed until runtime.

TypeScript helps address these risks through explicit types, strict checking, discriminated unions, and safer error handling. However, runtime validation is still necessary for external data, such as JSON files and command-line arguments.

These risks provide a foundation for identifying and addressing potential problems during the MoMo Ledger TypeScript migration.
