import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../environment';
import { LoginPayload, LoginResponse, Register } from '../models/user.model';
import { Observable, of, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) { }

  register(payload: Register): Observable<any> {
    return this.http.post(`${this.baseUrl}/register/`, payload).pipe(
      catchError(err => {
        console.warn('Backend offline, running register fallback to localStorage');
        const users = this.getLocalUsers();
        if (users.some(u => u.username === payload.username)) {
          return throwError(() => ({ error: { errors: { message: ['Username already exists'] } } }));
        }
        users.push(payload);
        this.saveLocalUsers(users);
        return of({ status: true, message: 'Registration successful' });
      })
    );
  }

  Login(payload: LoginPayload): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.baseUrl}/login/`, payload).pipe(
      catchError(err => {
        console.warn('Backend offline, running login fallback to localStorage');
        const users = this.getLocalUsers();
        const user = users.find(u => u.username === payload.username && u.password === payload.password);
        if (user) {
          const response: LoginResponse = {
            status: true,
            message: 'Login successful',
            data: {
              username: user.username,
              email: user.email,
              first_name: user.first_name,
              phone: user.phone,
              address: user.address
            }
          };
          return of(response);
        } else {
          // Mock standard error structure matching backend
          return throwError(() => ({
            error: {
              errors: {
                message: ['Invalid username or password']
              }
            }
          }));
        }
      })
    );
  }

  private getLocalUsers(): Register[] {
    if (typeof window === 'undefined') return [];
    const users = localStorage.getItem('app_users');
    return users ? JSON.parse(users) : [];
  }

  private saveLocalUsers(users: Register[]): void {
    localStorage.setItem('app_users', JSON.stringify(users));
  }
}
