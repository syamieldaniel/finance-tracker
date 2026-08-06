import { Component, inject } from '@angular/core';

import { Chart } from '../../components/chart/chart';
import { SummaryCard } from '../../components/summary-card/summary-card';

import { TransactionService } from '../../services/transaction';

@Component({
  selector: 'app-dashboard',
  imports: [SummaryCard, Chart],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  private transactionService = inject(TransactionService);

  income = 0;

  expense = 0;

  balance = 0;

  constructor() {
    this.transactionService.getTransactions().subscribe((transactions) => {
      this.income = transactions
        .filter((t) => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);

      this.expense = transactions
        .filter((t) => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);

      this.balance = this.income - this.expense;
    });
  }
}
