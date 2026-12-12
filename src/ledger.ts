import { calculateFee } from "./fees.js";
import type { Ledger, NewTransaction, Transaction } from "./types.js";

export function addTransaction(
  ledger: Ledger,
  tx: NewTransaction
): Transaction {
  const fee = calculateFee(tx.amount, tx.type);

  const newTx = {
    id: String(Date.now()),
    date: tx.date || new Date().toISOString(),
    fee,
    ...tx,
  } as Transaction;

  ledger.transactions.push(newTx);

  ledger.balance +=
    tx.type === "receive" ? tx.amount : -tx.amount - fee;

  return newTx;
}

export function getByContact(
  ledger: Ledger,
  contact: string
): Transaction[] {
  return ledger.transactions.filter(
    (transaction) =>
      "contact" in transaction &&
      transaction.contact.toLowerCase() === contact.toLowerCase()
  );
}