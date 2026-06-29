export type UsuarioEstado = 'ACTIVO' | 'INACTIVO' | 'PENDIENTE';

export interface Usuario {
  id: number;
  identificacion: string;
  nombres: string;
  apellidos: string;
  correo: string;
  rol: string;
  estado: UsuarioEstado;
  fechaRegistro: Date;
}
