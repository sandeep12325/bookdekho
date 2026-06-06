import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output, inject, effect } from '@angular/core';
import { MaterialModules } from '../../shared/material/material.module';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonService } from '../../common/common.service';
import { BooksService } from '../../service/books.service';
import { userData } from '../../models/user.model';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, MaterialModules, RouterLinkActive, RouterLink],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent {
  @Output() navClick = new EventEmitter<void>();

  authService = inject(CommonService);
  booksService = inject(BooksService);
  router = inject(Router);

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

  onNavClick(): void {
    this.navClick.emit();
  }

  logOut(): void {
    this.authService.logout();
    this.onNavClick();
    this.router.navigate(['/']);
  }
}
