import { Component, inject } from '@angular/core';
import { TransactionService } from '../../services/transaction';
import { Transaction } from '../../models/transaction';

@Component({
  selector: 'app-transaction-list',
  templateUrl: './transaction-list.html',
  styleUrl: './transaction-list.css'
})
export class TransactionList {

  private transactionService = inject(TransactionService);

  transactions: Transaction[] = [];

  constructor() {

    // Subscribe once so the list refreshes after adding or deleting a transaction.
    this.transactionService
      .getTransactions()
      .subscribe(data => {

        this.transactions = data;

      });

  }

  delete(id: number) {

    // Delete by id so only the selected transaction is removed.
    this.transactionService.deleteTransaction(id);

  }

}
