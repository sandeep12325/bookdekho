import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialModules } from '../../shared/material/material.module';
import { BooksService, Book } from '../../service/books.service';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [CommonModule, MaterialModules],
  templateUrl: './wishlist.component.html',
  styleUrl: './wishlist.component.scss'
})
export class WishlistComponent {
  booksService = inject(BooksService);

  removeFromWishlist(bookId: string): void {
    this.booksService.removeFromWishlist(bookId);
  }

  moveToCart(book: Book): void {
    this.booksService.addToCart(book);
    this.booksService.removeFromWishlist(book.id);
  }
}
