export class Header {
  private container: HTMLElement;

  constructor(parentElement: HTMLElement) {
    this.container = document.createElement('header');
    this.container.className = 'bg-white shadow-lg border-b border-gray-200';
    this.render();
    parentElement.appendChild(this.container);
  }

  private render(): void {
    this.container.innerHTML = `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <!-- Logo y título -->
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <h1 class="text-xl font-bold text-gray-900">
                🏪 Dashboard Restaurante
              </h1>
            </div>
          </div>

          <!-- Navegación -->
          <nav class="hidden md:flex space-x-8">
            <a href="#/" class="text-gray-900 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">
              Dashboard
            </a>
            <a href="#/empresas" class="text-gray-500 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">
              Empresas
            </a>
            <a href="#/sucursales" class="text-gray-500 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">
              Sucursales
            </a>
            <a href="#/promociones" class="text-gray-500 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">
              ⭐ Promociones
            </a>
          </nav>

          <!-- Indicador de estado API -->
          <div class="flex items-center">
            <div id="api-status" class="flex items-center">
              <div class="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
              <span class="text-sm text-gray-600">API Conectada</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Navegación móvil -->
      <div class="md:hidden">
        <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-gray-50">
          <a href="#/" class="text-gray-900 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium">
            Dashboard
          </a>
          <a href="#/empresas" class="text-gray-500 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium">
            Empresas
          </a>
          <a href="#/sucursales" class="text-gray-500 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium">
            Sucursales
          </a>
          <a href="#/promociones" class="text-gray-500 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium">
            ⭐ Promociones
          </a>
        </div>
      </div>
    `;

    this.setupNavigation();
  }

  private setupNavigation(): void {
    // Marcar elemento activo según la URL
    const updateActiveNav = () => {
      const currentHash = window.location.hash || '#/';
      const navLinks = this.container.querySelectorAll('a[href^="#/"]');

      navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentHash) {
          link.classList.remove('text-gray-500');
          link.classList.add('text-blue-600', 'bg-blue-50');
        } else {
          link.classList.remove('text-blue-600', 'bg-blue-50');
          link.classList.add('text-gray-500');
        }
      });
    };

    // Actualizar al cargar y al cambiar hash
    updateActiveNav();
    window.addEventListener('hashchange', updateActiveNav);
  }

  updateApiStatus(connected: boolean): void {
    const statusElement = this.container.querySelector('#api-status');
    if (statusElement) {
      statusElement.innerHTML = connected
        ? `<div class="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
           <span class="text-sm text-gray-600">API Conectada</span>`
        : `<div class="w-2 h-2 bg-red-400 rounded-full mr-2"></div>
           <span class="text-sm text-gray-600">API Desconectada</span>`;
    }
  }
}