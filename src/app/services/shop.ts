import { Injectable, signal } from '@angular/core';

export interface Product {
    id: string;
    name: string;
    category: string;
    price: number;
    old: number;
    img: string;
    fallback: string;
    tag: string;
    desc: string;
    features: string[];
}

export interface CartItem {
    id: string;
    qty: number;
}

@Injectable({
    providedIn: 'root'
})
export class ShopService {

    // Local Storage keys
    readonly KEYS = {
        cart: 'eshop_cart_demo',
        wish: 'eshop_wishlist_demo',
        users: 'eshop_users_demo',
        user: 'eshop_current_demo',
        orders: 'eshop_orders_demo',
        last: 'eshop_last_demo'
    };

    // Reactive cart and wishlist counts
    cartCountSignal = signal(0);
    wishlistCountSignal = signal(0);

    constructor() {
        this.refreshCounts();
    }

    // Update header cart and wishlist counts
    refreshCounts(): void {
        this.cartCountSignal.set(this.getCartCount());
        this.wishlistCountSignal.set(this.getWishlistCount());
    }



    clearCartAndWishlistOnStart(): void {
        localStorage.removeItem('eshop_cart_demo');
        localStorage.removeItem('eshop_wishlist_demo');

        this.refreshCounts();
    }

    // Product data
    products: Product[] = [
        {
            id: 'phone-pro',
            name: 'Smartphone Pro',
            category: 'Phones',
            price: 45999,
            old: 52999,
            img: 'images/p6.png',
            fallback: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=800&q=80',
            tag: 'Bestseller',
            desc: 'A stylish smartphone with a vivid display and smooth everyday performance.',
            features: [
                'High-resolution display',
                'Advanced camera',
                'Long-lasting battery',
                'Fast performance'
            ]
        },
        {
            id: 'earbuds',
            name: 'Wireless Earbuds',
            category: 'Audio',
            price: 2499,
            old: 3499,
            img: 'images/a1.png',
            fallback: 'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=800&q=80',
            tag: 'Popular',
            desc: 'Wireless audio for music, calls and daily listening.',
            features: [
                'Compact and lightweight design',
                'Wireless listening experience',
                'Built-in microphone for calls',
                'Portable charging case',
                'Convenient touch or button controls'
            ]
        },
        {
            id: 'laptop',
            name: 'Everyday Laptop',
            category: 'Laptops',
            price: 54999,
            old: 62999,
            img: 'images/laptop2.png',
            fallback: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80',
            tag: 'New',
            desc: 'A versatile laptop for work, study and entertainment.',
            features: [
                'Portable laptop design',
                'Suitable for work and study',
                'Multitasking capability',
                'Built-in keyboard and touchpad',
                'Supports everyday computing tasks'
            ]
        },
        {
            id: 'tablet',
            name: '10-inch Tablet',
            category: 'Phones',
            price: 21999,
            old: 26999,
            img: 'images/t1.png',
            fallback: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=800&q=80',
            tag: '',
            desc: 'A portable screen for reading, streaming and note-taking.',
            features: [
                'Large touchscreen display',
                'Portable and lightweight design',
                'Suitable for browsing and streaming',
                'Supports productivity applications',
                'Convenient for reading and entertainment'
            ]
        },
        {
            id: 'watch',
            name: 'Smart Watch',
            category: 'Accessories',
            price: 3999,
            old: 5999,
            img: 'images/w1.png',
            fallback: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
            tag: 'Deal',
            desc: 'Keep track of your daily activity and notifications.',
            features: [
                'Stylish and lightweight design',
                'Time and date display',
                'Activity tracking',
                'Smart notifications',
                'Convenient wrist-worn design'
            ]
        },
        {
            id: 'monitor',
            name: 'Full HD Monitor',
            category: 'Accessories',
            price: 11999,
            old: 14999,
            img: 'images/pcm1.png',
            fallback: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80',
            tag: '',
            desc: 'A clear, spacious display for your desk setup.',
            features: [
                'Large display for work and entertainment',
                'Clear and sharp picture quality',
                'Wide viewing area',
                'Multiple connectivity options',
                'Suitable for office and home use'
            ]
        },
        {
            id: 'headphones',
            name: 'Over-ear Headphones',
            category: 'Audio',
            price: 2999,
            old: 3999,
            img: 'images/h1.png',
            fallback: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
            tag: '',
            desc: 'Comfortable headphones for your favourite music.',
            features: [
                'Comfortable over-ear design',
                'Clear and immersive sound',
                'Built-in microphone',
                'Easy audio controls',
                'Suitable for music and calls'
            ]
        },
        {
            id: 'home-appliance',
            name: 'Home Appliance',
            category: 'Home',
            price: 8999,
            old: 10999,
            img: 'images/pr3.png',
            fallback: 'https://images.unsplash.com/photo-1585659722983-3a675dabf23d?auto=format&fit=crop&w=800&q=80',
            tag: '',
            desc: 'A useful home essential for your everyday routine.',
            features: [
                'Designed for everyday home use',
                'Easy-to-use controls',
                'Compact and practical design',
                'Convenient operation',
                'Durable construction'
            ]
        },
        {
            id: 'fridge',
            name: 'Family Refrigerator',
            category: 'Home',
            price: 25999,
            old: 30999,
            img: 'images/pr4.png',
            fallback: 'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=800&q=80',
            tag: '',
            desc: 'A spacious refrigerator for keeping food fresh.',
            features: [
                'Spacious storage compartments',
                'Adjustable temperature control',
                'Energy-efficient cooling',
                'Separate freezer section',
                'Removable shelves for easy cleaning'
            ]
        },
        {
            id: 'phone-classic',
            name: 'Classic Smartphone',
            category: 'Phones',
            price: 19999,
            old: 24999,
            img: 'images/phone1.png',
            fallback: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80',
            tag: '',
            desc: 'A dependable smartphone for daily apps and communication.',
            features: [
                'Compact and lightweight design',
                'Easy-to-use keypad',
                'Clear voice calling',
                'Long-lasting battery',
                'Simple and user-friendly interface'
            ]
        }
    ];

