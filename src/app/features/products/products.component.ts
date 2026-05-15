import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';
import { Product, Category } from '../../core/models/product.model';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent {
  productService = inject(ProductService);
  cartService    = inject(CartService);

  categories: Category[]  = this.productService.getCategories();
  activeCategory          = signal('todos');
  sortBy                  = signal('default');
  addedProductId          = signal<number | null>(null);

  // Lista filtrada y ordenada — se recalcula sola
  products = computed(() => {
    let list = this.productService.getByCategory(this.activeCategory());

    switch (this.sortBy()) {
      case 'price-asc':  return [...list].sort((a, b) => a.price - b.price);
      case 'price-desc': return [...list].sort((a, b) => b.price - a.price);
      case 'rating':     return [...list].sort((a, b) => b.rating - a.rating);
      default:           return list;
    }
  });

  setCategory(id: string): void {
    this.activeCategory.set(id);
  }

  setSort(event: Event): void {
    this.sortBy.set((event.target as HTMLSelectElement).value);
  }

  addToCart(product: Product, event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    this.cartService.addItem(product);
    this.addedProductId.set(product.id);
    setTimeout(() => this.addedProductId.set(null), 1500);
  }

  getDiscount(price: number, original: number): number {
    return Math.round((1 - price / original) * 100);
  }
}