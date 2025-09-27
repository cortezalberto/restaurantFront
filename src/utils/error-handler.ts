export class ErrorHandler {
  static handleApiError(error: any): string {
    if (error.response) {
      // Error del servidor
      switch (error.response.status) {
        case 400:
          return 'Datos inválidos. Verifica la información ingresada.';
        case 404:
          return 'Recurso no encontrado.';
        case 409:
          return 'Ya existe un registro con estos datos.';
        case 500:
          return 'Error interno del servidor. Intenta nuevamente.';
        default:
          return `Error del servidor (${error.response.status})`;
      }
    } else if (error.request) {
      // Error de red
      return 'Error de conexión. Verifica tu internet y que el backend esté corriendo.';
    } else {
      // Error de configuración
      return 'Error inesperado. Contacta al administrador.';
    }
  }

  static logError(error: any, context: string): void {
    console.error(`[${context}]`, {
      message: error.message,
      stack: error.stack,
      timestamp: new Date().toISOString(),
      context
    });
  }

  static handleFormError(field: HTMLElement, message: string): void {
    // Agregar clase de error al campo
    field.classList.add('border-red-500', 'focus:border-red-500', 'focus:ring-red-500');

    // Buscar o crear div de error
    let errorDiv = field.parentElement?.querySelector('.error-message');
    if (!errorDiv) {
      errorDiv = document.createElement('div');
      errorDiv.className = 'error-message text-red-500 text-sm mt-1';
      field.parentElement?.appendChild(errorDiv);
    }

    errorDiv.textContent = message;
  }

  static clearFormError(field: HTMLElement): void {
    // Remover clases de error
    field.classList.remove('border-red-500', 'focus:border-red-500', 'focus:ring-red-500');

    // Remover mensaje de error
    const errorDiv = field.parentElement?.querySelector('.error-message');
    if (errorDiv) {
      errorDiv.remove();
    }
  }
}