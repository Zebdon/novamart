import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CartService } from '../../core/services/cart.service';
import { ProductService } from '../../core/services/product.service';
import { Product } from '../../core/models/product.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {

  cartService = inject(CartService);
  productService = inject(ProductService);
  router = inject(Router);

  searchOpen  = signal(false);
  menuOpen    = signal(false);
  searchTerm  = signal('');
  searchResults = signal<Product[]>([]);

  toggleSearch(): void {
    this.searchOpen.update(v => !v);
    if (!this.searchOpen()) {
      this.searchTerm.set('');
      this.searchResults.set([]);
    }
  }

  toggleMenu(): void {
    this.menuOpen.update(v => !v);
  }

  onSearch(event: Event): void {
    const term = (event.target as HTMLInputElement).value;
    this.searchTerm.set(term);
    if (term.length > 1) {
      this.searchResults.set(this.productService.search(term));
    } else {
      this.searchResults.set([]);
    }
  }

  goToProduct(id: number): void {
    this.searchOpen.set(false);
    this.searchTerm.set('');
    this.searchResults.set([]);
    this.router.navigate(['/products', id]);
  }

  goToCart(): void {
    this.router.navigate(['/cart']);
  }
}