import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private loggedInSubject = new BehaviorSubject<boolean>(false);
  isLoggedIn$: Observable<boolean> = this.loggedInSubject.asObservable();

  constructor() {
    // تأكد إن الكود بيتنفذ في المتصفح فقط (مش SSR)
    if (typeof window !== 'undefined' && localStorage.getItem('user')) {
      this.loggedInSubject.next(true);
    }
  }

  login(userData: any) {
    if (typeof window !== 'undefined') {
      localStorage.setItem('user', JSON.stringify(userData));
      this.loggedInSubject.next(true);
    }
  }

  logout() {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('user');
      this.loggedInSubject.next(false);
    }
  }

  get isLoggedIn(): boolean {
    return this.loggedInSubject.value;
  }
}
