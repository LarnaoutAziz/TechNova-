import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

  constructor(private auth: AuthService, private router: Router) {}

  get isLoggedIn$() {
    return this.auth.isLoggedIn$;
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/']);
  }
}