    // Get all products
    getProducts(): Product[] {
        return this.products;
    }

    // Get one product by ID
    getProductById(id: string): Product | undefined {
        return this.products.find(product => product.id === id);
    }

    // Read data from localStorage
    get<T>(key: string, defaultValue: T): T {
        try {
            const value = localStorage.getItem(key);

            return value ? JSON.parse(value) as T : defaultValue;
        } catch {
            return defaultValue;
        }
    }

    // Save data to localStorage
    set(key: string, value: unknown): void {
        localStorage.setItem(key, JSON.stringify(value));
    }

    // Get cart
    getCart(): CartItem[] {
        return this.get<CartItem[]>(this.KEYS.cart, []);
    }

    // Get wishlist
    getWishlist(): string[] {
        return this.get<string[]>(this.KEYS.wish, []);
    }

    // Format price in Indian currency
    rupee(amount: number): string {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(amount);
    }

    // Add product to cart
    addToCart(id: string, quantity: number = 1): void {
        const list = this.getCart();
        const item = list.find(product => product.id === id);

        const qty = Math.max(1, Math.min(10, quantity));

        if (item) {
            item.qty = Math.min(10, item.qty + qty);
        } else {
            list.push({ id, qty });
        }

        this.set(this.KEYS.cart, list);

        // Update header count immediately
        this.refreshCounts();
    }

    // Toggle wishlist
    toggleWishlist(id: string): boolean {
        const list = this.getWishlist();
        const index = list.indexOf(id);

        let saved: boolean;

        if (index >= 0) {
            list.splice(index, 1);
            saved = false;
        } else {
            list.push(id);
            saved = true;
        }

        this.set(this.KEYS.wish, list);

        // Update header count immediately
        this.refreshCounts();

        return saved;
    }

