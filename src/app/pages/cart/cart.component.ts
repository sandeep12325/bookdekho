import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialModules } from '../../shared/material/material.module';
import { BooksService } from '../../service/books.service';
import { Snackbar } from '../../service/snackbar';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, MaterialModules, RouterLink],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent {
  booksService = inject(BooksService);
  snackbar = inject(Snackbar);

  updateQuantity(bookId: string, quantity: number): void {
    this.booksService.updateCartQuantity(bookId, quantity);
  }

  removeItem(bookId: string): void {
    this.booksService.removeFromCart(bookId);
    this.snackbar.openSnack('Item removed from cart', 'success');
  }

  checkout(): void {
    this.booksService.clearCart();
    this.snackbar.openSnack('Checkout successful! Thank you for your order.', 'success');
  }
}
