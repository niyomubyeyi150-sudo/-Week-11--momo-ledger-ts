
import { readFile, writeFile } from "node:fs/promises";
import type { Ledger } from "./types.js";

function isLedger(value: unknown): value is Ledger {
  return (
    typeof value === "object" &&
    value !== null &&
    "owner" in value &&
    "balance" in value &&
    "transactions" in value &&
    Array.isArray(value.transactions)
  );
}

export async function loadLedger(file: string): Promise<Ledger> {
  try {
    const raw: unknown = JSON.parse(await readFile(file, "utf8"));

    if (!isLedger(raw)) {
      throw new Error("Ledger file is corrupted");
    }

    return raw;
  } catch (err) {
    if (
      err instanceof Error &&
      "code" in err &&
      err.code === "ENOENT"
    ) {
      return {
        owner: "me",
        balance: 0,
        transactions: [],
      };
    }

    throw err;
  }
}

export async function saveLedger(
  file: string,
  ledger: Ledger
): Promise<void> {
  const data = JSON.stringify(ledger, null, 2);
  await writeFile(file, data, "utf8");
}
