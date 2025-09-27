import dayjs from 'dayjs';

export class DateHelpers {
  // Formatear fecha para mostrar
  static formatDate(date: string | Date, format: string = 'DD/MM/YYYY'): string {
    return dayjs(date).format(format);
  }

  // Formatear fecha y hora
  static formatDateTime(date: string | Date): string {
    return dayjs(date).format('DD/MM/YYYY HH:mm');
  }

  // Convertir fecha para API (YYYY-MM-DD)
  static toApiDate(date: string | Date): string {
    return dayjs(date).format('YYYY-MM-DD');
  }

  // Verificar si una fecha está en el rango
  static isInRange(date: string | Date, startDate: string | Date, endDate: string | Date): boolean {
    const checkDate = dayjs(date);
    const start = dayjs(startDate);
    const end = dayjs(endDate);

    return checkDate.isAfter(start) && checkDate.isBefore(end) ||
           checkDate.isSame(start) || checkDate.isSame(end);
  }

  // Verificar si una promoción está vigente
  static isPromocionVigente(fechaDesde: string, fechaHasta: string): boolean {
    const ahora = dayjs();
    const desde = dayjs(fechaDesde);
    const hasta = dayjs(fechaHasta);

    return ahora.isAfter(desde) && ahora.isBefore(hasta) ||
           ahora.isSame(desde) || ahora.isSame(hasta);
  }

  // Obtener días restantes para vencimiento
  static getDiasRestantes(fechaHasta: string): number {
    const ahora = dayjs();
    const hasta = dayjs(fechaHasta);
    return hasta.diff(ahora, 'day');
  }

  // Formatear duración legible
  static formatDuration(fechaDesde: string, fechaHasta: string): string {
    const desde = dayjs(fechaDesde);
    const hasta = dayjs(fechaHasta);
    const dias = hasta.diff(desde, 'day');

    if (dias === 0) return 'Hoy';
    if (dias === 1) return '1 día';
    if (dias < 7) return `${dias} días`;
    if (dias < 30) return `${Math.floor(dias / 7)} semanas`;
    return `${Math.floor(dias / 30)} meses`;
  }
}