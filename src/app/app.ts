import { Component, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { PdfGeneratorService } from 'pdf-generator';
import { filter } from 'rxjs';

import { Navbar } from './components/navbar/navbar';
import { Sidebar } from './components/sidebar/sidebar';
import { Transaction, TransactionService } from './services/transaction';

@Component({
  selector: 'app-root',
  // App-level layout pieces stay outside the router outlet so they persist across pages.
  imports: [RouterOutlet, RouterLink, Sidebar, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly router = inject(Router);
  private readonly pdfGenerator = inject(PdfGeneratorService);
  private readonly transactionService = inject(TransactionService);

  readonly isLoginPage = signal(this.router.url.startsWith('/login'));
  readonly isDashboardPage = signal(this.router.url.startsWith('/dashboard'));

  income = 0;
  expense = 0;
  balance = 0;
  transactions: Transaction[] = [];

  constructor() {
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => {
        this.isLoginPage.set(event.urlAfterRedirects.startsWith('/login'));
        this.isDashboardPage.set(event.urlAfterRedirects.startsWith('/dashboard'));
      });

    // Keep layout-level totals in sync so the header PDF action exports current data.
    this.transactionService.getTransactions().subscribe((transactions) => {
      this.transactions = transactions;

      this.income = transactions
        .filter((transaction) => transaction.type === 'income')
        .reduce((sum, transaction) => sum + transaction.amount, 0);

      this.expense = transactions
        .filter((transaction) => transaction.type === 'expense')
        .reduce((sum, transaction) => sum + transaction.amount, 0);

      this.balance = this.income - this.expense;
    });
  }

  downloadPdf(): void {
    // The PDF service owns formatting; the app passes only report data and file naming.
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
