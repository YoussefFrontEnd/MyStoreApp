// src/component/login/login.component.ts
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../servies/auth.service';
import { inject, PLATFORM_ID } from '@angular/core';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
})
export class LoginComponent {
  private platformId = inject(PLATFORM_ID);

  email = '';
  password = '';
  errorMessage = '';

  constructor(private router: Router, private authService: AuthService) {}

  canLogin(): boolean {
    if (!isPlatformBrowser(this.platformId)) return false;
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    return !!user && this.email === user?.email && this.password === user?.password;
  }

  login() {
    if (!isPlatformBrowser(this.platformId)) return;

    const user = JSON.parse(localStorage.getItem('user') || 'null');
    if (user && this.email === user.email && this.password === user.password) {
      this.errorMessage = '';
      // مهم جدًا — ده اللي بيخلي النافبار تظهر فورًا
      this.authService.login(user);
      this.router.navigate(['/all']);
    } else {
      this.errorMessage = 'Invalid email or password';
    }
  }

  goToRegister() {
    this.router.navigate(['/register']);
  }
}
