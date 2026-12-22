import { Component, inject, OnDestroy, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ActivatedRouteSnapshot, NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, Subscription } from 'rxjs';
import { HeaderComponent } from './shared/header/header.component';
import { FooterComponent } from './shared/footer/footer.component';
import { ScrollTopComponent } from './shared/scroll-top/scroll-top.component';
import { CookieBannerComponent } from './shared/cookie-banner/cookie-banner.component';

type DireccionTransicion = 'adelante' | 'atras' | 'cambio' | '';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent, ScrollTopComponent, CookieBannerComponent],
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnDestroy {
  protected readonly title = signal('Pranalab');
  protected readonly transicionId = signal(0);
  protected readonly fallbackDireccion = signal<DireccionTransicion>('');

  private readonly router = inject(Router);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly navSub?: Subscription;
  private rutaAnterior = '';
  private ordenAnterior = 0;
  private fallbackTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      this.navSub = this.router.events
        .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
        .subscribe((event) => {
          const nuevaRuta = event.urlAfterRedirects.split('?')[0].split('#')[0];
          const nuevoOrden = this.obtenerOrdenActual();

          if (this.rutaAnterior && this.rutaAnterior !== nuevaRuta) {
            this.transicionId.update((n) => n + 1);

            if (typeof document.startViewTransition !== 'function') {
              const dir: DireccionTransicion =
                nuevoOrden > this.ordenAnterior
                  ? 'adelante'
                  : nuevoOrden < this.ordenAnterior
                    ? 'atras'
                    : 'cambio';
              this.dispararFallback(dir);
            }
          }

          this.rutaAnterior = nuevaRuta;
          this.ordenAnterior = nuevoOrden;
        });
    }
  }

  ngOnDestroy(): void {
    this.navSub?.unsubscribe();
    if (this.fallbackTimer) {
      clearTimeout(this.fallbackTimer);
    }
  }

  private obtenerOrdenActual(): number {
    let hoja: ActivatedRouteSnapshot = this.router.routerState.snapshot.root;
    while (hoja.firstChild) {
      hoja = hoja.firstChild;
    }
    return Number(hoja.data['order'] ?? 0);
  }

  private dispararFallback(dir: DireccionTransicion): void {
    if (this.fallbackTimer) {
      clearTimeout(this.fallbackTimer);
    }
    this.fallbackDireccion.set('');
    requestAnimationFrame(() => {
      this.fallbackDireccion.set(dir);
      this.fallbackTimer = setTimeout(() => {
        this.fallbackDireccion.set('');
      }, 500);
    });
  }
}
