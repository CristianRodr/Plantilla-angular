import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./core/layout/main-layout/main-layout.component').then((m) => m.MainLayoutComponent),
    children: [
      {
        path: 'dashboard',
        loadChildren: () =>
          import('./features/dashboard/dashboard.routes').then((m) => m.dashboardRoutes),
        data: {
          breadcrumb: 'Inicio',
        },
      },
      {
        path: 'administracion',
        loadChildren: () =>
          import('./features/administracion/administracion.routes').then(
            (m) => m.administracionRoutes,
          ),
        data: {
          breadcrumb: 'Administración',
        },
      },
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full',
      },
    ],
  },
  {
    path: '**',
    loadChildren: () => import('./features/errores/errores.routes').then((m) => m.erroresRoutes),
  },
];
