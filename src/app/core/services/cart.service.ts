import { Injectable, signal, computed } from '@angular/core';
import { CartItem, Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  // Signal = variable reactiva (se actualiza la UI automáticamente)
  private items = signal<CartItem[]>([]);

  // Computed = se recalcula solo cuando "items" cambia
  cartItems   = computed(() => this.items());
  totalItems  = computed(() => 
    this.items().reduce((sum, i) => sum + i.quantity, 0)
  );
  subtotal    = computed(() =>
    this.items().reduce((sum, i) => sum + (i.product.price * i.quantity), 0)
  );
  shippingCost = computed(() =>
    this.subtotal() > 50 ? 0 : 4.99
  );
  total = computed(() =>
    this.subtotal() + this.shippingCost()
  );

  // ── Métodos ───────────────────────────────────────────────

  addItem(product: Product, quantity = 1): void {
    const current = this.items();
    const existing = current.find(i => i.product.id === product.id);

    if (existing) {
      // Si ya existe, aumenta la cantidad
      this.items.set(
        current.map(i =>
          i.product.id === product.id
            ? { ...i, quantity: i.quantity + quantity }
            : i
        )
      );
    } else {
      // Si no existe, lo agrega
      this.items.set([...current, { product, quantity }]);
    }
  }

  removeItem(productId: number): void {
    this.items.set(
      this.items().filter(i => i.product.id !== productId)
    );
  }

  updateQuantity(productId: number, quantity: number): void {
    if (quantity <= 0) {
      this.removeItem(productId);
      return;
    }
    this.items.set(
      this.items().map(i =>
        i.product.id === productId ? { ...i, quantity } : i
      )
    );
  }

  clearCart(): void {
    this.items.set([]);
  }

  isInCart(productId: number): boolean {
    return this.items().some(i => i.product.id === productId);
  }
}