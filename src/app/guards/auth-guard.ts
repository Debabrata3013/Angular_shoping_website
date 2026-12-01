
import { inject } from '@angular/core';
import {
    CanActivateFn,
    Router
} from '@angular/router';
import { ShopService } from '../services/shop';

export const authGuard: CanActivateFn = (route, state) => {

    const shop = inject(ShopService);
    const router = inject(Router);

    const user = shop.getCurrentUser();

    if (user) {
        return true;
    }

    return router.createUrlTree(['/login'], {
        queryParams: {
            returnUrl: state.url
        }
    });
};

