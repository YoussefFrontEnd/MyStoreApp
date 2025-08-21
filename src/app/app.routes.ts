import { Routes } from '@angular/router';
import { AllComponent } from '../component/all/all.component';
import { NotfoundComponent } from '../component/notfound/notfound.component';
import { DetailsComponent } from '../component/details/details.component';
import { CategroyComponent } from '../component/categroy/categroy.component';
import { LoginComponent } from '../component/login/login.component';
import { RegisterComponent } from '../component/register/register.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'login', component: LoginComponent, title: 'Login' },
  { path: 'register', component: RegisterComponent, title: 'Register' },

  { path: 'all', component: AllComponent, title: 'all', canActivate: [authGuard] },
  { path: 'details/:id', component: DetailsComponent, title: 'details', canActivate: [authGuard] },
  { path: 'categroy', component: CategroyComponent, title: 'categroy', canActivate: [authGuard] },

  { path: '**', component: NotfoundComponent, title: 'error404' }
];
