import './style.css';
import { router } from './router/router';
import { Header } from './components/layout/header';
import { notifications } from './components/ui/notification';
import { DashboardPage } from './pages/dashboard/dashboard';
import { PromocionesListPage } from './pages/promociones/promociones-list';
import { PromocionForm } from './components/forms/promocion-form';
import { apiClient } from './services/api-client';

// ⭐ Aplicación Principal
class App {
  private header!: Header;
  private mainContent!: HTMLElement;

  constructor() {
    this.initializeApp();
    this.setupRoutes();
    this.checkApiConnection();
  }

  private initializeApp(): void {
    const app = document.querySelector<HTMLDivElement>('#app')!;

    // Limpiar el contenido inicial
    app.innerHTML = '';

    // Crear estructura principal
    app.innerHTML = `
      <div class="min-h-screen bg-gray-100">
        <!-- Header será insertado aquí -->
        <div id="header-container"></div>

        <!-- Contenido principal -->
        <main id="main-content" class="py-6">
          <!-- Las páginas se cargarán aquí dinámicamente -->
        </main>

        <!-- Footer -->
        <footer class="bg-white border-t border-gray-200 py-4">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p class="text-center text-sm text-gray-500">
              © 2025 Dashboard Restaurante - Sistema de Gestión de Promociones
            </p>
          </div>
        </footer>
      </div>
    `;

    // Inicializar componentes
    const headerContainer = document.getElementById('header-container')!;
    this.header = new Header(headerContainer);

    this.mainContent = document.getElementById('main-content')!;

    console.log('🚀 Aplicación inicializada correctamente');
  }

  private setupRoutes(): void {
    // Ruta principal - Dashboard
    router.addRoute('/', () => {
      this.clearMainContent();
      new DashboardPage(this.mainContent);
      console.log('📊 Dashboard cargado');
    });

    // Lista de promociones
    router.addRoute('/promociones', () => {
      this.clearMainContent();
      new PromocionesListPage(this.mainContent);
      console.log('📋 Lista de promociones cargada');
    });

    // Crear nueva promoción
    router.addRoute('/promociones/crear', () => {
      this.clearMainContent();
      new PromocionForm(this.mainContent);
      console.log('➕ Formulario de creación de promoción cargado');
    });

    // Editar promoción
    router.addRoute('/promociones/editar/:id', () => {
      this.clearMainContent();
      const params = router.getRouteParams('/promociones/editar/:id', router.getCurrentPath());
      const promocionId = parseInt(params.id);

      if (promocionId) {
        const form = new PromocionForm(this.mainContent);
        form.loadForEdit(promocionId);
        console.log(`✏️ Formulario de edición cargado para promoción ${promocionId}`);
      } else {
        notifications.error('ID de promoción inválido');
        router.navigate('/promociones');
      }
    });

    // Ver detalle de promoción
    router.addRoute('/promociones/:id', () => {
      this.clearMainContent();
      const params = router.getRouteParams('/promociones/:id', router.getCurrentPath());
      const promocionId = parseInt(params.id);

      this.mainContent.innerHTML = `
        <div class="max-w-4xl mx-auto p-6">
          <div class="bg-white rounded-lg shadow p-6">
            <h2 class="text-2xl font-bold mb-4">📋 Detalle de Promoción</h2>
            <p class="text-gray-600">Vista de detalle para promoción ID: ${promocionId}</p>
            <div class="mt-4">
              <button onclick="window.location.hash='#/promociones/editar/${promocionId}'" class="btn-primary mr-2">
                ✏️ Editar
              </button>
              <button onclick="window.location.hash='#/promociones'" class="btn-secondary">
                ← Volver a Lista
              </button>
            </div>
          </div>
        </div>
      `;
      console.log(`👁️ Vista de detalle cargada para promoción ${promocionId}`);
    });

    // Páginas placeholder para otras secciones
    router.addRoute('/empresas', () => {
      this.clearMainContent();
      this.renderPlaceholderPage('🏢 Gestión de Empresas', 'Módulo de gestión de empresas en desarrollo');
    });

    router.addRoute('/sucursales', () => {
      this.clearMainContent();
      this.renderPlaceholderPage('🏪 Gestión de Sucursales', 'Módulo de gestión de sucursales en desarrollo');
    });

    router.addRoute('/clientes', () => {
      this.clearMainContent();
      this.renderPlaceholderPage('👥 Gestión de Clientes', 'Módulo de gestión de clientes en desarrollo');
    });

    router.addRoute('/articulos', () => {
      this.clearMainContent();
      this.renderPlaceholderPage('📦 Gestión de Artículos', 'Módulo de gestión de artículos en desarrollo');
    });

    // Página 404
    router.setNotFoundHandler(() => {
      this.clearMainContent();
      this.mainContent.innerHTML = `
        <div class="max-w-2xl mx-auto p-6 text-center">
          <div class="bg-white rounded-lg shadow p-8">
            <div class="text-6xl mb-4">🤔</div>
            <h2 class="text-2xl font-bold text-gray-900 mb-2">Página No Encontrada</h2>
            <p class="text-gray-600 mb-6">La página que buscas no existe o ha sido movida.</p>
            <button onclick="window.location.hash='#/'" class="btn-primary">
              🏠 Ir al Dashboard
            </button>
          </div>
        </div>
      `;
      console.log('❌ Página 404 mostrada');
    });

    console.log('🛣️ Rutas configuradas correctamente');
  }

