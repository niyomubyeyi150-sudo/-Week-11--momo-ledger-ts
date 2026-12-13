
export function formatMoney(amount: number): string {
  return `${amount.toLocaleString("en-RW")} RWF`;
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-RW", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
