import { promocionesService } from '@/services/promociones.service';
import { empresasService } from '@/services/empresas.service';
import { sucursalesService } from '@/services/sucursales.service';
import { PromocionDto } from '@/types/promocion';
import { EmpresaDto } from '@/types/empresa';
import { SucursalDto } from '@/types/sucursal';
import { notifications } from '@/components/ui/notification';
import { LoadingState } from '@/components/ui/loading';

export class DashboardPage {
  private container: HTMLElement;
  private promociones: PromocionDto[] = [];
  private empresas: EmpresaDto[] = [];
  private sucursales: SucursalDto[] = [];

  constructor(parentElement: HTMLElement) {
    this.container = document.createElement('div');
    this.container.className = 'dashboard-container max-w-7xl mx-auto p-6';
    this.render();
    parentElement.appendChild(this.container);
    this.init();
  }

  private render(): void {
    this.container.innerHTML = `
      <!-- Header del Dashboard -->
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900">📊 Dashboard Restaurante</h1>
        <p class="mt-2 text-gray-600">Gestión integral de promociones y sucursales</p>
      </div>

      <!-- ⭐ Cards de Estadísticas -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <!-- Total de Promociones -->
        <div class="bg-white overflow-hidden shadow rounded-lg">
          <div class="p-5">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <div class="text-2xl">🎯</div>
              </div>
              <div class="ml-5 w-0 flex-1">
                <dl>
                  <dt class="text-sm font-medium text-gray-500 truncate">Total Promociones</dt>
                  <dd id="total-promociones" class="text-lg font-medium text-gray-900">-</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <!-- Promociones Vigentes -->
        <div class="bg-white overflow-hidden shadow rounded-lg">
          <div class="p-5">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <div class="text-2xl">✅</div>
              </div>
              <div class="ml-5 w-0 flex-1">
                <dl>
                  <dt class="text-sm font-medium text-gray-500 truncate">Promociones Vigentes</dt>
                  <dd id="promociones-vigentes" class="text-lg font-medium text-green-600">-</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <!-- Total de Empresas -->
        <div class="bg-white overflow-hidden shadow rounded-lg">
          <div class="p-5">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <div class="text-2xl">🏢</div>
              </div>
              <div class="ml-5 w-0 flex-1">
                <dl>
                  <dt class="text-sm font-medium text-gray-500 truncate">Empresas</dt>
                  <dd id="total-empresas" class="text-lg font-medium text-gray-900">-</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <!-- Total de Sucursales -->
        <div class="bg-white overflow-hidden shadow rounded-lg">
          <div class="p-5">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <div class="text-2xl">🏪</div>
              </div>
              <div class="ml-5 w-0 flex-1">
                <dl>
                  <dt class="text-sm font-medium text-gray-500 truncate">Sucursales</dt>
                  <dd id="total-sucursales" class="text-lg font-medium text-gray-900">-</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Grid de contenido principal -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- ⭐ Promociones Vigentes -->
        <div class="bg-white shadow rounded-lg">
          <div class="px-6 py-4 border-b border-gray-200">
            <h3 class="text-lg font-medium text-gray-900">🔥 Promociones Vigentes</h3>
          </div>
          <div class="p-6">
            <div id="promociones-vigentes-list" class="space-y-4">
              ${LoadingState.createCardLoader()}
            </div>
            <div class="mt-4">
              <button id="ver-todas-promociones" class="btn-primary w-full">
                Ver Todas las Promociones
              </button>
            </div>
          </div>
        </div>

        <!-- ⭐ Resumen por Empresa -->
        <div class="bg-white shadow rounded-lg">
          <div class="px-6 py-4 border-b border-gray-200">
            <h3 class="text-lg font-medium text-gray-900">🏢 Resumen por Empresa</h3>
          </div>
          <div class="p-6">
            <div id="empresas-resumen" class="space-y-4">
              ${LoadingState.createCardLoader()}
            </div>
            <div class="mt-4">
              <button id="ver-empresas" class="btn-secondary w-full">
                Gestionar Empresas
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Acciones Rápidas -->
      <div class="mt-8 bg-white shadow rounded-lg">
        <div class="px-6 py-4 border-b border-gray-200">
          <h3 class="text-lg font-medium text-gray-900">⚡ Acciones Rápidas</h3>
        </div>
        <div class="p-6">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button id="crear-promocion-rapida" class="flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700">
              🚀 Crear Promoción
            </button>
            <button id="ver-promociones-vencidas" class="flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
              ⏰ Ver Vencidas
            </button>
            <button id="gestionar-sucursales" class="flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
              🏪 Gestionar Sucursales
            </button>
          </div>
        </div>
      </div>
    `;
  }

  private async init(): Promise<void> {
    try {
      await this.loadData();
      this.updateStats();
      this.renderPromocionesVigentes();
      this.renderResumenEmpresas();
      this.setupEventListeners();
    } catch (error) {
      console.error('Error inicializando dashboard:', error);
      notifications.error('Error al cargar el dashboard');
    }
  }

  private async loadData(): Promise<void> {
    try {
      // Cargar todos los datos en paralelo
      const [promociones, empresas, sucursales] = await Promise.all([
        promocionesService.getAll(),
        empresasService.getAll(),
        sucursalesService.getAll()
      ]);

      this.promociones = promociones;
      this.empresas = empresas;
      this.sucursales = sucursales;
    } catch (error) {
      console.error('Error cargando datos del dashboard:', error);
      throw error;
    }
  }

