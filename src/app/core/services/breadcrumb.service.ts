import { Injectable, inject, signal } from '@angular/core';
import { ActivatedRouteSnapshot, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

export interface BreadcrumbItem {
  label: string;
  url: string;
}

@Injectable({
  providedIn: 'root',
})
export class BreadcrumbService {
  private readonly router = inject(Router);
  private readonly breadcrumbsState = signal<BreadcrumbItem[]>([
    {
      label: 'Inicio',
      url: '/dashboard',
    },
  ]);

  readonly breadcrumbs = this.breadcrumbsState.asReadonly();

  constructor() {
    this.refreshBreadcrumbs();

    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(() => this.refreshBreadcrumbs());
  }

  /** Reconstruye el breadcrumb desde los datos declarados en las rutas activas. */
  private refreshBreadcrumbs(): void {
    const routeItems = this.buildBreadcrumbs(this.router.routerState.snapshot.root);
    const items = this.ensureHomeBreadcrumb(this.compactBreadcrumbs(routeItems));

    this.breadcrumbsState.set(items);
  }

  /** Recorre el arbol de rutas activas y acumula sus etiquetas navegables. */
  private buildBreadcrumbs(
    route: ActivatedRouteSnapshot,
    parentUrl = '',
    breadcrumbs: BreadcrumbItem[] = [],
  ): BreadcrumbItem[] {
    for (const child of route.children) {
      const routeUrl = child.url.map((segment) => segment.path).join('/');
      const nextUrl = routeUrl ? `${parentUrl}/${routeUrl}` : parentUrl;
      const label = child.data['breadcrumb'];

      if (typeof label === 'string' && label.trim().length > 0) {
        breadcrumbs.push({
          label,
          url: nextUrl || '/dashboard',
        });
      }

      return this.buildBreadcrumbs(child, nextUrl, breadcrumbs);
    }

    return breadcrumbs;
  }

  /** Evita etiquetas repetidas cuando una feature y su pagina comparten breadcrumb. */
  private compactBreadcrumbs(items: BreadcrumbItem[]): BreadcrumbItem[] {
    return items.filter((item, index, source) => index === 0 || source[index - 1].label !== item.label);
  }

  /** Agrega Inicio como primer nivel para rutas administrativas. */
  private ensureHomeBreadcrumb(items: BreadcrumbItem[]): BreadcrumbItem[] {
    if (items.length === 0) {
      return [{ label: 'Inicio', url: '/dashboard' }];
    }

    if (items[0].label === 'Inicio') {
      return items;
    }

    return [{ label: 'Inicio', url: '/dashboard' }, ...items];
  }
}
