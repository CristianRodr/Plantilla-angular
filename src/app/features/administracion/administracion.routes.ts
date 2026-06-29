import { Routes } from '@angular/router';

export const administracionRoutes: Routes = [
  {
    path: 'usuarios',
    loadComponent: () =>
      import('./pages/usuarios-page/usuarios-page.component').then((m) => m.UsuariosPageComponent),
    data: {
      breadcrumb: 'Usuarios',
    },
  },
  {
    path: '',
    redirectTo: 'usuarios',
    pathMatch: 'full',
  },
];
