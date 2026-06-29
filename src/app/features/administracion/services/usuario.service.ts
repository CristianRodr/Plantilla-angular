import { Injectable, signal } from '@angular/core';

import { Usuario } from '../interfaces/usuario.interface';

@Injectable({
  providedIn: 'root',
})
export class UsuarioService {
  private readonly usuariosState = signal<Usuario[]>([
    {
      id: 1,
      identificacion: '1002458796',
      nombres: 'Laura',
      apellidos: 'Gomez Rivas',
      correo: 'laura.gomez@institucion.gov',
      rol: 'Administrador',
      estado: 'ACTIVO',
      fechaRegistro: new Date(2026, 0, 12),
    },
    {
      id: 2,
      identificacion: '1003987521',
      nombres: 'Andres',
      apellidos: 'Mendoza Ruiz',
      correo: 'andres.mendoza@institucion.gov',
      rol: 'Coordinador',
      estado: 'ACTIVO',
      fechaRegistro: new Date(2026, 1, 4),
    },
    {
      id: 3,
      identificacion: '1005841236',
      nombres: 'Camila',
      apellidos: 'Torres Pena',
      correo: 'camila.torres@institucion.gov',
      rol: 'Analista',
      estado: 'PENDIENTE',
      fechaRegistro: new Date(2026, 2, 18),
    },
    {
      id: 4,
      identificacion: '1007456320',
      nombres: 'Felipe',
      apellidos: 'Castro Molina',
      correo: 'felipe.castro@institucion.gov',
      rol: 'Auditor',
      estado: 'INACTIVO',
      fechaRegistro: new Date(2026, 3, 7),
    },
    {
      id: 5,
      identificacion: '1008569741',
      nombres: 'Natalia',
      apellidos: 'Herrera Lopez',
      correo: 'natalia.herrera@institucion.gov',
      rol: 'Operador',
      estado: 'ACTIVO',
      fechaRegistro: new Date(2026, 4, 21),
    },
    {
      id: 6,
      identificacion: '1010254789',
      nombres: 'Santiago',
      apellidos: 'Vargas Soto',
      correo: 'santiago.vargas@institucion.gov',
      rol: 'Supervisor',
      estado: 'PENDIENTE',
      fechaRegistro: new Date(2026, 5, 2),
    },
    {
      id: 7,
      identificacion: '1011563987',
      nombres: 'Valentina',
      apellidos: 'Morales Diaz',
      correo: 'valentina.morales@institucion.gov',
      rol: 'Analista',
      estado: 'ACTIVO',
      fechaRegistro: new Date(2026, 5, 14),
    },
  ]);

  readonly usuarios = this.usuariosState.asReadonly();
}
