import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialModules } from '../../shared/material/material.module';
import { BooksService, Book } from '../../service/books.service';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule, MaterialModules],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.scss'
})
export class CategoriesComponent {
  booksService = inject(BooksService);

  categoriesData = [
    { name: 'Self Growth', icon: 'trending_up', color: '#6366f1', description: 'Personal development & habits' },
    { name: 'Finance', icon: 'payments', color: '#10b981', description: 'Wealth, investment & savings' },
    { name: 'Fiction', icon: 'auto_stories', color: '#f59e0b', description: 'Novels, drama & stories' },
    { name: 'Programming', icon: 'code', color: '#06b6d4', description: 'Tech, software & coding' },
    { name: 'Business', icon: 'business_center', color: '#ec4899', description: 'Startups, leadership & career' }
  ];

  selectedCategory = signal<string | null>(null);

  categoryCounts = computed(() => {
    const counts: { [key: string]: number } = {};
    this.booksService.books().forEach(b => {
      counts[b.category] = (counts[b.category] || 0) + 1;
    });
    return counts;
  });

  filteredBooks = computed(() => {
    const cat = this.selectedCategory();
    if (!cat) return [];
    return this.booksService.books().filter(b => b.category === cat);
  });

  selectCategory(category: string): void {
    if (this.selectedCategory() === category) {
      this.selectedCategory.set(null); // Toggle off
    } else {
      this.selectedCategory.set(category);
    }
  }

  addToCart(book: Book): void {
    this.booksService.addToCart(book);
  }
}
