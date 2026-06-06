import { Component, effect, EventEmitter, Input, Output, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { MaterialModules } from '../../shared/material/material.module';
import { userData } from '../../models/user.model';
import { CommonService } from '../../common/common.service';
import { BooksService } from '../../service/books.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, MaterialModules, CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  @Input() showMenuToggle = true;
  @Output() menuClick = new EventEmitter<void>();
  userDetails: userData | null = null;

  booksService = inject(BooksService);

  constructor(
    private route: Router,
    private authService: CommonService
  ) {
    effect(() => {
      this.userDetails = this.authService.user();
    });
  }

  get userInitial(): string {
    const name = this.userDetails?.first_name || this.userDetails?.username || '';
    return name ? name.trim().charAt(0).toUpperCase() : '?';
  }

  toggleSidebar(): void {
    this.menuClick.emit();
  }

  logOut(): void {
    this.authService.logout();
    this.route.navigate(['/']);
  }
}
