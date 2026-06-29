import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { computed, inject, Injectable, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class LayoutService {
  private readonly breakpointObserver = inject(BreakpointObserver);
  private readonly handsetQuery = toSignal(
    this.breakpointObserver
      .observe([Breakpoints.Handset, '(max-width: 960px)'])
      .pipe(map((state) => state.matches)),
    { initialValue: false },
  );

  readonly isHandset = computed(() => this.handsetQuery());
  readonly menuOpened = signal(false);

  /** Alterna el menu lateral en pantallas pequenas. */
  toggleMenu(): void {
    this.menuOpened.update((opened) => !opened);
  }

  /** Cierra el menu lateral cuando funciona como overlay movil. */
  closeMenu(): void {
    this.menuOpened.set(false);
  }
}
