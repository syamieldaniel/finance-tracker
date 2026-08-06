import { Component } from '@angular/core';

import { TransactionForm } from '../../components/transaction-form/transaction-form';
import { TransactionList } from '../../components/transaction-list/transaction-list';

@Component({
  selector: 'app-transactions',
  // Combines the add form and recent transaction list into one routed page.
  imports: [
    TransactionForm,
    TransactionList
  ],
  templateUrl: './transactions.html',
  styleUrl: './transactions.css'
})
export class Transactions {
}
