import { apiClient } from './api-client';
import { SucursalDto } from '@/types/sucursal';

export class SucursalesService {
  private readonly baseUrl = '/sucursales';

  // Solo lectura - las sucursales se gestionan desde empresas
  async getAll(): Promise<SucursalDto[]> {
    const response = await apiClient.get<SucursalDto[]>(this.baseUrl);
    return response.data;
  }

  async getById(id: number): Promise<SucursalDto> {
    const response = await apiClient.get<SucursalDto>(`${this.baseUrl}/${id}`);
    return response.data;
  }

  async getAbiertas(): Promise<SucursalDto[]> {
    const response = await apiClient.get<SucursalDto[]>(`${this.baseUrl}/abiertas`);
    return response.data;
  }

  async searchByName(nombre: string): Promise<SucursalDto[]> {
    const response = await apiClient.get<SucursalDto[]>(
      `${this.baseUrl}/buscar-por-nombre?nombre=${encodeURIComponent(nombre)}`
    );
    return response.data;
  }

  // ⭐ MÉTODO CLAVE: Obtener sucursales por empresa
  async getByEmpresa(empresaId: number): Promise<SucursalDto[]> {
    const response = await apiClient.get<SucursalDto[]>(
      `${this.baseUrl}/buscar-por-empresa?empresaId=${empresaId}`
    );
    return response.data;
  }
}

export const sucursalesService = new SucursalesService();