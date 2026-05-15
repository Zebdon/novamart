import { Injectable } from '@angular/core';
import { Product, Category } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private products: Product[] = [
    {
      id: 1,
      name: 'MacBook Pro 14"',
      description: 'El portátil más potente para profesionales. Chip M3 Pro, pantalla Liquid Retina XDR, batería de 18 horas y diseño ultradelgado.',
      price: 1999.99,
      originalPrice: 2399.99,
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600',
      images: [
        'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600',
        'https://images.unsplash.com/photo-1611186871525-9f7c9c55b3b9?w=600',
      ],
      category: 'electronica',
      rating: 4.9,
      reviews: 2341,
      stock: 15,
      badge: 'Oferta',
      featured: true
    },
    {
      id: 2,
      name: 'Sony WH-1000XM5',
      description: 'Auriculares inalámbricos con cancelación de ruido líder en la industria. 30 horas de batería y sonido Hi-Res Audio.',
      price: 299.99,
      originalPrice: 399.99,
      image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=600',
      images: [
        'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=600',
      ],
      category: 'electronica',
      rating: 4.8,
      reviews: 5672,
      stock: 30,
      badge: 'Top ventas',
      featured: true
    },
    {
      id: 3,
      name: 'Nike Air Max 270',
      description: 'Zapatillas con la unidad Air más grande hasta la fecha. Comodidad extrema para todo el día con estilo urbano.',
      price: 149.99,
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600',
      images: [
        'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600',
      ],
      category: 'moda',
      rating: 4.6,
      reviews: 3210,
      stock: 50,
      badge: 'Nuevo',
      featured: true
    },
    {
      id: 4,
      name: 'Samsung 4K OLED 55"',
      description: 'Televisor OLED con resolución 4K, HDR Dolby Vision, sistema de sonido Atmos y Smart TV con todas las apps.',
      price: 899.99,
      originalPrice: 1199.99,
      image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829e1?w=600',
      images: [
        'https://images.unsplash.com/photo-1593359677879-a4bb92f829e1?w=600',
      ],
      category: 'electronica',
      rating: 4.7,
      reviews: 1890,
      stock: 8,
      badge: 'Oferta',
      featured: false
    },
    {
      id: 5,
      name: 'Silla Ergonómica Pro',
      description: 'Silla de oficina con soporte lumbar ajustable, reposabrazos 4D, respaldo de malla transpirable y base de aluminio.',
      price: 449.99,
      image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=600',
      images: [
        'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=600',
      ],
      category: 'hogar',
      rating: 4.5,
      reviews: 876,
      stock: 20,
      featured: false
    },
    {
      id: 6,
      name: 'iPad Pro 12.9"',
      description: 'La tablet más avanzada del mundo. Chip M2, pantalla Liquid Retina XDR, compatible con Apple Pencil y Magic Keyboard.',
      price: 1099.99,
      originalPrice: 1299.99,
      image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600',
      images: [
        'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600',
      ],
      category: 'electronica',
      rating: 4.8,
      reviews: 4231,
      stock: 12,
      badge: 'Nuevo',
      featured: true
    },
    {
      id: 7,
      name: 'Cafetera Nespresso Vertuo',
      description: 'Prepara café de barista en casa. Compatible con cápsulas Vertuo, sistema de centrifugación y 5 tamaños de taza.',
      price: 179.99,
      image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600',
      images: [
        'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600',
      ],
      category: 'hogar',
      rating: 4.4,
      reviews: 2100,
      stock: 35,
      featured: false
    },
    {
      id: 8,
      name: 'Mochila Samsonite Pro',
      description: 'Mochila de viaje profesional con compartimento para portátil 15.6", puerto USB, material impermeable y 30L de capacidad.',
      price: 89.99,
      originalPrice: 119.99,
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600',
      images: [
        'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600',
      ],
      category: 'moda',
      rating: 4.3,
      reviews: 1560,
      stock: 45,
      badge: 'Oferta',
      featured: false
    }
  ];

  private categories: Category[] = [
    { id: 'todos',      name: 'Todos',      icon: 'apps' },
    { id: 'electronica', name: 'Electrónica', icon: 'devices' },
    { id: 'moda',       name: 'Moda',       icon: 'checkroom' },
    { id: 'hogar',      name: 'Hogar',      icon: 'home' },
  ];

  // ── Métodos públicos ──────────────────────────────────────

  getAll(): Product[] {
    return this.products;
  }

  getById(id: number): Product | undefined {
    return this.products.find(p => p.id === id);
  }

  getFeatured(): Product[] {
    return this.products.filter(p => p.featured);
  }

  getByCategory(category: string): Product[] {
    if (category === 'todos') return this.products;
    return this.products.filter(p => p.category === category);
  }

  getCategories(): Category[] {
    return this.categories;
  }

  search(term: string): Product[] {
    const q = term.toLowerCase();
    return this.products.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
    );
  }
}