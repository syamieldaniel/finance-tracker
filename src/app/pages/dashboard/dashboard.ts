import { Component, inject } from '@angular/core';
import { PdfGeneratorService } from 'pdf-generator';

import { Chart } from '../../components/chart/chart';
import { SummaryCard } from '../../components/summary-card/summary-card';

import { Transaction, TransactionService } from '../../services/transaction';

@Component({
  selector: 'app-dashboard',
  imports: [SummaryCard, Chart],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  private transactionService = inject(TransactionService);
  private pdfGenerator = inject(PdfGeneratorService);

  income = 0;

  expense = 0;

  balance = 0;

  transactions: Transaction[] = [];

  constructor() {
    // Cache the latest transaction list and summary totals for dashboard display and export.
    this.transactionService.getTransactions().subscribe((transactions) => {
      this.transactions = transactions;

      this.income = transactions
        .filter((t) => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);

      this.expense = transactions
        .filter((t) => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);

      this.balance = this.income - this.expense;
    });
  }

  downloadPdf(): void {
    // Reuse the same dashboard figures shown on screen to avoid mismatched report totals.
    this.pdfGenerator.generateFinanceReport(
      {
        income: this.income,
        expense: this.expense,
        balance: this.balance,
      },
      this.transactions,
      'personal-finance-report.pdf',
    );
  }
}
