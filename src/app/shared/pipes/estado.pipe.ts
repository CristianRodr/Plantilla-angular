import { Pipe, PipeTransform } from '@angular/core';

export type EstadoRegistro = 'ACTIVO' | 'INACTIVO' | 'PENDIENTE';

@Pipe({
  name: 'estado',
  standalone: true,
})
export class EstadoPipe implements PipeTransform {
  /** Convierte el codigo de estado en una etiqueta legible para la UI. */
  transform(value: EstadoRegistro): string {
    const labels: Record<EstadoRegistro, string> = {
      ACTIVO: 'Activo',
      INACTIVO: 'Inactivo',
      PENDIENTE: 'Pendiente',
    };

    return labels[value];
  }
}
