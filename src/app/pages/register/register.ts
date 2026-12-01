
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { ShopService } from '../../services/shop';
import { NotificationService } from '../../services/notification';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {

  showPassword = false;
  showConfirmPassword = false;
  

  name = '';
  email = '';
  password = '';
  confirmPassword = '';

  constructor(
    private shop: ShopService,
    private notification: NotificationService,
    private router: Router
  ) {}

  register(): void {
    if (!this.name.trim() || !this.email.trim() || !this.password) {
      this.notification.show('Please fill in all fields');
      return;
    }

    if (this.password.length < 6) {
      this.notification.show('Password must be at least 6 characters');
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.notification.show('Passwords do not match');
      return;
    }

    const success = this.shop.registerUser(
      this.name.trim(),
      this.email.trim(),
      this.password
    );

    if (success) {
      this.notification.show('Registration successful');

      this.router.navigate(['/login']);
    } else {
      this.notification.show('Email is already registered');
    }
  }

}
