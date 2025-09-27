export interface SucursalDto {
  id: number;
  nombre: string;
  horarioApertura: string;      // Formato "HH:mm"
  horarioCierre: string;        // Formato "HH:mm"
  eliminado: boolean;
  empresa: string;              // Nombre de la empresa
  domicilio: {
    id: number;
    nombre: string;             // Nombre de la calle
    numero: number;
    cp: number;                 // Código postal
    localidad: string;
    provincia: string;
    pais: string;
  };
  cantidadCategorias: number;   // Categorías asociadas
  cantidadPromociones: number;  // Promociones asociadas ⭐
  abierta: boolean;            // Calculado en tiempo real
}