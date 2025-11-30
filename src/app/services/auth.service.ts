import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private loggedIn$ = new BehaviorSubject<boolean>(!!localStorage.getItem('currentUser'));
  readonly isLoggedIn$ = this.loggedIn$.asObservable();

  constructor() {
    // Initialize registered users from localStorage or use empty array
    if (!localStorage.getItem('registeredUsers')) {
      localStorage.setItem('registeredUsers', JSON.stringify([]));
    }
  }

  isLoggedIn(): boolean {
    return this.loggedIn$.value;
  }

  register(email: string, password: string, name: string, college?: string): boolean {
    // Check if user already registered
    const users = this.getRegisteredUsers();
    if (users.some(u => u.email === email)) {
      return false; // User already exists
    }
    // Add new user
    users.push({ email, password, name, college });
    localStorage.setItem('registeredUsers', JSON.stringify(users));
    return true;
  }

  login(email: string, password: string): boolean {
    const users = this.getRegisteredUsers();
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      localStorage.setItem('currentUser', JSON.stringify(user));
      this.loggedIn$.next(true);
      return true;
    }
    return false;
  }

  logout(): void {
    localStorage.removeItem('currentUser');
    this.loggedIn$.next(false);
  }

  private getRegisteredUsers(): any[] {
    const stored = localStorage.getItem('registeredUsers');
    return stored ? JSON.parse(stored) : [];
  }
}
