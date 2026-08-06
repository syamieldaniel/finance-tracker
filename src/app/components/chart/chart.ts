import { Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { BaseChartDirective } from 'ng2-charts';

import { ChartConfiguration } from 'chart.js';
import { Transaction } from '../../models/transaction';
import { TransactionService } from '../../services/transaction';

@Component({
  selector: 'app-chart',
  // BaseChartDirective turns the canvas in the template into a Chart.js chart.
  imports: [BaseChartDirective],
  templateUrl: './chart.html',
  styleUrl: './chart.css',
})
export class Chart {
  private transactionService = inject(TransactionService);
  private destroyRef = inject(DestroyRef);

  hasChartData = false;

  // Monthly income and expense totals built from saved transactions.
  public lineChartData: ChartConfiguration<'line'>['data'] = {
    labels: [],
    datasets: [
      {
        data: [],
        label: 'Income',
      },
      {
        data: [],
        label: 'Expenses',
      },
    ],
  };

  // Allows the chart to fill the fixed-height frame from the CSS.
  public lineChartOptions: ChartConfiguration<'line'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
  };

  // Keep this as a literal type so it matches ChartConfiguration<'line'>.
  public lineChartType: 'line' = 'line';

  constructor() {
    this.transactionService
      .getTransactions()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((transactions) => {
        this.updateChartData(transactions);
      });
  }

  private updateChartData(transactions: Transaction[]) {
    const monthlyTotals = new Map<string, { income: number; expense: number }>();

    transactions.forEach((transaction) => {
      const monthKey = this.getMonthKey(transaction.date);

      if (!monthKey) {
        return;
      }

      const totals = monthlyTotals.get(monthKey) ?? { income: 0, expense: 0 };
      totals[transaction.type] += transaction.amount;
      monthlyTotals.set(monthKey, totals);
    });

    const sortedMonthKeys = [...monthlyTotals.keys()].sort();

    this.hasChartData = sortedMonthKeys.length > 0;
    this.lineChartData = {
      labels: sortedMonthKeys.map((monthKey) => this.formatMonthLabel(monthKey)),
      datasets: [
        {
          data: sortedMonthKeys.map((monthKey) => monthlyTotals.get(monthKey)?.income ?? 0),
          label: 'Income',
        },
        {
          data: sortedMonthKeys.map((monthKey) => monthlyTotals.get(monthKey)?.expense ?? 0),
          label: 'Expenses',
        },
      ],
    };
  }

  private getMonthKey(date: string) {
    const [year, month] = date.split('-');

    if (!year || !month) {
      return '';
    }

    return `${year}-${month}`;
  }

  private formatMonthLabel(monthKey: string) {
    const [year, month] = monthKey.split('-').map(Number);
    const date = new Date(year, month - 1, 1);

    return new Intl.DateTimeFormat('en', {
      month: 'short',
      year: 'numeric',
    }).format(date);
  }
}
