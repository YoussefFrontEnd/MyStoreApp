// src/app/guards/auth.guard.ts
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  if (typeof window !== 'undefined' && localStorage.getItem('user')) {
    return true;
  }
  const router = new Router();
  router.navigate(['/login']);
  return false;
};
