
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  ActivatedRoute,
  Router,
  RouterLink
} from '@angular/router';

import { ShopService } from '../../services/shop';
import { NotificationService } from '../../services/notification';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  email = '';
  password = '';

  showPassword = false;

  constructor(
    private shop: ShopService,
    private notification: NotificationService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  login(): void {

    if (!this.email || !this.password) {
      this.notification.show('Please enter email and password');
      return;
    }

    const success = this.shop.loginUser(
      this.email.trim(),
      this.password
    );

    if (success) {

      this.notification.show('Login successful');

      // Get the page the user wanted to visit
      const returnUrl =
        this.route.snapshot.queryParamMap.get('returnUrl');

      // Go to Checkout or the requested page
      this.router.navigateByUrl(returnUrl || '/');

    } else {

      this.notification.show('Invalid email or password');

    }
  }

}