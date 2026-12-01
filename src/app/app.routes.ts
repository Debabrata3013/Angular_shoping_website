
import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';
import { guestGuard } from './guards/guest-guard';

import { Home } from './pages/home/home';
import { Products } from './pages/products/products';
import { ProductDetails } from './pages/product-details/product-details';
import { Cart } from './pages/cart/cart';
import { Orders } from './pages/orders/orders';
import { Wishlist } from './pages/wishlist/wishlist';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { Checkout } from './pages/checkout/checkout';
import { Success } from './pages/success/success';
import { OrderDetails } from './pages/order-details/order-details';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'products', component: Products },
    { path: 'product-details', component: ProductDetails },
    { path: 'cart', component: Cart },
    { path: 'orders', component: Orders },
    { path: 'wishlist', component: Wishlist },

    { path: 'login', component: Login, canActivate: [guestGuard] },
    { path: 'register', component: Register, canActivate: [guestGuard] },

    { path: 'checkout', component: Checkout, canActivate: [authGuard] },
    { path: 'success', component: Success },
    { path: 'orders/:orderId', component: OrderDetails },

    { path: '**', redirectTo: '' }
];
