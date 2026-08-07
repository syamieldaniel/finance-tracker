import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Budget {
  id: number;
  category: string;
  limit: number;
  spent: number;
}

@Component({
  selector: 'app-budgets',
  imports: [FormsModule],
  templateUrl: './budgets.html',
  styleUrl: './budgets.css',
})
export class Budgets {
  storageKey = 'budgets';

  budgets: Budget[] = [];

  category = '';
  limit = 0;
  spent = 0;

  constructor() {
    this.loadBudgets();
  }

  loadBudgets() {
    const data = localStorage.getItem(this.storageKey);

    if (data) {
      this.budgets = JSON.parse(data);
    } else {
      this.budgets = [
        {
          id: 1,
          category: 'Food',
          limit: 500,
          spent: 220,
        },
        {
          id: 2,
          category: 'Transport',
          limit: 200,
          spent: 80,
        },
        {
          id: 3,
          category: 'Shopping',
          limit: 300,
          spent: 150,
        },
      ];

      this.saveBudgets();
    }
  }

  saveBudgets() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.budgets));
  }

  getTotalBudget() {
    let total = 0;

    for (const budget of this.budgets) {
      total = total + budget.limit;
    }

    return total;
  }

  getTotalSpent() {
    let total = 0;

    for (const budget of this.budgets) {
      total = total + budget.spent;
    }

    return total;
  }

  getRemainingBudget() {
    return this.getTotalBudget() - this.getTotalSpent();
  }

  getProgress(budget: Budget) {
    const progress = (budget.spent / budget.limit) * 100;

    if (progress > 100) {
      return 100;
    }

    return progress;
  }

  addBudget() {
    if (this.category === '' || this.limit <= 0) {
      return;
    }

    const newBudget: Budget = {
      id: Date.now(),
      category: this.category,
      limit: this.limit,
      spent: this.spent,
    };

    this.budgets.push(newBudget);
    this.saveBudgets();

    this.category = '';
    this.limit = 0;
    this.spent = 0;
  }

  updateBudget() {
    this.saveBudgets();
  }

  deleteBudget(id: number) {
    this.budgets = this.budgets.filter((budget) => budget.id !== id);
    this.saveBudgets();
  }
}
