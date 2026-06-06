import { Component, inject, computed } from '@angular/core';
import { MaterialModules } from '../../shared/material/material.module';
import { CommonModule } from '@angular/common';
import { BooksService, Book } from '../../service/books.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, MaterialModules, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  booksService = inject(BooksService);

  // Take first 4 books for trending
  trendingBooks = computed(() => this.booksService.books().slice(0, 4));

  addToCart(book: Book): void {
    this.booksService.addToCart(book);
  }

  toggleWishlist(book: Book): void {
    this.booksService.toggleWishlist(book);
  }

  isInWishlist(bookId: string): boolean {
    return this.booksService.isInWishlist(bookId);
  }
}
