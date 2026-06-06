import { Injectable, signal, computed } from '@angular/core';

export interface Book {
  id: string;
  cover: string;
  title: string;
  author: string;
  category: string;
  status: 'Available' | 'Unavailable';
  price: number;
  description: string;
}

export interface CartItem {
  book: Book;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class BooksService {
  private initialBooks: Book[] = [
    {
      id: '1',
      cover: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=300',
      title: 'Atomic Habits',
      author: 'James Clear',
      category: 'Self Growth',
      status: 'Available',
      price: 499,
      description: 'An easy & proven way to build good habits & break bad ones.'
    },
    {
      id: '2',
      cover: 'https://images.unsplash.com/photo-1592496431122-2349e0fbc666?auto=format&fit=crop&q=80&w=300',
      title: 'Rich Dad Poor Dad',
      author: 'Robert Kiyosaki',
      category: 'Finance',
      status: 'Available',
      price: 399,
      description: 'What the rich teach their kids about money that the poor and middle class do not!'
    },
    {
      id: '3',
      cover: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=300',
      title: 'The Alchemist',
      author: 'Paulo Coelho',
      category: 'Fiction',
      status: 'Unavailable',
      price: 299,
      description: 'A magical story about following your dreams and listening to your heart.'
    },
    {
      id: '4',
      cover: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=300',
      title: 'Clean Code',
      author: 'Robert C. Martin',
      category: 'Programming',
      status: 'Available',
      price: 799,
      description: 'A handbook of agile software craftsmanship.'
    },
    {
      id: '5',
      cover: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=300',
      title: 'Zero to One',
      author: 'Peter Thiel',
      category: 'Business',
      status: 'Available',
      price: 450,
      description: 'Notes on startups, or how to build the future.'
    },
    {
      id: '6',
      cover: 'https://images.unsplash.com/photo-1610116306796-6fea9f4fae38?auto=format&fit=crop&q=80&w=300',
      title: 'You Don\'t Know JS',
      author: 'Kyle Simpson',
      category: 'Programming',
      status: 'Available',
      price: 650,
      description: 'An in-depth guide to the core mechanisms of JavaScript.'
    }
  ];

  books = signal<Book[]>(this.getBooksFromStorage());
  wishlist = signal<Book[]>(this.getWishlistFromStorage());
  cart = signal<CartItem[]>(this.getCartFromStorage());

  cartCount = computed(() => this.cart().reduce((acc, item) => acc + item.quantity, 0));
  cartTotal = computed(() => this.cart().reduce((acc, item) => acc + (item.book.price * item.quantity), 0));
  wishlistCount = computed(() => this.wishlist().length);

  constructor() {}

  private getBooksFromStorage(): Book[] {
    if (typeof window === 'undefined') return this.initialBooks;
    const stored = localStorage.getItem('app_books');
    if (stored) {
      return JSON.parse(stored);
    }
    localStorage.setItem('app_books', JSON.stringify(this.initialBooks));
    return this.initialBooks;
  }

  private saveBooks(books: Book[]): void {
    localStorage.setItem('app_books', JSON.stringify(books));
    this.books.set(books);
  }

  addBook(book: Omit<Book, 'id'>): void {
    const newBook: Book = {
      ...book,
      id: Date.now().toString()
    };
    const updated = [...this.books(), newBook];
    this.saveBooks(updated);
  }

  updateBook(id: string, updatedFields: Partial<Book>): void {
    const updated = this.books().map(b => b.id === id ? { ...b, ...updatedFields } : b);
    this.saveBooks(updated);
  }

  deleteBook(id: string): void {
    const updated = this.books().filter(b => b.id !== id);
    this.saveBooks(updated);
    // Also remove from wishlist & cart
    this.removeFromWishlist(id);
    this.removeFromCart(id);
  }

  // Wishlist
  private getWishlistFromStorage(): Book[] {
    if (typeof window === 'undefined') return [];
    const stored = localStorage.getItem('app_wishlist');
    return stored ? JSON.parse(stored) : [];
  }

  toggleWishlist(book: Book): boolean {
    const index = this.wishlist().findIndex(b => b.id === book.id);
    let updated: Book[];
    let added = false;
    if (index >= 0) {
      updated = this.wishlist().filter(b => b.id !== book.id);
    } else {
      updated = [...this.wishlist(), book];
      added = true;
    }
    localStorage.setItem('app_wishlist', JSON.stringify(updated));
    this.wishlist.set(updated);
    return added;
  }

  isInWishlist(bookId: string): boolean {
    return this.wishlist().some(b => b.id === bookId);
  }

  removeFromWishlist(bookId: string): void {
    const updated = this.wishlist().filter(b => b.id !== bookId);
    localStorage.setItem('app_wishlist', JSON.stringify(updated));
    this.wishlist.set(updated);
  }

  // Cart
  private getCartFromStorage(): CartItem[] {
    if (typeof window === 'undefined') return [];
    const stored = localStorage.getItem('app_cart');
    return stored ? JSON.parse(stored) : [];
  }

  private saveCart(cart: CartItem[]): void {
    localStorage.setItem('app_cart', JSON.stringify(cart));
    this.cart.set(cart);
  }

  addToCart(book: Book, quantity: number = 1): void {
    const current = this.cart();
    const index = current.findIndex(item => item.book.id === book.id);
    let updated: CartItem[];
    if (index >= 0) {
      updated = current.map((item, idx) => 
        idx === index ? { ...item, quantity: item.quantity + quantity } : item
      );
    } else {
      updated = [...current, { book, quantity }];
    }
    this.saveCart(updated);
  }

  updateCartQuantity(bookId: string, quantity: number): void {
    if (quantity <= 0) {
      this.removeFromCart(bookId);
      return;
    }
    const updated = this.cart().map(item => 
      item.book.id === bookId ? { ...item, quantity } : item
    );
    this.saveCart(updated);
  }

  removeFromCart(bookId: string): void {
    const updated = this.cart().filter(item => item.book.id !== bookId);
    this.saveCart(updated);
  }

  clearCart(): void {
    this.saveCart([]);
  }
}
