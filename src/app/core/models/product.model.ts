export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;   // precio antes del descuento
  image: string;
  images: string[];         // galería de imágenes
  category: string;
  rating: number;           // del 1 al 5
  reviews: number;          // cantidad de reseñas
  stock: number;
  badge?: string;           // "Nuevo", "Oferta", "Top ventas"
  featured?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}