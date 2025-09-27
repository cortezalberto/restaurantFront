import { SucursalDto } from './sucursal';

export interface CreateEmpresaRequest {
  nombre: string;           // Requerido
  razonSocial: string;      // Requerido
  cuil: number;             // 11 dígitos (Long), requerido
}

export interface EmpresaDto {
  id: number;
  nombre: string;
  razonSocial: string;
  cuil: number;
  eliminado: boolean;
  sucursales: SucursalDto[];  // Sucursales asociadas
}