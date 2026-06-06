import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialModules } from '../../shared/material/material.module';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonService } from '../../common/common.service';
import { Snackbar } from '../../service/snackbar';
import { Router, RouterLink } from '@angular/router';
import { userData } from '../../models/user.model';

@Component({
  selector: 'app-edit-profile',
  standalone: true,
  imports: [CommonModule, MaterialModules, ReactiveFormsModule, RouterLink],
  templateUrl: './edit-profile.component.html',
  styleUrl: './edit-profile.component.scss'
})
export class EditProfileComponent implements OnInit {
  fb = inject(FormBuilder);
  authService = inject(CommonService);
  snackbar = inject(Snackbar);
  router = inject(Router);

  profileForm!: FormGroup;
  currentUser: userData | null = null;

  ngOnInit(): void {
    this.currentUser = this.authService.user();
    
    // If not logged in, redirect to login
    if (!this.currentUser) {
      this.snackbar.openSnack('Please login to access profile settings.', 'error');
      this.router.navigate(['/login']);
      return;
    }

    this.profileForm = this.fb.group({
      first_name: [this.currentUser.first_name || '', Validators.required],
      username: [this.currentUser.username || '', Validators.required],
      email: [this.currentUser.email || '', [Validators.required, Validators.email]],
      phone: [this.currentUser.phone || '', Validators.required],
      address: [this.currentUser.address || '', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.profileForm.invalid) {
      this.snackbar.openSnack('Please correct all validation errors.', 'error');
      return;
    }

    const updatedData: userData = {
      ...this.currentUser,
      ...this.profileForm.value
    };

    // Save details in local users database as well so it persists across logouts
    this.updateUserInLocalDb(updatedData);

    this.authService.setUser(updatedData);
    this.snackbar.openSnack('Profile updated successfully!', 'success');
    this.router.navigate(['/profile']);
  }

  private updateUserInLocalDb(updatedUser: userData): void {
    const usersStr = localStorage.getItem('app_users');
    if (usersStr) {
      const users = JSON.parse(usersStr) as any[];
      const idx = users.findIndex(u => u.username === this.currentUser?.username);
      if (idx >= 0) {
        users[idx] = {
          ...users[idx],
          first_name: updatedUser.first_name,
          email: updatedUser.email,
          phone: updatedUser.phone,
          address: updatedUser.address
        };
        localStorage.setItem('app_users', JSON.stringify(users));
      }
    }
  }
}
