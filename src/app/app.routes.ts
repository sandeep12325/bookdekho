import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { HomeComponent } from './pages/home/home.component';
import { RegisterComponent } from './pages/register/register.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { EditProfileComponent } from './pages/edit-profile/edit-profile.component';
import { CategoriesComponent } from './pages/categories/categories.component';
import { WishlistComponent } from './pages/wishlist/wishlist.component';
import { CartComponent } from './pages/cart/cart.component';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'login', component: LoginComponent },
    { path: 'register', component: RegisterComponent },
    { path: 'profile', component: ProfileComponent },
    { path: 'edit-profile', component: EditProfileComponent },
    { path: 'categories', component: CategoriesComponent },
    { path: 'wishlist', component: WishlistComponent },
    { path: 'cart', component: CartComponent },
    { path: 'map', loadComponent: () => import('./pages/map/map.component').then(m => m.MapComponent) },
    { path: 'school-server', loadComponent: () => import('./pages/school-server/school-server.component').then(m => m.SchoolServerComponent) },
    { path: 'books', loadChildren: () => import('./pages/book/book.module').then(m => m.BookModule) }
];
