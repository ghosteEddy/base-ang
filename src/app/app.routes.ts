import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'demo',
    loadComponent: () => import('@features/demo/demo').then(m => m.Demo)
  },
  {
    path: 'demo-translation',
    loadComponent: () => import('@features/demo/demo-translation/demo-translation').then(m => m.DemoTranslation)
  },
  {
    path: 'showcase',
    loadComponent: () => import('@features/showcase/showcase').then(m => m.Showcase)
  }
];
