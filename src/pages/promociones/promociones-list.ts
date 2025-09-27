import { PromocionDto } from '@/types/promocion';
import { EmpresaDto } from '@/types/empresa';
import { SucursalDto } from '@/types/sucursal';
import { promocionesService } from '@/services/promociones.service';
import { empresasService } from '@/services/empresas.service';
import { sucursalesService } from '@/services/sucursales.service';
import { notifications } from '@/components/ui/notification';
import { loadingOverlay, LoadingState } from '@/components/ui/loading';

export class PromocionesListPage {
  private promociones: PromocionDto[] = [];
  private promocionesOriginales: PromocionDto[] = [];
  private empresas: EmpresaDto[] = [];
  private sucursales: SucursalDto[] = [];
  private container: HTMLElement;

  private filtros = {
    empresaId: null as number | null,
    sucursalId: null as number | null,
    estado: 'todas' as 'todas' | 'vigente' | 'vencidas' | 'futuras',
    tipo: null as string | null
  };

  constructor(parentElement: HTMLElement) {
    this.container = document.createElement('div');
    this.container.className = 'promociones-container max-w-7xl mx-auto p-6';
    this.render();
    parentElement.appendChild(this.container);
    this.init();
  }

  private render(): void {
    this.container.innerHTML = `
      <!-- ⭐ Filtros por Empresa/Sucursal -->
      <div class="filters-section bg-white p-6 rounded-lg shadow mb-6">
        <h3 class="text-lg font-semibold mb-4">🔍 Filtrar Promociones</h3>
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <!-- Selector de Empresa -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Empresa</label>
            <select id="empresa-select" class="form-input">
              <option value="">Todas las empresas</option>
              <!-- Opciones dinámicas -->
            </select>
          </div>

          <!-- Selector de Sucursal -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Sucursal</label>
            <select id="sucursal-select" class="form-input">
              <option value="">Todas las sucursales</option>
              <!-- Opciones dinámicas basadas en empresa seleccionada -->
            </select>
          </div>

          <!-- Filtro de Estado -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Estado</label>
            <select id="estado-select" class="form-input">
              <option value="todas">Todas</option>
              <option value="vigente">Vigentes ✅</option>
              <option value="vencidas">Vencidas ❌</option>
              <option value="futuras">Futuras 🔮</option>
            </select>
          </div>

          <!-- Filtro de Tipo -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Tipo</label>
            <select id="tipo-select" class="form-input">
              <option value="">Todos los tipos</option>
              <option value="PROMOCION1">Promoción Estándar</option>
              <option value="HAPPYHOUR">Happy Hour</option>
              <option value="DESCUENTO">Descuento Especial</option>
            </select>
          </div>
        </div>

        <!-- Botones de acción -->
        <div class="mt-4 flex justify-between">
          <button id="limpiar-filtros-btn" class="btn-secondary">
            🗑️ Limpiar Filtros
          </button>
          <div class="space-x-2">
            <button id="aplicar-filtros-btn" class="btn-primary">
              🔍 Aplicar Filtros
            </button>
          </div>
        </div>
      </div>

      <!-- Header con botón crear -->
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-2xl font-bold text-gray-900">📋 Promociones</h2>
        <div class="flex gap-2">
          <button id="ver-vigentes-btn" class="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
            ✅ Ver Solo Vigentes
          </button>
          <button id="crear-promocion-btn" class="btn-primary">
            ➕ Nueva Promoción
          </button>
        </div>
      </div>

      <!-- ⭐ Tabla de Promociones con Estado Dinámico -->
      <div class="bg-white rounded-lg shadow overflow-hidden">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Promoción
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Empresa / Sucursal
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Vigencia
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Precios
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Estado
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody id="promociones-table-body" class="bg-white divide-y divide-gray-200">
            <!-- Contenido dinámico -->
          </tbody>
        </table>

        <!-- Loading state -->
        <div id="loading-state" class="hidden p-8 text-center">
          <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <p class="mt-2 text-gray-600">Cargando promociones...</p>
        </div>

        <!-- Empty state -->
        <div id="empty-state" class="hidden p-8 text-center">
          <div class="text-gray-500">
            <svg class="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
              <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
            </svg>
            <h3 class="mt-2 text-sm font-medium text-gray-900">No hay promociones</h3>
            <p class="mt-1 text-sm text-gray-500">Comienza creando tu primera promoción.</p>
            <div class="mt-6">
              <button id="crear-primera-promocion-btn" class="btn-primary">
                ➕ Crear primera promoción
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  private async init(): Promise<void> {
    this.showLoading(true);
    try {
      await this.loadData();
      this.setupEventListeners();
      await this.renderPromociones();
    } catch (error) {
      console.error('Error inicializando lista:', error);
      notifications.error('Error al cargar los datos');
    } finally {
      this.showLoading(false);
    }
  }

  private async loadData(): Promise<void> {
    try {
      // Cargar datos en paralelo para mejor performance
      const [promociones, empresas] = await Promise.all([
        promocionesService.getAll(),
        empresasService.getAll()
      ]);

      this.promociones = promociones;
      this.promocionesOriginales = [...promociones]; // Copia para filtros
      this.empresas = empresas;

      this.populateEmpresasFilter();
    } catch (error) {
      console.error('Error cargando datos:', error);
      throw error;
    }
  }

  private populateEmpresasFilter(): void {
    const empresaSelect = this.container.querySelector('#empresa-select') as HTMLSelectElement;
    empresaSelect.innerHTML = '<option value="">Todas las empresas</option>';

    this.empresas.forEach(empresa => {
      const option = document.createElement('option');
      option.value = empresa.id.toString();
      option.textContent = empresa.nombre;
      empresaSelect.appendChild(option);
    });
  }

  // ⭐ MÉTODO CLAVE: Cargar sucursales por empresa
  private async loadSucursalesByEmpresa(empresaId: number): Promise<void> {
    try {
      this.sucursales = await sucursalesService.getByEmpresa(empresaId);
      this.populateSucursalesFilter();
    } catch (error) {
      console.error('Error cargando sucursales:', error);
      notifications.error('Error al cargar las sucursales');
    }
  }

  private populateSucursalesFilter(): void {
    const sucursalSelect = this.container.querySelector('#sucursal-select') as HTMLSelectElement;
    sucursalSelect.innerHTML = '<option value="">Todas las sucursales</option>';

    this.sucursales.forEach(sucursal => {
      const option = document.createElement('option');
      option.value = sucursal.id.toString();
      option.textContent = sucursal.nombre;
      sucursalSelect.appendChild(option);
    });
  }

  private setupEventListeners(): void {
    // ⭐ Filtro por empresa (dinámico)
    const empresaSelect = this.container.querySelector('#empresa-select') as HTMLSelectElement;
    empresaSelect.addEventListener('change', async (e) => {
      const empresaId = parseInt((e.target as HTMLSelectElement).value);
      this.filtros.empresaId = empresaId || null;

      if (empresaId) {
        await this.loadSucursalesByEmpresa(empresaId);
      } else {
        const sucursalSelect = this.container.querySelector('#sucursal-select') as HTMLSelectElement;
        sucursalSelect.innerHTML = '<option value="">Todas las sucursales</option>';
        this.filtros.sucursalId = null;
      }

      // Auto aplicar filtros al cambiar empresa
      await this.aplicarFiltros();
    });

    // ⭐ Filtro por sucursal
    const sucursalSelect = this.container.querySelector('#sucursal-select') as HTMLSelectElement;
    sucursalSelect.addEventListener('change', async (e) => {
      const sucursalId = parseInt((e.target as HTMLSelectElement).value);
      this.filtros.sucursalId = sucursalId || null;
      await this.aplicarFiltros();
    });

    // Filtro por estado
    const estadoSelect = this.container.querySelector('#estado-select') as HTMLSelectElement;
    estadoSelect.addEventListener('change', async (e) => {
      this.filtros.estado = (e.target as HTMLSelectElement).value as any;
      await this.aplicarFiltros();
    });

    // Filtro por tipo
    const tipoSelect = this.container.querySelector('#tipo-select') as HTMLSelectElement;
    tipoSelect.addEventListener('change', async (e) => {
      const tipo = (e.target as HTMLSelectElement).value;
      this.filtros.tipo = tipo || null;
      await this.aplicarFiltros();
    });

    // Botones de acción
    const aplicarBtn = this.container.querySelector('#aplicar-filtros-btn') as HTMLButtonElement;
    aplicarBtn.addEventListener('click', () => this.aplicarFiltros());

    const limpiarBtn = this.container.querySelector('#limpiar-filtros-btn') as HTMLButtonElement;
    limpiarBtn.addEventListener('click', () => this.limpiarFiltros());

    const crearBtn = this.container.querySelector('#crear-promocion-btn') as HTMLButtonElement;
    const crearPrimeraBtn = this.container.querySelector('#crear-primera-promocion-btn') as HTMLButtonElement;

    [crearBtn, crearPrimeraBtn].forEach(btn => {
      if (btn) {
        btn.addEventListener('click', () => {
          window.location.hash = '#/promociones/crear';
        });
      }
    });

    // ⭐ Ver solo vigentes (funcionalidad especial)
    const verVigentesBtn = this.container.querySelector('#ver-vigentes-btn') as HTMLButtonElement;
    verVigentesBtn.addEventListener('click', async () => {
      try {
        this.showLoading(true);
        this.promociones = await promocionesService.getVigentes();
        await this.renderPromociones();
        this.showLoading(false);

        // Actualizar botón para mostrar estado
        verVigentesBtn.innerHTML = '📋 Mostrar Todas';
        verVigentesBtn.onclick = () => this.mostrarTodas();
      } catch (error) {
        console.error('Error cargando promociones vigentes:', error);
        notifications.error('Error al cargar promociones vigentes');
        this.showLoading(false);
      }
    });
  }

  // ⭐ MÉTODO PRINCIPAL: Aplicar filtros inteligentes
  private async aplicarFiltros(): Promise<void> {
    try {
      this.showLoading(true);
      let promocionesFiltradas: PromocionDto[];

      // Filtrar por sucursal específica
      if (this.filtros.sucursalId) {
        promocionesFiltradas = await promocionesService.getBySucursal(this.filtros.sucursalId);
      }
      // Filtrar por empresa (todas sus sucursales)
      else if (this.filtros.empresaId) {
        promocionesFiltradas = await promocionesService.getByEmpresa(this.filtros.empresaId);
      }
      // Sin filtro de empresa/sucursal
      else {
        promocionesFiltradas = [...this.promocionesOriginales];
      }

      // Aplicar filtros adicionales
      if (this.filtros.tipo) {
        promocionesFiltradas = promocionesFiltradas.filter(p => p.tipoPromocion === this.filtros.tipo);
      }

      // Filtrar por estado (vigencia)
      if (this.filtros.estado !== 'todas') {
        promocionesFiltradas = this.filtrarPorEstado(promocionesFiltradas, this.filtros.estado);
      }

      this.promociones = promocionesFiltradas;
      await this.renderPromociones();
      this.showLoading(false);

    } catch (error) {
      console.error('Error aplicando filtros:', error);
      notifications.error('Error al aplicar filtros');
      this.showLoading(false);
    }
  }

  private filtrarPorEstado(promociones: PromocionDto[], estado: string): PromocionDto[] {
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

  private limpiarFiltros(): void {
    // Resetear filtros
    this.filtros = {
      empresaId: null,
      sucursalId: null,
      estado: 'todas',
      tipo: null
    };

    // Resetear selectores
    (this.container.querySelector('#empresa-select') as HTMLSelectElement).value = '';
    (this.container.querySelector('#sucursal-select') as HTMLSelectElement).value = '';
    (this.container.querySelector('#estado-select') as HTMLSelectElement).value = 'todas';
    (this.container.querySelector('#tipo-select') as HTMLSelectElement).value = '';

    // Restaurar sucursales
    const sucursalSelect = this.container.querySelector('#sucursal-select') as HTMLSelectElement;
    sucursalSelect.innerHTML = '<option value="">Todas las sucursales</option>';

    // Mostrar todas las promociones
    this.promociones = [...this.promocionesOriginales];
    this.renderPromociones();
  }

  private async mostrarTodas(): Promise<void> {
    try {
      this.showLoading(true);
      this.promociones = await promocionesService.getAll();
      this.promocionesOriginales = [...this.promociones];
      await this.renderPromociones();
      this.showLoading(false);

      // Restaurar botón
      const verVigentesBtn = this.container.querySelector('#ver-vigentes-btn') as HTMLButtonElement;
      verVigentesBtn.innerHTML = '✅ Ver Solo Vigentes';
      verVigentesBtn.onclick = async () => await this.aplicarFiltros();
    } catch (error) {
      console.error('Error cargando todas las promociones:', error);
      notifications.error('Error al cargar promociones');
      this.showLoading(false);
    }
  }

  private async renderPromociones(): Promise<void> {
    const tableBody = this.container.querySelector('#promociones-table-body') as HTMLTableSectionElement;
    const emptyState = this.container.querySelector('#empty-state') as HTMLElement;

    if (this.promociones.length === 0) {
      tableBody.innerHTML = '';
      emptyState.classList.remove('hidden');
      return;
    }

    emptyState.classList.add('hidden');
    tableBody.innerHTML = this.promociones.map(promocion => this.renderPromocionRow(promocion)).join('');

    // Configurar event listeners para los botones de acción
    this.setupRowActions();
  }

  // ⭐ RENDERIZADO CON BADGES DINÁMICOS
  private renderPromocionRow(promocion: PromocionDto): string {
    const estadoBadge = this.getEstadoBadge(promocion);
    const tipoBadge = this.getTipoBadge(promocion.tipoPromocion);
    const empresa = this.empresas.find(e => e.sucursales?.some(s => s.nombre === promocion.sucursal));

    return `
      <tr class="hover:bg-gray-50 transition-colors">
        <td class="px-6 py-4 whitespace-nowrap">
          <div>
            <div class="text-sm font-medium text-gray-900">${promocion.nombre}</div>
            <div class="text-sm text-gray-500">${promocion.denominacion || 'Sin descripción'}</div>
            <div class="mt-1">${tipoBadge}</div>
          </div>
        </td>
        <td class="px-6 py-4 whitespace-nowrap">
          <div class="text-sm text-gray-900">${empresa?.nombre || 'N/A'}</div>
          <div class="text-sm text-gray-500">📍 ${promocion.sucursal}</div>
        </td>
        <td class="px-6 py-4 whitespace-nowrap">
          <div class="text-sm text-gray-900">📅 ${promocion.fechaDesde} - ${promocion.fechaHasta}</div>
          <div class="text-sm text-gray-500">🕐 ${promocion.horaDesde} - ${promocion.horaHasta}</div>
        </td>
        <td class="px-6 py-4 whitespace-nowrap">
          <div class="text-sm text-gray-900">💸 Descuento: $${promocion.precioDescuento}</div>
          <div class="text-sm font-medium text-green-600">💰 Final: $${promocion.precioPromocional}</div>
        </td>
        <td class="px-6 py-4 whitespace-nowrap">
          ${estadoBadge}
        </td>
        <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
          <div class="flex gap-2">
            <button class="text-blue-600 hover:text-blue-900 transition-colors view-btn" data-id="${promocion.id}">
              👁️ Ver
            </button>
            <button class="text-indigo-600 hover:text-indigo-900 transition-colors edit-btn" data-id="${promocion.id}">
              ✏️ Editar
            </button>
            <button class="text-red-600 hover:text-red-900 transition-colors delete-btn" data-id="${promocion.id}">
              🗑️ Eliminar
            </button>
          </div>
        </td>
      </tr>
    `;
  }

  private setupRowActions(): void {
    // Botones de ver
    this.container.querySelectorAll('.view-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = parseInt((e.target as HTMLElement).getAttribute('data-id') || '0');
        window.location.hash = `#/promociones/${id}`;
      });
    });

    // Botones de editar
    this.container.querySelectorAll('.edit-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = parseInt((e.target as HTMLElement).getAttribute('data-id') || '0');
        window.location.hash = `#/promociones/editar/${id}`;
      });
    });

    // Botones de eliminar
    this.container.querySelectorAll('.delete-btn').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        const id = parseInt((e.target as HTMLElement).getAttribute('data-id') || '0');
        await this.eliminarPromocion(id);
      });
    });
  }

  private async eliminarPromocion(id: number): Promise<void> {
    const promocion = this.promociones.find(p => p.id === id);
    if (!promocion) return;

    if (confirm(`¿Estás seguro de que deseas eliminar la promoción "${promocion.nombre}"?`)) {
      try {
        loadingOverlay.show('Eliminando promoción...');
        await promocionesService.delete(id);
        notifications.success('Promoción eliminada exitosamente');

        // Recargar datos
        await this.loadData();
        await this.renderPromociones();
        loadingOverlay.hide();
      } catch (error) {
        console.error('Error eliminando promoción:', error);
        notifications.error('Error al eliminar la promoción');
        loadingOverlay.hide();
      }
    }
  }

  // ⭐ BADGES DINÁMICOS CON ESTADO EN TIEMPO REAL
  private getEstadoBadge(promocion: PromocionDto): string {
    const ahora = new Date();
    const fechaDesde = new Date(promocion.fechaDesde);
    const fechaHasta = new Date(promocion.fechaHasta);

    if (ahora >= fechaDesde && ahora <= fechaHasta) {
      return '<span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">✅ Vigente</span>';
    } else if (ahora < fechaDesde) {
      return '<span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">🔮 Futura</span>';
    } else if (ahora > fechaHasta) {
      return '<span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-800">❌ Vencida</span>';
    }

    return '<span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-800">⏸️ Inactiva</span>';
  }

  private getTipoBadge(tipo: string): string {
    const colores = {
      'PROMOCION1': 'bg-purple-100 text-purple-800',
      'HAPPYHOUR': 'bg-orange-100 text-orange-800',
      'DESCUENTO': 'bg-yellow-100 text-yellow-800'
    };

    const iconos = {
      'PROMOCION1': '🎯',
      'HAPPYHOUR': '🍻',
      'DESCUENTO': '💸'
    };

    const color = colores[tipo as keyof typeof colores] || 'bg-gray-100 text-gray-800';
    const icono = iconos[tipo as keyof typeof iconos] || '📋';

    return `<span class="inline-flex px-2 py-1 text-xs font-medium rounded-full ${color}">${icono} ${tipo}</span>`;
  }

  private showLoading(show: boolean): void {
    const loadingState = this.container.querySelector('#loading-state') as HTMLElement;
    const tableBody = this.container.querySelector('#promociones-table-body') as HTMLElement;

    if (show) {
      loadingState.classList.remove('hidden');
      tableBody.innerHTML = LoadingState.createTableLoader();
    } else {
      loadingState.classList.add('hidden');
    }
  }
}