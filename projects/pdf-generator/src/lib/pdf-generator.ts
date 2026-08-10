import { Injectable } from '@angular/core';
import { jsPDF } from 'jspdf';

export interface PdfReportTransaction {
  type: 'income' | 'expense';
  amount: number;
  description: string;
  date: string;
  category: string;
}

export interface PdfReportSummary {
  income: number;
  expense: number;
  balance: number;
}

@Injectable({
  providedIn: 'root',
})
export class PdfGeneratorService {
  exportToPdf(content: string, fileName: string): void {
    const doc = new jsPDF();

    // Add simple text content to the PDF.
    doc.text(content, 10, 10);

    // Download the generated PDF file.
    doc.save(fileName);
  }

  generateFinanceReport(
    summary: PdfReportSummary,
    transactions: PdfReportTransaction[],
    fileName = 'finance-report.pdf',
  ): void {
    const doc = new jsPDF();

    // Add title.
    doc.setFontSize(16);
    doc.text('Personal Finance Report', 10, 10);

    // Add date.
    doc.setFontSize(12);
    const today = new Date().toLocaleDateString();
    doc.text('Generated ' + today, 10, 20);

    // Add summary details.
    doc.text('Balance: ' + this.formatCurrency(summary.balance), 10, 35);
    doc.text('Income: ' + this.formatCurrency(summary.income), 10, 45);
    doc.text('Expenses: ' + this.formatCurrency(summary.expense), 10, 55);

    // Create table headings.
    const headers = ['Date', 'Description', 'Category', 'Type', 'Amount'];

    // Create table data.
    const data: string[][] = [];

    if (transactions.length === 0) {
      data.push(['-', 'No transactions recorded yet.', '-', '-', '-']);
    } else {
      for (const transaction of transactions) {
        let amount = '';

        if (transaction.type === 'income') {
          amount = '+' + this.formatCurrency(transaction.amount);
        } else {
          amount = '-' + this.formatCurrency(transaction.amount);
        }

        data.push([
          transaction.date,
          transaction.description,
          transaction.category,
          transaction.type,
          amount,
        ]);
      }
    }

    // leftPosition controls where text starts from the left side of the page.
    let leftPosition = 10;

    // topPosition controls where text appears from the top of the page.
    let topPosition = 75;

    // Print table headers.
    doc.setFont('helvetica', 'bold');

    for (const header of headers) {
      doc.text(header, leftPosition, topPosition);
      leftPosition = leftPosition + 38;
    }

    topPosition = topPosition + 10;

    // Print table rows.
    doc.setFont('helvetica', 'normal');

    for (const row of data) {
      leftPosition = 10;

      for (const value of row) {
        doc.text(value, leftPosition, topPosition);
        leftPosition = leftPosition + 38;
      }

      topPosition = topPosition + 10;
    }

    // Download the generated finance report.
    doc.save(fileName);
  }

  private formatCurrency(amount: number): string {
    // Format all amounts as Malaysian Ringgit.
    return new Intl.NumberFormat('en-MY', {
      style: 'currency',
      currency: 'MYR',
    }).format(amount);
  }
}
