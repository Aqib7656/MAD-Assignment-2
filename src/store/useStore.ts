import { create } from 'zustand';
import { API_URL } from '../config/api';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface StoreState {
  user: { id: string; name: string; email: string; isGuest: boolean } | null;
  setUser: (user: StoreState['user']) => void;
  categories: any[];
  products: any[];
  fetchMenu: () => Promise<void>;
  cart: CartItem[];
  addToCart: (product: any) => void;
  removeFromCart: (id: string, all?: boolean) => void;
  clearCart: () => void;
  favorites: string[];
  toggleFavorite: (id: string) => void;
}

export const useStore = create<StoreState>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
  
  categories: [],
  products: [],
  fetchMenu: async () => {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 30000); // Increased to 30 seconds

      console.log('Fetching menu from:', `${API_URL}/api/menu`);
      const res = await fetch(`${API_URL}/api/menu`, { signal: controller.signal });
      clearTimeout(timeoutId);
      const data = await res.json();
      
      if (!data.products) {
        console.error('Menu data missing products array. Received:', data);
        return;
      }
      
      // The backend returns image_name and category_id. Let's map it so the frontend doesn't break
      const mappedProducts = data.products.map((p: any) => {
        let imageSrc;
        switch(p.image_name) {
          case 'burger.jpg': imageSrc = require('../../assets/images/products/burger.jpg'); break;
          case 'bacon_burger.jpg': imageSrc = require('../../assets/images/products/bacon_burger.jpg'); break;
          case 'chicken_sandwich.jpg': imageSrc = require('../../assets/images/products/chicken_sandwich.jpg'); break;
          case 'pizza.jpg': imageSrc = require('../../assets/images/products/pizza.jpg'); break;
          case 'pepperoni.jpg': imageSrc = require('../../assets/images/products/pepperoni.jpg'); break;
          case 'salad.jpg': imageSrc = require('../../assets/images/products/salad.jpg'); break;
          case 'caesar.jpg': imageSrc = require('../../assets/images/products/caesar.jpg'); break;
          case 'sushi.jpg': imageSrc = require('../../assets/images/products/sushi.jpg'); break;
          case 'salmon_sushi.jpg': imageSrc = require('../../assets/images/products/salmon_sushi.jpg'); break;
          default: imageSrc = require('../../assets/images/products/burger.jpg');
        }
        
        return {
          id: p.id,
          categoryId: p.category_id,
          name: p.name,
          description: p.description,
          price: Number(p.price),
          calories: p.calories,
          image: imageSrc
        };
      });

      set({ categories: data.categories, products: mappedProducts });
    } catch (err) {
      console.error('Failed to fetch menu:', err);
    }
  },

  cart: [],
  addToCart: (product) => set((state) => {
    const existing = state.cart.find(item => item.id === product.id);
    if (existing) {
      return { cart: state.cart.map(i => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i) };
    }
    return { cart: [...state.cart, { id: product.id, name: product.name, price: product.price, quantity: 1 }] };
  }),
  removeFromCart: (id, all = false) => set((state) => {
    const existing = state.cart.find(item => item.id === id);
    if (!existing) return state;
    if (all || existing.quantity === 1) {
      return { cart: state.cart.filter(item => item.id !== id) };
    }
    return { cart: state.cart.map(i => i.id === id ? { ...i, quantity: i.quantity - 1 } : i) };
  }),
  clearCart: () => set({ cart: [] }),
  
  favorites: [],
  toggleFavorite: (id) => set((state) => ({
    favorites: state.favorites.includes(id) 
      ? state.favorites.filter(fId => fId !== id)
      : [...state.favorites, id]
  })),
}));
