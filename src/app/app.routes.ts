
import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Competitions } from './components/competitions/competitions';
import { PastWinners } from './components/past-winners/past-winners';
import { About } from './components/about/about';
import { Login } from './components/login/login';
import { Register } from './components/register/register';
import { authGuard } from './services/auth.guard';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'competitions', component: Competitions, canActivate: [authGuard] },
  { path: 'past-winners', component: PastWinners },
  { path: 'about', component: About },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
];
