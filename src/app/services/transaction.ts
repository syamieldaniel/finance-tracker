import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: number;
  type: TransactionType;
  amount: number;
  description: string;
  date: string;
  category: string;
}

@Injectable({
  providedIn: 'root'
})
export class TransactionService {

  // Key used to store and retrieve transactions from browser localStorage.
  private storageKey = 'transactions';

  // Holds the latest transaction list and sends updates to subscribed components.
  private transactionsSubject =
    new BehaviorSubject<Transaction[]>(this.loadTransactions());

  // Public read-only stream used by components like the list, dashboard, and chart.
  transactions$ = this.transactionsSubject.asObservable();

  constructor() {}

  // Reads saved transactions from localStorage when the app starts or data changes.
  private loadTransactions(): Transaction[] {

    const data = localStorage.getItem(this.storageKey);

    // If there is no saved data yet, return an empty list.
    return data ? JSON.parse(data) : [];

  }

  // Saves the latest transaction list and notifies all subscribers immediately.
  private save(transactions: Transaction[]) {

    localStorage.setItem(
      this.storageKey,
      JSON.stringify(transactions)
    );

    this.transactionsSubject.next(transactions);

  }

  addTransaction(transaction: Transaction) {

    const transactions = this.loadTransactions();

    // Add new transactions to the start so recent items appear first.
    transactions.unshift(transaction);

    this.save(transactions);

  }

  deleteTransaction(id: number) {

    // Keep every transaction except the one that matches the selected id.
    const updated = this
      .loadTransactions()
      .filter(t => t.id !== id);

    this.save(updated);

  }

  getTransactions() {

    // Components subscribe to this to stay updated when transactions change.
    return this.transactions$;

  }

}
