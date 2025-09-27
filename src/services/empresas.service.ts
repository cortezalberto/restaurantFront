import { apiClient } from './api-client';
import { EmpresaDto, CreateEmpresaRequest } from '@/types/empresa';
import { CrudService } from '@/types/api';

export class EmpresasService implements CrudService<EmpresaDto, CreateEmpresaRequest> {
  private readonly baseUrl = '/empresas';

  // CRUD Básico
  async getAll(): Promise<EmpresaDto[]> {
    const response = await apiClient.get<EmpresaDto[]>(this.baseUrl);
    return response.data;
  }

  async create(data: CreateEmpresaRequest): Promise<EmpresaDto> {
    const response = await apiClient.post<EmpresaDto>(this.baseUrl, data);
    return response.data;
  }

  async getById(id: number): Promise<EmpresaDto> {
    const response = await apiClient.get<EmpresaDto>(`${this.baseUrl}/${id}`);
    return response.data;
  }

  async update(id: number, data: CreateEmpresaRequest): Promise<EmpresaDto> {
    const response = await apiClient.put<EmpresaDto>(`${this.baseUrl}/${id}`, data);
    return response.data;
  }

  async delete(id: number): Promise<void> {
    await apiClient.delete(`${this.baseUrl}/${id}`);
  }

  // Búsquedas Específicas
  async searchByName(nombre: string): Promise<EmpresaDto> {
    const response = await apiClient.get<EmpresaDto>(
      `${this.baseUrl}/buscar-por-nombre?nombre=${encodeURIComponent(nombre)}`
    );
    return response.data;
  }

  async searchByRazonSocial(razonSocial: string): Promise<EmpresaDto[]> {
    const response = await apiClient.get<EmpresaDto[]>(
      `${this.baseUrl}/buscar-por-razon-social?razonSocial=${encodeURIComponent(razonSocial)}`
    );
    return response.data;
  }
}

export const empresasService = new EmpresasService();