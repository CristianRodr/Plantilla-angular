import { CanActivateFn } from '@angular/router';

/** Punto de extension para activar reglas de acceso cuando exista autenticacion. */
export const authGuard: CanActivateFn = () => true;
