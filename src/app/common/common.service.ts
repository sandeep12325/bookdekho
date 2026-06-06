import { Injectable, signal } from '@angular/core';
import { userData } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class CommonService {

  constructor() { }
  user = signal<userData | null>( this.getUserFromStorage() );

  private getUserFromStorage(): userData | null {
    const data = sessionStorage.getItem('userDetails');
    return data ? JSON.parse(data) : null;
  }

  setUser(user: userData) {
    sessionStorage.setItem('userDetails', JSON.stringify(user));
    this.user.set(user);
  }

  logout() {
    sessionStorage.removeItem('userDetails');
    this.user.set(null);
  }
}
