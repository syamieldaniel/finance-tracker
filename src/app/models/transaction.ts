export type TransactionType = 'income' | 'expense';

// Shared shape for every income or expense entry in the app.
export interface Transaction {
  id: number;
  type: TransactionType;
  amount: number;
  description: string;
  date: string;
  category: string;
}
