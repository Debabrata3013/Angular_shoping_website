
import { Component } from '@angular/core';
import { RouterLink , ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ShopService } from '../../services/shop';
import { NotificationService } from '../../services/notification';


@Component({
  selector: 'app-products',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products {

  products: ReturnType<ShopService['getProducts']>;

  searchTerm = '';
  selectedCategory = 'All';
  sortOrder = '';

  
  
constructor(
  public shop: ShopService,
  private notification: NotificationService,
  private route: ActivatedRoute
) {
  // Load products first
  this.products = this.shop.getProducts();

  // Listen whenever URL search/category/sort changes
  this.route.queryParamMap.subscribe(params => {
    this.searchTerm = params.get('search') || '';
    this.selectedCategory = params.get('category') || 'All';
    this.sortOrder = params.get('sort') || '';

 console.log('URL category:', params.get('category'));
    console.log('Selected category:', this.selectedCategory);
    console.log('Product count:', this.filteredProducts.length);
  });
}


  // Get all product categories
  get categories(): string[] {
    return [
      'All',
      ...new Set(this.products.map(product => product.category))
    ];
  }

  // Search, filter and sort products
  get filteredProducts() {
    let result = [...this.products];

    // Search by product name
    if (this.searchTerm.trim()) {
      const search = this.searchTerm.toLowerCase().trim();

      result = result.filter(product =>
        product.name.toLowerCase().includes(search)
      );
    }

    // Filter by category
    if (this.selectedCategory !== 'All') {
    result = result.filter(
        product => product.category === this.selectedCategory
    );
}

    // Sort by price
    if (this.sortOrder === 'low-high') {
      result.sort((a, b) => a.price - b.price);
    }

    if (this.sortOrder === 'high-low') {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }

  // Reset search and filters
  clearFilters(): void {
    this.searchTerm = '';
    this.selectedCategory = 'All';
    this.sortOrder = '';
  }

  addToCart(id: string): void {
    this.shop.addToCart(id);
    this.notification.show('Added to your bag');
  }

  toggleWishlist(id: string): void {
    const saved = this.shop.toggleWishlist(id);

    this.notification.show(
      saved ? 'Added to wishlist' : 'Removed from wishlist'
    );
  }
}
