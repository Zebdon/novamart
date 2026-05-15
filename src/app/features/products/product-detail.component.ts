import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';
import { Product } from '../../core/models/product.model';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.css'
})
export class ProductDetailComponent {
  productService = inject(ProductService);
  cartService    = inject(CartService);
  route          = inject(ActivatedRoute);
  router         = inject(Router);

  product        = signal<Product | undefined>(undefined);
  quantity       = signal(1);
  added          = signal(false);
  activeImage    = signal(0);

  // Productos relacionados (misma categoría)
  related = computed(() => {
    const p = this.product();
    if (!p) return [];
    return this.productService
      .getByCategory(p.category)
      .filter(r => r.id !== p.id)
      .slice(0, 4);
  });

  constructor() {
    // Leemos el ID de la URL y buscamos el producto
    this.route.params.subscribe(params => {
      const id = Number(params['id']);
      const found = this.productService.getById(id);
      if (found) {
        this.product.set(found);
        this.activeImage.set(0);
        this.quantity.set(1);
        this.added.set(false);
      } else {
        this.router.navigate(['/products']);
      }
    });
  }

  changeImage(index: number): void {
    this.activeImage.set(index);
  }

  increaseQty(): void {
    const p = this.product();
    if (p && this.quantity() < p.stock) {
      this.quantity.update(q => q + 1);
    }
  }

  decreaseQty(): void {
    if (this.quantity() > 1) {
      this.quantity.update(q => q - 1);
    }
  }

  addToCart(): void {
    const p = this.product();
    if (!p) return;
    this.cartService.addItem(p, this.quantity());
    this.added.set(true);
    setTimeout(() => this.added.set(false), 2000);
  }

  buyNow(): void {
    const p = this.product();
    if (!p) return;
    this.cartService.addItem(p, this.quantity());
    this.router.navigate(['/checkout']);
  }

  getDiscount(price: number, original: number): number {
    return Math.round((1 - price / original) * 100);
  }

  getStars(rating: number): string[] {
    return Array(5).fill('').map((_, i) =>
      i < Math.floor(rating) ? 'star' :
      i < rating ? 'star_half' : 'star_border'
    );
  }
}