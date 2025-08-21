// src/component/register/register.component.ts
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { inject, PLATFORM_ID } from '@angular/core';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register.component.html',
})
export class RegisterComponent {
  private platformId = inject(PLATFORM_ID);

  name = '';
  email = '';
  password = '';
  errorMessage = '';
  successMessage = '';

  constructor(private router: Router) {}

  register() {
    if (!this.name || !this.email || !this.password) {
      this.errorMessage = 'Please fill all fields';
      this.successMessage = '';
      return;
    }

    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(
        'user',
        JSON.stringify({ name: this.name, email: this.email, password: this.password })
      );
    }
    this.errorMessage = '';
    this.successMessage = 'Account created successfully!';
    setTimeout(() => this.router.navigate(['/login']), 800);
  }
}
