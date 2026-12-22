import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent),
    title: 'Pranalab | Laboratorio Farmacéutico & Bienestar Natural',
    data: { order: 0 }
  },
  {
    path: 'nosotros',
    loadComponent: () => import('./pages/nosotros/nosotros.component').then(m => m.NosotrosComponent),
    title: 'Nosotros | Pranalab',
    data: { order: 1 }
  },
  {
    path: 'catalogo',
    loadComponent: () => import('./pages/catalogo/catalogo.component').then(m => m.CatalogoComponent),
    title: 'Catálogo de Productos | Pranalab',
    data: { order: 2 }
  },
  {
    path: 'catalogo/:slug',
    loadComponent: () => import('./pages/producto/producto.component').then(m => m.ProductoComponent),
    title: 'Detalle de Producto | Pranalab',
    data: { order: 3 }
  },
  {
    path: 'contacto',
    loadComponent: () => import('./pages/contacto/contacto.component').then(m => m.ContactoComponent),
    title: 'Contacto | Pranalab',
    data: { order: 4 }
  },
  {
    path: 'terminos-y-condiciones',
    loadComponent: () => import('./pages/terminos/terminos.component').then(m => m.TerminosComponent),
    title: 'Términos y Condiciones | Pranalab',
    data: { order: 5 }
  },
  {
    path: 'politica-de-privacidad',
    loadComponent: () => import('./pages/privacidad/privacidad.component').then(m => m.PrivacidadComponent),
    title: 'Política de Privacidad | Pranalab',
    data: { order: 6 }
  },
  {
    path: '**',
    redirectTo: ''
  }
];
