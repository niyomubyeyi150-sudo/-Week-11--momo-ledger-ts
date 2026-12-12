
import { calculateFee } from "./fees.js";
import type { Ledger, NewTransaction, Transaction } from "./types.js";

export function addTransaction(
  ledger: Ledger,
  tx: NewTransaction
): Transaction {
  const fee = calculateFee(tx.amount, tx.type);

  const newTx: Transaction = {
    ...tx,
    id: String(Date.now()),
    date: tx.date ?? new Date().toISOString(),
    fee,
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

export function listTransactions(ledger: Ledger): Transaction[] {
  return ledger.transactions;
}

export function getBalance(ledger: Ledger): number {
  return ledger.balance;
}
