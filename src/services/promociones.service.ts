import { apiClient } from './api-client';
import { PromocionDto, CreatePromocionRequest } from '@/types/promocion';
import { CrudService } from '@/types/api';
import { sucursalesService } from './sucursales.service';

export class PromocionesService implements CrudService<PromocionDto, CreatePromocionRequest> {
  private readonly baseUrl = '/promociones';

  // CRUD Básico
  async getAll(): Promise<PromocionDto[]> {
    const response = await apiClient.get<PromocionDto[]>(this.baseUrl);
    return response.data;
  }

  async create(data: CreatePromocionRequest): Promise<PromocionDto> {
    const response = await apiClient.post<PromocionDto>(this.baseUrl, data);
    return response.data;
  }

  async getById(id: number): Promise<PromocionDto> {
    const response = await apiClient.get<PromocionDto>(`${this.baseUrl}/${id}`);
    return response.data;
  }

  async update(id: number, data: CreatePromocionRequest): Promise<PromocionDto> {
    const response = await apiClient.put<PromocionDto>(`${this.baseUrl}/${id}`, data);
    return response.data;
  }

  async delete(id: number): Promise<void> {
    await apiClient.delete(`${this.baseUrl}/${id}`);
  }

  // Búsquedas Específicas
  async searchByName(nombre: string): Promise<PromocionDto[]> {
    const response = await apiClient.get<PromocionDto[]>(
      `${this.baseUrl}/buscar-por-nombre?nombre=${encodeURIComponent(nombre)}`
    );
    return response.data;
  }

  // ⭐ MÉTODO CLAVE: Promociones por sucursal
  async getBySucursal(sucursalId: number): Promise<PromocionDto[]> {
    const response = await apiClient.get<PromocionDto[]>(
      `${this.baseUrl}/buscar-por-sucursal?sucursalId=${sucursalId}`
    );
    return response.data;
  }

  async getByTipo(tipo: string): Promise<PromocionDto[]> {
    const response = await apiClient.get<PromocionDto[]>(
      `${this.baseUrl}/buscar-por-tipo?tipo=${tipo}`
    );
    return response.data;
  }

  // ⭐ PROMOCIONES VIGENTES EN TIEMPO REAL
  async getVigentes(): Promise<PromocionDto[]> {
    const response = await apiClient.get<PromocionDto[]>(`${this.baseUrl}/vigentes`);
    return response.data;
  }

  // ⭐ MÉTODO INTELIGENTE: Obtener promociones por empresa
  async getByEmpresa(empresaId: number): Promise<PromocionDto[]> {
    try {
      // 1. Obtener todas las sucursales de la empresa
      const sucursales = await sucursalesService.getByEmpresa(empresaId);

      // 2. Obtener promociones de cada sucursal
      const promociones: PromocionDto[] = [];

      for (const sucursal of sucursales) {
        const promocionesSucursal = await this.getBySucursal(sucursal.id);
        promociones.push(...promocionesSucursal);
      }

      return promociones;
    } catch (error) {
      console.error('Error obteniendo promociones por empresa:', error);
      return [];
    }
  }

  // ⭐ MÉTODO DE UTILIDAD: Filtrar por estado
  filterByEstado(promociones: PromocionDto[], estado: 'vigente' | 'vencidas' | 'futuras'): PromocionDto[] {
    const ahora = new Date();

    return promociones.filter(promocion => {
      const fechaDesde = new Date(promocion.fechaDesde);
      const fechaHasta = new Date(promocion.fechaHasta);

      switch (estado) {
        case 'vigente':
          return ahora >= fechaDesde && ahora <= fechaHasta;
        case 'vencidas':
          return ahora > fechaHasta;
        case 'futuras':
          return ahora < fechaDesde;
        default:
          return true;
      }
    });
  }
}

export const promocionesService = new PromocionesService();