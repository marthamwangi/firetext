import { Routes } from '@angular/router';


export const routes: Routes = [
  {
    path: 'messages',
    loadComponent: () => import('./messages/messages.component').then(m => m.Messages),
  },
  {
    path: '',
    redirectTo: 'messages',
    pathMatch: 'full',
  },
];
