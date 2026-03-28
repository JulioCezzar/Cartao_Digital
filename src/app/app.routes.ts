import { Routes } from '@angular/router';

export const routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full' as const,
  },
  {
    path: 'home',
    loadComponent: () =>
      import('./pages/home/home.page').then(m => m.HomePage),
  },
  {
    path: 'sobre',
    loadComponent: () =>
      import('./pages/sobre/sobre.page').then(m => m.SobrePage),
  },
];