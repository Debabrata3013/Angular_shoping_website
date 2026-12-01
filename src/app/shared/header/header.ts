
import { Component, Inject } from '@angular/core';

import {
    Router,
    RouterLink,
    RouterLinkActive
} from '@angular/router';

import { FormsModule } from '@angular/forms';

import {
    Product,
    ShopService
} from '../../services/shop';


@Component({
    selector: 'app-header',
    standalone: true,

    imports: [
        RouterLink,
        RouterLinkActive,
        FormsModule
    ],

    templateUrl: './header.html',
    styleUrl: './header.css'
})
export class Header {

    searchText = '';

    constructor(
        @Inject(ShopService) public shop: ShopService,
        private router: Router
    ) {}


    // Search suggestions
    get searchSuggestions(): Product[] {

        const search = this.searchText.trim().toLowerCase();

        if (!search) {
            return [];
        }

        return this.shop.getProducts()
            .filter(product =>
                product.name.toLowerCase().includes(search) ||
                product.category.toLowerCase().includes(search)
            )
            .slice(0, 5);
    }


    // Open selected product
    selectSuggestion(product: Product): void {

        this.searchText = '';

        this.router.navigate(['/product-details'], {
            queryParams: {
                id: product.id
            }
        });
    }


    // Navigate to selected category
    openCategory(category: string): void {

        const categoryMap: { [key: string]: string } = {
            'Phones': 'Phones',
            'Audio': 'Audio',
            'Laptops': 'Laptops',
            'Home Appliances': 'Home',
            'Accessories': 'Accessories'
        };

        const selectedCategory = categoryMap[category] || category;

        this.router.navigate(['/products'], {
            queryParams: {
                category: selectedCategory,
                search: null,
                sort: null
            }
        });
    }


    // Search products
    searchProducts(): void {

        const search = this.searchText.trim();

        this.router.navigate(['/products'], {
            queryParams: {
                search: search || null,
                category: null,
                sort: null
            }
        });
    }


    // Cart item count
    get cartCount(): number {
        return this.shop.cartCountSignal();
    }


    // Wishlist item count
    get wishlistCount(): number {
        return this.shop.wishlistCountSignal();
    }


    // Logout
    logout(): void {

        this.shop.logoutUser();

        this.router.navigate(['/login']);
    }

}
