import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { TransactionService } from '../../services/transaction';

@Component({
  selector: 'app-transaction-form',
  imports: [ReactiveFormsModule],
  templateUrl: './transaction-form.html',
  styleUrl: './transaction-form.css',
})
export class TransactionForm {

  private transactionService = inject(TransactionService);

  // Reactive form stores the fields needed to create one transaction.
  transactionForm = new FormGroup({
    description: new FormControl(''),
    amount: new FormControl(0),
    category: new FormControl('Food'),
    type: new FormControl('expense'),
    date: new FormControl(new Date().toISOString().split('T')[0]),
  });

  addTransaction() {

    // Convert form values into the Transaction shape expected by the service.
    this.transactionService.addTransaction({
      id: Date.now(),
      description: this.transactionForm.value.description ?? '',
      amount: Number(this.transactionForm.value.amount),
      category: this.transactionForm.value.category ?? '',
      type: (this.transactionForm.value.type as 'income' | 'expense'),
      date: this.transactionForm.value.date ?? '',
    });

    // Reset to sensible defaults so the user can quickly add another transaction.
    this.transactionForm.reset({
      description: '',
      amount: 0,
      category: 'Food',
      type: 'expense',
      date: new Date().toISOString().split('T')[0],
    });

    alert('Transaction added!');
  }

}