  private updateStats(): void {
    // Actualizar estadísticas
    const totalPromociones = this.promociones.length;
    const promocionesVigentes = this.getPromocionesVigentes().length;
    const totalEmpresas = this.empresas.length;
    const totalSucursales = this.sucursales.length;

    // Actualizar elementos del DOM
    this.updateElement('#total-promociones', totalPromociones.toString());
    this.updateElement('#promociones-vigentes', promocionesVigentes.toString());
    this.updateElement('#total-empresas', totalEmpresas.toString());
    this.updateElement('#total-sucursales', totalSucursales.toString());
  }

  private updateElement(selector: string, value: string): void {
    const element = this.container.querySelector(selector);
    if (element) {
      element.textContent = value;
    }
  }

  private getPromocionesVigentes(): PromocionDto[] {
    const ahora = new Date();
    return this.promociones.filter(promocion => {
      const fechaDesde = new Date(promocion.fechaDesde);
      const fechaHasta = new Date(promocion.fechaHasta);
      return ahora >= fechaDesde && ahora <= fechaHasta;
    });
  }

  private renderPromocionesVigentes(): void {
    const container = this.container.querySelector('#promociones-vigentes-list');
    if (!container) return;

    const promocionesVigentes = this.getPromocionesVigentes().slice(0, 3); // Mostrar solo las primeras 3

    if (promocionesVigentes.length === 0) {
      container.innerHTML = `
        <div class="text-center py-4">
          <div class="text-gray-500">
            <div class="text-4xl mb-2">😴</div>
            <p>No hay promociones vigentes</p>
          </div>
        </div>
      `;
      return;
    }

    container.innerHTML = promocionesVigentes.map(promocion => `
      <div class="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
        <div class="flex justify-between items-start">
          <div class="flex-1">
            <h4 class="font-medium text-gray-900">${promocion.nombre}</h4>
            <p class="text-sm text-gray-500">${promocion.denominacion || 'Sin descripción'}</p>
            <div class="mt-2 flex items-center space-x-4">
              <span class="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                ✅ Vigente
              </span>
              <span class="text-xs text-gray-500">📍 ${promocion.sucursal}</span>
            </div>
          </div>
          <div class="text-right">
            <div class="text-sm font-medium text-green-600">$${promocion.precioPromocional}</div>
            <div class="text-xs text-gray-500">Hasta ${promocion.fechaHasta}</div>
          </div>
        </div>
      </div>
    `).join('');
  }

  private renderResumenEmpresas(): void {
    const container = this.container.querySelector('#empresas-resumen');
    if (!container) return;

    if (this.empresas.length === 0) {
      container.innerHTML = `
        <div class="text-center py-4">
          <div class="text-gray-500">
            <div class="text-4xl mb-2">🏢</div>
            <p>No hay empresas registradas</p>
          </div>
        </div>
      `;
      return;
    }

    container.innerHTML = this.empresas.slice(0, 3).map(empresa => {
      const promocionesEmpresa = this.promociones.filter(p =>
        empresa.sucursales?.some(s => s.nombre === p.sucursal)
      );

      return `
        <div class="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
          <div class="flex justify-between items-start">
            <div class="flex-1">
              <h4 class="font-medium text-gray-900">${empresa.nombre}</h4>
              <p class="text-sm text-gray-500">${empresa.razonSocial}</p>
              <div class="mt-2 flex items-center space-x-4">
                <span class="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                  🏪 ${empresa.sucursales?.length || 0} sucursales
                </span>
                <span class="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded-full">
                  🎯 ${promocionesEmpresa.length} promociones
                </span>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  private setupEventListeners(): void {
    // Ver todas las promociones
    const verTodasBtn = this.container.querySelector('#ver-todas-promociones');
    verTodasBtn?.addEventListener('click', () => {
      window.location.hash = '#/promociones';
    });

    // Ver empresas
    const verEmpresasBtn = this.container.querySelector('#ver-empresas');
    verEmpresasBtn?.addEventListener('click', () => {
      window.location.hash = '#/empresas';
    });

    // Crear promoción rápida
    const crearPromocionBtn = this.container.querySelector('#crear-promocion-rapida');
    crearPromocionBtn?.addEventListener('click', () => {
      window.location.hash = '#/promociones/crear';
    });

    // Ver promociones vencidas
    const verVencidasBtn = this.container.querySelector('#ver-promociones-vencidas');
    verVencidasBtn?.addEventListener('click', () => {
      window.location.hash = '#/promociones?estado=vencidas';
    });

    // Gestionar sucursales
    const gestionarSucursalesBtn = this.container.querySelector('#gestionar-sucursales');
    gestionarSucursalesBtn?.addEventListener('click', () => {
      window.location.hash = '#/sucursales';
    });
  }

  // Método para refrescar datos
  async refresh(): Promise<void> {
    try {
      await this.loadData();
      this.updateStats();
      this.renderPromocionesVigentes();
      this.renderResumenEmpresas();
    } catch (error) {
      console.error('Error refrescando dashboard:', error);
      notifications.error('Error al refrescar los datos');
    }
  }
}