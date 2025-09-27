export interface CreateArticuloRequest {
  nombre: string;
  precioVenta: number;
  descripcion?: string;
  categoriaId: number;
}

export interface ArticuloDto {
  id: number;
  nombre: string;
  precioVenta: number;
  descripcion?: string;
  eliminado: boolean;
  categoria: string;  // Nombre de la categoría
}