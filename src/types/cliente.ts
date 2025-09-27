export interface CreateClienteRequest {
  nombre: string;
  apellido: string;
  telefono: string;
  email: string;
}

export interface ClienteDto {
  id: number;
  nombre: string;
  apellido: string;
  telefono: string;
  email: string;
  eliminado: boolean;
}