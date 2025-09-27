export type TipoPromocion = 'PROMOCION1' | 'HAPPYHOUR' | 'DESCUENTO';

export interface CreatePromocionRequest {
  nombre: string;                    // Requerido
  denominacion: string;              // Descripción
  fechaDesde: string;                // ISO format: YYYY-MM-DD
  fechaHasta: string;                // ISO format: YYYY-MM-DD
  horaDesde: string;                 // Formato: HH:mm
  horaHasta: string;                 // Formato: HH:mm
  precioDescuento: number;           // Monto del descuento
  precioPromocional: number;         // Precio final promocional
  tipoPromocion: TipoPromocion;      // Tipo seguro con enum
  sucursalId: number;                // ⭐ ID de sucursal (CLAVE)
  articuloIds?: number[];            // IDs de artículos incluidos
  imagenIds?: number[];              // IDs de imágenes promocionales
}

export interface ArticuloSimpleDto {
  id: number;
  nombre: string;
  precioVenta: number;
}

export interface ImagenDto {
  id: number;
  nombre: string;
  denominacion: string;
}

export interface PromocionDto {
  id: number;
  nombre: string;
  denominacion: string;
  fechaDesde: string;                // ISO format
  fechaHasta: string;                // ISO format
  horaDesde: string;                 // HH:mm
  horaHasta: string;                 // HH:mm
  precioDescuento: number;
  precioPromocional: number;
  tipoPromocion: TipoPromocion;
  eliminado: boolean;
  sucursal: string;                  // Nombre de la sucursal
  empresa?: string;                  // ⭐ Nombre de la empresa
  articulos: ArticuloSimpleDto[];    // Artículos incluidos
  imagenes: ImagenDto[];            // Imágenes promocionales
  vigente: boolean;                  // ⭐ Calculado en tiempo real
}