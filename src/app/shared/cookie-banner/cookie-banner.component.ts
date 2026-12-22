import { afterNextRender, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

const COOKIE_CONSENT_KEY = 'cookieConsent';

@Component({
  selector: 'app-cookie-banner',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './cookie-banner.component.html',
  styleUrl: './cookie-banner.component.scss'
})
export class CookieBannerComponent {
  protected readonly visible = signal(false);

  constructor() {
    afterNextRender(() => {
      if (typeof window === 'undefined') {
        return;
      }

      try {
        const consent = window.localStorage.getItem(COOKIE_CONSENT_KEY);
        if (!consent) {
          this.visible.set(true);
        }
      } catch {
        this.visible.set(true);
      }
    });
  }

  aceptar(): void {
    this.guardarConsentimiento('accepted');
  }

  rechazar(): void {
    this.guardarConsentimiento('rejected');
  }

  private guardarConsentimiento(valor: 'accepted' | 'rejected'): void {
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(COOKIE_CONSENT_KEY, valor);
      } catch {
        // Ignora errores de almacenamiento restringido en modo privado
      }
    }
    this.visible.set(false);
  }
}
