import { Routes } from '@angular/router';

import { Login } from './components/login/login';
import { Dashboard } from './pages/dashboard/dashboard';
import { Transactions } from './pages/transactions/transactions';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },

  // Dashboard is shown after the simple password check.
  { path: 'dashboard', component: Dashboard },

  // Sidebar links route here so transaction tools stay off the dashboard.
  { path: 'transactions', component: Transactions },

  // Unknown URLs safely return the user to the login page.
  { path: '**', redirectTo: 'login' }
];