  private clearMainContent(): void {
    this.mainContent.innerHTML = '';
  }

  private renderPlaceholderPage(title: string, description: string): void {
    this.mainContent.innerHTML = `
      <div class="max-w-4xl mx-auto p-6">
        <div class="bg-white rounded-lg shadow p-8 text-center">
          <div class="text-4xl mb-4">🚧</div>
          <h2 class="text-2xl font-bold text-gray-900 mb-2">${title}</h2>
          <p class="text-gray-600 mb-6">${description}</p>
          <div class="space-x-2">
            <button onclick="window.location.hash='#/'" class="btn-primary">
              🏠 Ir al Dashboard
            </button>
            <button onclick="window.location.hash='#/promociones'" class="btn-secondary">
              🎯 Ver Promociones
            </button>
          </div>
        </div>
      </div>
    `;
  }

  private async checkApiConnection(): Promise<void> {
    try {
      // Intentar hacer una petición simple para verificar conexión
      await apiClient.get('/empresas');
      this.header.updateApiStatus(true);
      notifications.success('Conexión con la API establecida correctamente');
      console.log('✅ API conectada correctamente');
    } catch (error) {
      console.error('❌ Error conectando con la API:', error);
      this.header.updateApiStatus(false);
      notifications.warning('No se pudo conectar con la API. Verifica que el backend esté corriendo en http://localhost:8080');
    }
  }
}

// ⭐ Inicializar aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
  console.log('🎯 Iniciando Dashboard de Restaurante...');
  new App();
});

// Mensaje de bienvenida en consola
console.log(`
🏪 Dashboard Restaurante - Sistema de Gestión
═══════════════════════════════════════════
📊 Versión: 1.0.0
🔧 Tecnologías: TypeScript, Tailwind CSS, Vite
⭐ Funcionalidad Principal: Gestión de Promociones

🚀 Para empezar:
1. Asegúrate de que el backend esté corriendo en http://localhost:8080
2. Visita http://localhost:3000 para ver el dashboard
3. Ve a la sección "Promociones" para la funcionalidad principal

📚 Documentación completa disponible en el README
`);

// Configurar manejadores globales de error
window.addEventListener('error', (event) => {
  console.error('💥 Error global capturado:', event.error);
  notifications.error('Ha ocurrido un error inesperado');
});

window.addEventListener('unhandledrejection', (event) => {
  console.error('💥 Promise rechazada no manejada:', event.reason);
  notifications.error('Error en operación asíncrona');
});

// Exponer funciones útiles globalmente para debugging
(window as any).debug = {
  router,
  notifications,
  apiClient,
  checkApi: async () => {
    try {
      const response = await apiClient.get('/empresas');
      console.log('✅ API Response:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ API Error:', error);
      return null;
    }
  }
};

console.log('🛠️ Herramientas de debug disponibles en window.debug');