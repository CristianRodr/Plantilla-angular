import { ChangeDetectionStrategy, Component, inject, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';

import { APP_NAME, APP_SUBTITLE, APP_VERSION } from '../../constants/app.constants';
import { MenuItem } from '../../interfaces/menu-item.interface';
import { MenuService } from '../../services/menu.service';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive, MatIconModule, MatListModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SidebarComponent {
  private readonly menuService = inject(MenuService);

  readonly navigate = output<void>();
  readonly menuItems = this.menuService.menuItems;
  readonly appName = APP_NAME;
  readonly appSubtitle = APP_SUBTITLE;
  readonly appVersion = APP_VERSION;

  /** Notifica al layout que una opcion navegable fue seleccionada. */
  notifyNavigation(): void {
    this.navigate.emit();
  }

  /** Indica si una opcion agrupa rutas hijas. */
  hasChildren(item: MenuItem): boolean {
    return Boolean(item.children?.length);
  }
}
