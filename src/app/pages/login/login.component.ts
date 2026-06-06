import { Component } from '@angular/core';
import { MaterialModules } from '../../shared/material/material.module';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../service/api.service';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Snackbar } from '../../service/snackbar';
import { Router, RouterLink } from '@angular/router';
import { routes } from '../../app.routes';
import { CommonService } from '../../common/common.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, MaterialModules, ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  loginForm!: FormGroup
  constructor(private apiser: ApiService, private fb: FormBuilder, private snackbar: Snackbar, private router: Router, private _authService: CommonService) {
    this.loginForm = fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
    })
  }
  OnLogin() {

    if (this.loginForm.valid) {
      this.apiser.Login(this.loginForm.value).subscribe(
        {
          next: (resonse) => {
            if (resonse.status == true) {
              this.snackbar.openSnack(resonse.message, 'success');
              this._authService.setUser(resonse.data);
              this.router.navigate([''])
            }
          },
          error: (error) => {
            console.log(error);
            this.snackbar.openSnack(error.error.errors.message[0], 'error')
          }
        })
    } else {
      this.snackbar.openSnack('Fill are required fields', 'error')
    }
  }
}
