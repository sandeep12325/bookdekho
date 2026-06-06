import { Component, inject, effect } from '@angular/core';
import { MaterialModules } from '../../shared/material/material.module';
import { CommonService } from '../../common/common.service';
import { BooksService } from '../../service/books.service';
import { userData } from '../../models/user.model';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, MaterialModules, RouterLink],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})
export class ProfileComponent {
  authService = inject(CommonService);
  booksService = inject(BooksService);

  userDetails: userData | null = null;

  constructor() {
    effect(() => {
      this.userDetails = this.authService.user();
    });
  }

  get userInitial(): string {
    const name = this.userDetails?.first_name || this.userDetails?.username || '';
    return name ? name.trim().charAt(0).toUpperCase() : '?';
  }
}
