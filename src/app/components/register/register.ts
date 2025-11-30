import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  user: any = {};
  errorMessage = '';

  constructor(private auth: AuthService, private router: Router) {}

  register() {
    this.errorMessage = '';
    if (!this.user.email || !this.user.password || !this.user.name) {
      this.errorMessage = 'Email, password, and name are required.';
      return;
    }
    if (this.user.password.length < 4) {
      this.errorMessage = 'Password must be at least 4 characters.';
      return;
    }
    const success = this.auth.register(this.user.email, this.user.password, this.user.name, this.user.college);
    if (!success) {
      this.errorMessage = 'Email already registered. Please use a different email or login.';
      return;
    }
    alert('Account created successfully! You can now login.');
    this.router.navigate(['/login']);
  }
}
