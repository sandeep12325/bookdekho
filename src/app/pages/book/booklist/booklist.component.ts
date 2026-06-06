import { CommonModule } from '@angular/common';
import { Component, inject, computed, signal } from '@angular/core';
import { MaterialModules } from '../../../shared/material/material.module';
import { BooksService, Book } from '../../../service/books.service';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Snackbar } from '../../../service/snackbar';

@Component({
  selector: 'app-booklist',
  standalone: true,
  imports: [CommonModule, MaterialModules, ReactiveFormsModule],
  templateUrl: './booklist.component.html',
  styleUrl: './booklist.component.scss'
})
export class BooklistComponent {
  booksService = inject(BooksService);
  fb = inject(FormBuilder);
  snackbar = inject(Snackbar);

  searchQuery = signal<string>('');
  selectedCategory = signal<string>('All');

  // Modal / Form state
  showForm = signal<boolean>(false);
  isEditMode = signal<boolean>(false);
  currentBookId = signal<string | null>(null);
  bookForm: FormGroup;

  categories = ['All', 'Self Growth', 'Finance', 'Fiction', 'Programming', 'Business'];

  filteredBooks = computed(() => {
    let list = this.booksService.books();

    // Filter by Category
    const cat = this.selectedCategory();
    if (cat !== 'All') {
      list = list.filter(b => b.category === cat);
    }

    // Filter by Search Query
    const query = this.searchQuery().toLowerCase().trim();
    if (query) {
      list = list.filter(b => b.title.toLowerCase().includes(query) || b.author.toLowerCase().includes(query));
    }

    return list;
  });

  constructor() {
    this.bookForm = this.fb.group({
      title: ['', Validators.required],
      author: ['', Validators.required],
      category: ['Self Growth', Validators.required],
      price: [199, [Validators.required, Validators.min(0)]],
      status: ['Available', Validators.required],
      cover: ['', Validators.required],
      description: ['', Validators.required]
    });
  }

  onSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchQuery.set(input.value);
  }

  selectCategory(category: string): void {
    this.selectedCategory.set(category);
  }

  openAddForm(): void {
    this.isEditMode.set(false);
    this.currentBookId.set(null);
    this.bookForm.reset({
      title: '',
      author: '',
      category: 'Self Growth',
      price: 199,
      status: 'Available',
      cover: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=300',
      description: ''
    });
    this.showForm.set(true);
  }

  openEditForm(book: Book): void {
    this.isEditMode.set(true);
    this.currentBookId.set(book.id);
    this.bookForm.setValue({
      title: book.title,
      author: book.author,
      category: book.category,
      price: book.price,
      status: book.status,
      cover: book.cover,
      description: book.description
    });
    this.showForm.set(true);
  }

  closeForm(): void {
    this.showForm.set(false);
  }

  onSubmitBook(): void {
    if (this.bookForm.invalid) {
      this.snackbar.openSnack('Please fill in all required fields.', 'error');
      return;
    }

    const val = this.bookForm.value;
    if (this.isEditMode()) {
      const id = this.currentBookId();
      if (id) {
        this.booksService.updateBook(id, val);
        this.snackbar.openSnack('Book updated successfully.', 'success');
      }
    } else {
      this.booksService.addBook(val);
      this.snackbar.openSnack('Book added successfully.', 'success');
    }
    this.showForm.set(false);
  }

  deleteBook(id: string): void {
    if (confirm('Are you sure you want to delete this book?')) {
      this.booksService.deleteBook(id);
      this.snackbar.openSnack('Book deleted successfully.', 'success');
    }
  }

  addToCart(book: Book): void {
    this.booksService.addToCart(book);
    this.snackbar.openSnack(`${book.title} added to cart!`, 'success');
  }

  toggleWishlist(book: Book): void {
    const added = this.booksService.toggleWishlist(book);
    this.snackbar.openSnack(
      added ? `${book.title} saved to Wishlist!` : `Removed ${book.title} from Wishlist.`,
      'success'
    );
  }

  isInWishlist(bookId: string): boolean {
    return this.booksService.isInWishlist(bookId);
  }
}
