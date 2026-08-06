import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { inject } from '@angular/core';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private readonly router = inject(Router);

  password = '';
  errorMessage = '';

  login() {
    if (this.password === '123') {
      void this.router.navigateByUrl('/dashboard');
    } else {
      this.errorMessage = 'Wrong password';
    }
  }
}
