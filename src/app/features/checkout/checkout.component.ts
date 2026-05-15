import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators, AbstractControl } from '@angular/forms';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.css'
})
export class CheckoutComponent {
  cartService = inject(CartService);
  router      = inject(Router);
  fb          = inject(FormBuilder);

  step        = signal(1); // 1=envío, 2=pago, 3=confirmación
  loading     = signal(false);

  // Formulario de envío
  shippingForm = this.fb.group({
    fullName:   ['', [Validators.required, Validators.minLength(3)]],
    email:      ['', [Validators.required, Validators.email]],
    phone:      ['', [Validators.required, Validators.pattern(/^[0-9]{9}$/)]],
    address:    ['', [Validators.required, Validators.minLength(5)]],
    city:       ['', Validators.required],
    postalCode: ['', [Validators.required, Validators.pattern(/^[0-9]{5}$/)]],
    country:    ['España', Validators.required],
  });

  // Formulario de pago
  paymentForm = this.fb.group({
    cardName:   ['', Validators.required],
    cardNumber: ['', [Validators.required, Validators.pattern(/^[0-9]{16}$/)]],
    expiry:     ['', [Validators.required, Validators.pattern(/^(0[1-9]|1[0-2])\/[0-9]{2}$/)]],
    cvv:        ['', [Validators.required, Validators.pattern(/^[0-9]{3,4}$/)]],
  });

  // Helper para saber si un campo es inválido y fue tocado
  isInvalid(form: any, field: string): boolean {
    const control: AbstractControl = form.get(field);
    return control.invalid && (control.dirty || control.touched);
  }

  nextStep(): void {
    if (this.step() === 1) {
      this.shippingForm.markAllAsTouched();
      if (this.shippingForm.invalid) return;
      this.step.set(2);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  prevStep(): void {
    this.step.update(s => s - 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  placeOrder(): void {
    this.paymentForm.markAllAsTouched();
    if (this.paymentForm.invalid) return;

    this.loading.set(true);

    // Simulamos llamada al servidor
    setTimeout(() => {
      this.loading.set(false);
      this.step.set(3);
      this.cartService.clearCart();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 2000);
  }

  goHome(): void {
    this.router.navigate(['/']);
  }
}