
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { ShopService } from '../services/shop';

export const guestGuard: CanActivateFn = () => {
  const shop = inject(ShopService);
  const router = inject(Router);

  const user = shop.getCurrentUser();

  console.log('Current logged-in user:', user);

  if (user) {
    return router.createUrlTree(['/']);
  }

  return true;
};
