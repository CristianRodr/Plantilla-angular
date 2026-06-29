import { HttpInterceptorFn } from '@angular/common/http';

/** Punto central para agregar cabeceras o manejo comun de API en el futuro. */
export const apiInterceptor: HttpInterceptorFn = (request, next) => next(request);
