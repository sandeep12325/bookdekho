import { Component } from '@angular/core';
import { MaterialModules } from '../../shared/material/material.module';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Register } from '../../models/user.model';
import { ApiService } from '../../service/api.service';
import { Snackbar } from '../../service/snackbar';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [MaterialModules, CommonModule, ReactiveFormsModule,RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {
  registerFrom!: FormGroup;
  constructor(private fb: FormBuilder, private apiser: ApiService, private snackbar: Snackbar) {
    this.createForm()

  }
  createForm() {
    this.registerFrom = this.fb.group({
      first_name: ['', [Validators.required]],
      username: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required]],
      address: ['', [Validators.required]],
      password: ['', [Validators.required]],
      confirm_password: ['', [Validators.required]]
    })
  }
  OnSubmit() {
    const payload: Register = this.registerFrom.value;
    console.log(payload);

    if (this.registerFrom.valid) {
      this.apiser.register(payload).subscribe({
        next: (response) => {
          console.log(response)
          this.snackbar.openSnack('register successfully', 'success')
        },
        error:(err)=> {
          this.snackbar.openSnack('Error', 'error')
        }
      })
    } else {
      console.log("fiile")
      this.snackbar.openSnack('Fill required fields', 'error')
    }


  }
}
