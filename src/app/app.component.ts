import { Component, HostListener, ViewChild, AfterViewInit, OnDestroy } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { HeaderComponent } from './core/header/header.component';
import { FooterComponent } from './core/footer/footer.component';
import { SidebarComponent } from './core/sidebar/sidebar.component';
import { MaterialModules } from './shared/material/material.module';
import { MatSidenav } from '@angular/material/sidenav';
import { filter, Subscription } from 'rxjs';

const AUTH_ROUTES = ['/login', '/register'];
const MOBILE_BREAKPOINT = 992;

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent, SidebarComponent, ...MaterialModules],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements AfterViewInit, OnDestroy {
  @ViewChild('sidenav') sidenav?: MatSidenav;

  isMobile = typeof window !== 'undefined' && window.innerWidth < MOBILE_BREAKPOINT;
  isAuthPage = false;
  showSidebar = true;

  private routerSub?: Subscription;

  constructor(private router: Router) {
    this.updateRouteFlags(this.router.url);

    this.routerSub = this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => {
        this.updateRouteFlags(e.urlAfterRedirects);
        this.closeSidenavOnMobile();
      });
  }

  ngAfterViewInit(): void {
    this.syncSidenavToViewport();
  }

  ngOnDestroy(): void {
    this.routerSub?.unsubscribe();
  }

  @HostListener('window:resize')
  onResize(): void {
    const mobile = window.innerWidth < MOBILE_BREAKPOINT;
    if (mobile !== this.isMobile) {
      this.isMobile = mobile;
      this.syncSidenavToViewport();
    }
  }

  toggleSidenav(): void {
    if (this.showSidebar) {
      this.sidenav?.toggle();
    }
  }

  closeSidenavOnMobile(): void {
    if (this.isMobile) {
      this.sidenav?.close();
    }
  }

  private updateRouteFlags(url: string): void {
    const path = url.split('?')[0];
    const wasShowingSidebar = this.showSidebar;
    this.isAuthPage = AUTH_ROUTES.some((route) => path === route || path.startsWith(route + '/'));
    this.showSidebar = !this.isAuthPage;

    if (!wasShowingSidebar && this.showSidebar) {
      setTimeout(() => this.syncSidenavToViewport(), 0);
    }
  }

  private syncSidenavToViewport(): void {
    if (!this.sidenav || !this.showSidebar) {
      return;
    }
    if (this.isMobile) {
      this.sidenav.close();
    } else {
      this.sidenav.open();
    }
  }
}
