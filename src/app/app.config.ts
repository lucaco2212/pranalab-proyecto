import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  provideRouter,
  withInMemoryScrolling,
  withViewTransitions
} from '@angular/router';
import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';

function obtenerRutaHoja(snapshot: ActivatedRouteSnapshot): ActivatedRouteSnapshot {
  let hoja = snapshot;
  while (hoja.firstChild) {
    hoja = hoja.firstChild;
  }
  return hoja;
}

function obtenerPathCompleto(snapshot: ActivatedRouteSnapshot): string {
  const segmentos: string[] = [];
  let actual: ActivatedRouteSnapshot | null = snapshot;
  while (actual) {
    for (const seg of actual.url) {
      segmentos.push(seg.path);
    }
    actual = actual.firstChild;
  }
  return '/' + segmentos.join('/');
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withInMemoryScrolling({
        scrollPositionRestoration: 'top',
        anchorScrolling: 'enabled'
      }),
      withViewTransitions({
        skipInitialTransition: true,
        onViewTransitionCreated: ({ transition, from, to }) => {
          if (typeof document === 'undefined') return;

          const rutaOrigen = obtenerPathCompleto(from);
          const rutaDestino = obtenerPathCompleto(to);

          // Evitar animación al cambiar únicamente filtros/búsqueda en la misma página
          if (rutaOrigen === rutaDestino) {
            transition.skipTransition();
            return;
          }

          const ordenOrigen = Number(obtenerRutaHoja(from).data['order'] ?? 0);
          const ordenDestino = Number(obtenerRutaHoja(to).data['order'] ?? 0);

          let direccion: 'adelante' | 'atras' | 'cambio' = 'cambio';
          if (ordenDestino > ordenOrigen) {
            direccion = 'adelante';
          } else if (ordenDestino < ordenOrigen) {
            direccion = 'atras';
          }

          const root = document.documentElement;
          root.dataset['transicion'] = direccion;

          transition.finished.finally(() => {
            if (root.dataset['transicion'] === direccion) {
              delete root.dataset['transicion'];
            }
          });
        }
      })
    ),
    provideClientHydration()
  ]
};
