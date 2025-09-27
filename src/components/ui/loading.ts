export class LoadingSpinner {
  private element: HTMLElement;

  constructor(size: 'small' | 'medium' | 'large' = 'medium') {
    this.element = document.createElement('div');
    this.element.className = this.getSizeClasses(size);
    this.render();
  }

  private getSizeClasses(size: string): string {
    switch (size) {
      case 'small':
        return 'inline-block h-4 w-4 animate-spin rounded-full border-2 border-solid border-current border-r-transparent';
      case 'large':
        return 'inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-current border-r-transparent';
      case 'medium':
      default:
        return 'inline-block h-8 w-8 animate-spin rounded-full border-2 border-solid border-current border-r-transparent';
    }
  }

  private render(): void {
    this.element.innerHTML = `
      <span class="sr-only">Cargando...</span>
    `;
  }

  getElement(): HTMLElement {
    return this.element;
  }
}

export class LoadingOverlay {
  private overlay: HTMLElement;
  private isVisible: boolean = false;

  constructor() {
    this.overlay = document.createElement('div');
    this.overlay.className = 'fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50 hidden';
    this.render();
    document.body.appendChild(this.overlay);
  }

  private render(): void {
    this.overlay.innerHTML = `
      <div class="bg-white rounded-lg p-6 shadow-xl">
        <div class="flex items-center space-x-3">
          <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <span class="text-gray-700">Procesando...</span>
        </div>
      </div>
    `;
  }

  show(message: string = 'Procesando...'): void {
    if (!this.isVisible) {
      const textSpan = this.overlay.querySelector('span');
      if (textSpan) {
        textSpan.textContent = message;
      }
      this.overlay.classList.remove('hidden');
      this.isVisible = true;
    }
  }

  hide(): void {
    if (this.isVisible) {
      this.overlay.classList.add('hidden');
      this.isVisible = false;
    }
  }
}

export class LoadingState {
  static createTableLoader(): string {
    return `
      <tr>
        <td colspan="100%" class="px-6 py-8 text-center">
          <div class="flex items-center justify-center space-x-2">
            <div class="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
            <span class="text-gray-600">Cargando datos...</span>
          </div>
        </td>
      </tr>
    `;
  }

  static createCardLoader(): string {
    return `
      <div class="bg-white rounded-lg shadow p-6">
        <div class="animate-pulse space-y-4">
          <div class="h-4 bg-gray-200 rounded w-3/4"></div>
          <div class="h-4 bg-gray-200 rounded w-1/2"></div>
          <div class="h-4 bg-gray-200 rounded w-5/6"></div>
        </div>
      </div>
    `;
  }

  static createButtonLoader(text: string = 'Cargando...'): string {
    return `
      <div class="flex items-center">
        <div class="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
        ${text}
      </div>
    `;
  }
}

// Instancia global del overlay
export const loadingOverlay = new LoadingOverlay();