    // Check whether product is in wishlist
    isWishlisted(id: string): boolean {
        return this.getWishlist().includes(id);
    }

    // Cart item count
    getCartCount(): number {
        return this.getCart().reduce(
            (total, item) => total + item.qty,
            0
        );
    }

    // Wishlist item count
    getWishlistCount(): number {
        return this.getWishlist().length;
    }


    setCartQuantity(id: string, quantity: number): void {
        const qty = Math.max(1, Math.min(10, Number(quantity) || 1));

        const cart = this.getCart();

        const existingItem = cart.find(item => item.id === id);

        if (existingItem) {
            existingItem.qty = qty;
        } else {
            cart.push({
                id: id,
                qty: qty
            });
        }

        localStorage.setItem(
            'eshop_cart_demo',
            JSON.stringify(cart)
        );

        this.refreshCounts();
    }

    // Update cart quantity
    updateCartQuantity(id: string, quantity: number): void {
        const cart = this.getCart();
        const item = cart.find(item => item.id === id);

        if (!item) return;

        if (quantity <= 0) {
            this.removeFromCart(id);
            return;
        }

        item.qty = Math.min(quantity, 10);

        this.set(this.KEYS.cart, cart);

        // Update header count immediately
        this.refreshCounts();
    }

    // Remove product from cart
    removeFromCart(id: string): void {
        const cart = this.getCart().filter(item => item.id !== id);

        this.set(this.KEYS.cart, cart);

        // Update header count immediately
        this.refreshCounts();
    }

    // Clear cart
    clearCart(): void {
        this.set(this.KEYS.cart, []);

        // Update header count immediately
        this.refreshCounts();
    }

    // Register user
    registerUser(name: string, email: string, password: string): boolean {
        const users = this.get<
            { name: string; email: string; password: string }[]
        >(this.KEYS.users, []);

        const alreadyExists = users.some(
            user => user.email.toLowerCase() === email.toLowerCase()
        );

        if (alreadyExists) {
            return false;
        }

        users.push({
            name,
            email,
            password
        });

        this.set(this.KEYS.users, users);

        return true;
    }

    // Login user
    loginUser(email: string, password: string): boolean {
        const users = this.get<
            { name: string; email: string; password: string }[]
        >(this.KEYS.users, []);

        const user = users.find(
            item =>
                item.email.toLowerCase() === email.toLowerCase() &&
                item.password === password
        );

        if (!user) {
            return false;
        }

        this.set(this.KEYS.user, {
            name: user.name,
            email: user.email
        });

        return true;
    }

    // Get current user
    getCurrentUser(): { name: string; email: string } | null {
        return this.get<{ name: string; email: string } | null>(
            this.KEYS.user,
            null
        );
    }

    // Logout user
    logoutUser(): void {
        localStorage.removeItem('eshop_current_demo');
    }

    // Place order
    placeOrder(customer: {
        name: string;
        email: string;
        phone: string;
        address: string;
        city: string;
        state: string;
        pincode: string;
        payment: string;
    }): string {

        const cart = this.getCart();

        const total = cart.reduce((sum, item) => {
            const product = this.getProductById(item.id);

            return sum + (product ? product.price * item.qty : 0);
        }, 0);

        const orderId = 'ES' + Date.now();

        const order = {
            orderId,
            customer,
            items: cart,
            total,
            date: new Date().toLocaleString(),
            status: 'Order Placed'
        };

        const orders = this.getOrders();

        orders.push(order);

        this.set(this.KEYS.orders, orders);
        this.set(this.KEYS.last, order);

        // Clear cart after order and update header count
        this.clearCart();

        return orderId;
    }

    // Get all orders
    getOrders(): any[] {
        return this.get<any[]>(this.KEYS.orders, []);
    }

    // Get order by ID
    getOrderById(orderId: string): any | null {
        const orders = this.getOrders();

        return orders.find(order => order.orderId === orderId) || null;
    }

    // Get latest order
    getLastOrder(): any | null {
        return this.get<any | null>(this.KEYS.last, null);
    }
}