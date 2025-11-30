import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  model: any = {};
  errorMessage = '';

  constructor(private auth: AuthService, private router: Router) {}

  onSubmit() {
    this.errorMessage = '';
    if (!this.model.email || !this.model.password) {
      this.errorMessage = 'Email and password are required.';
      return;
    }
    const success = this.auth.login(this.model.email, this.model.password);
    if (!success) {
      this.errorMessage = 'Invalid email or password. Please check your credentials or register first.';
      return;
    }
    this.router.navigate(['/competitions']);
  }
}
