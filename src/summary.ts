
import type { Ledger, TransactionType } from "./types.js";

// Calculate the total amount for each transaction type.
export function getTotalsByType(
  ledger: Ledger
): Record<TransactionType, number> {
  const totals: Record<TransactionType, number> = {
    send: 0,
    receive: 0,
    withdraw: 0,
    airtime: 0,
  };

  for (const transaction of ledger.transactions) {
    totals[transaction.type] += transaction.amount;
  }

  return totals;
}

// Calculate transaction totals for each month.
export function getTotalsByMonth(
  ledger: Ledger
): Record<string, number> {
  const totals: Record<string, number> = {};

  for (const transaction of ledger.transactions) {
    const month = transaction.date.slice(0, 7);

    if (!totals[month]) {
      totals[month] = 0;
    }

    totals[month] += transaction.amount;
  }

  return totals;
}

// Find the contacts with the highest number of transactions.
export function getTopContacts(
  ledger: Ledger,
  limit: number = 5
): [string, number][] {
  const contacts: Record<string, number> = {};

  for (const transaction of ledger.transactions) {
    if (
      transaction.type === "send" ||
      transaction.type === "receive"
    ) {
      const contact = transaction.contact;

      contacts[contact] = (contacts[contact] || 0) + 1;
    }
  }

  return Object.entries(contacts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit);
}
