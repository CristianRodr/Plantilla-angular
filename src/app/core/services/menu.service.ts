import { Injectable, signal } from '@angular/core';

import { MenuItem } from '../interfaces/menu-item.interface';

@Injectable({
  providedIn: 'root',
})
export class MenuService {
  private readonly menuItemsState = signal<MenuItem[]>([
    {
      label: 'Dashboard',
      icon: 'dashboard',
      route: '/dashboard',
    },
    {
      label: 'Administración',
      icon: 'settings',
      children: [
        {
          label: 'Usuarios',
          icon: 'group',
          route: '/administracion/usuarios',
        },
      ],
    },
  ]);

  readonly menuItems = this.menuItemsState.asReadonly();
}
