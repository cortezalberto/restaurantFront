import { EmpresaDto } from '@/types/empresa';
import { SucursalDto } from '@/types/sucursal';
import { CreatePromocionRequest, TipoPromocion } from '@/types/promocion';
import { empresasService } from '@/services/empresas.service';
import { sucursalesService } from '@/services/sucursales.service';
import { promocionesService } from '@/services/promociones.service';
import { notifications } from '@/components/ui/notification';
import { loadingOverlay } from '@/components/ui/loading';

export class PromocionForm {
  private empresas: EmpresaDto[] = [];
  private sucursales: SucursalDto[] = [];
  private container: HTMLElement;
  private isEditing: boolean = false;
  private editingId?: number;

  constructor(parentElement: HTMLElement) {
    this.container = document.createElement('div');
    this.container.className = 'promocion-form-container max-w-4xl mx-auto p-6';
    this.render();
    parentElement.appendChild(this.container);
    this.init();
  }

  private async init(): Promise<void> {
    try {
      loadingOverlay.show('Cargando formulario...');
      await this.loadEmpresas();
      this.setupEventListeners();
      this.setupValidation();
      loadingOverlay.hide();
    } catch (error) {
      console.error('Error inicializando formulario:', error);
      notifications.error('Error al cargar el formulario');
      loadingOverlay.hide();
    }
  }

  private render(): void {
    this.container.innerHTML = `
      <div class="bg-white p-8 rounded-lg shadow-lg">
        <h2 class="text-2xl font-bold text-gray-900 mb-6">Crear Nueva Promoción</h2>

        <form id="promocion-form" class="space-y-6">
          <!-- Información Básica -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Nombre de la Promoción *</label>
              <input type="text" id="nombre" name="nombre" required
                     class="form-input" placeholder="Ej: Happy Hour Especial">
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Tipo de Promoción *</label>
              <select id="tipoPromocion" name="tipoPromocion" required class="form-input">
                <option value="">Seleccionar tipo</option>
                <option value="PROMOCION1">Promoción Estándar</option>
                <option value="HAPPYHOUR">Happy Hour</option>
                <option value="DESCUENTO">Descuento Especial</option>
              </select>
            </div>
          </div>

          <!-- ⭐ Asignación a Empresa/Sucursal (FUNCIONALIDAD CLAVE) -->
          <div class="bg-gray-50 p-4 rounded-lg">
            <h3 class="text-lg font-medium text-gray-900 mb-4">⭐ Asignación</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Empresa *</label>
                <select id="empresaId" name="empresaId" required class="form-input">
                  <option value="">Seleccionar empresa</option>
                  <!-- Opciones dinámicas -->
                </select>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Sucursal *</label>
                <select id="sucursalId" name="sucursalId" required class="form-input">
                  <option value="">Primero selecciona una empresa</option>
                  <!-- Opciones dinámicas basadas en empresa -->
                </select>
              </div>
            </div>
          </div>

          <!-- Vigencia -->
          <div class="bg-blue-50 p-4 rounded-lg">
            <h3 class="text-lg font-medium text-gray-900 mb-4">📅 Vigencia</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Fecha Desde *</label>
                <input type="date" id="fechaDesde" name="fechaDesde" required class="form-input">
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Fecha Hasta *</label>
                <input type="date" id="fechaHasta" name="fechaHasta" required class="form-input">
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Hora Desde</label>
                <input type="time" id="horaDesde" name="horaDesde" class="form-input" value="00:00">
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Hora Hasta</label>
                <input type="time" id="horaHasta" name="horaHasta" class="form-input" value="23:59">
              </div>
            </div>
          </div>

          <!-- Precios -->
          <div class="bg-green-50 p-4 rounded-lg">
            <h3 class="text-lg font-medium text-gray-900 mb-4">💰 Precios</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Precio de Descuento *</label>
                <input type="number" id="precioDescuento" name="precioDescuento" step="0.01" required
                       class="form-input" placeholder="0.00">
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Precio Promocional *</label>
                <input type="number" id="precioPromocional" name="precioPromocional" step="0.01" required
                       class="form-input" placeholder="0.00">
              </div>
            </div>
          </div>

          <!-- Descripción -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Descripción</label>
            <textarea id="denominacion" name="denominacion" rows="3"
                      class="form-input" placeholder="Descripción detallada de la promoción..."></textarea>
          </div>

          <!-- Botones -->
          <div class="flex justify-end space-x-4">
            <button type="button" id="cancelar-btn" class="btn-secondary">
              Cancelar
            </button>
            <button type="submit" id="submit-btn" class="btn-primary">
              Crear Promoción
            </button>
          </div>
        </form>
      </div>
    `;
  }

  private async loadEmpresas(): Promise<void> {
    try {
      this.empresas = await empresasService.getAll();
      this.populateEmpresasSelect();
    } catch (error) {
      console.error('Error cargando empresas:', error);
      notifications.error('Error al cargar las empresas');
    }
  }

  private populateEmpresasSelect(): void {
    const empresaSelect = this.container.querySelector('#empresaId') as HTMLSelectElement;
    empresaSelect.innerHTML = '<option value="">Seleccionar empresa</option>';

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
      this.populateSucursalesSelect();
    } catch (error) {
      console.error('Error cargando sucursales:', error);
      notifications.error('Error al cargar las sucursales');
    }
  }

  private populateSucursalesSelect(): void {
    const sucursalSelect = this.container.querySelector('#sucursalId') as HTMLSelectElement;
    sucursalSelect.innerHTML = '<option value="">Seleccionar sucursal</option>';

    this.sucursales.forEach(sucursal => {
      const option = document.createElement('option');
      option.value = sucursal.id.toString();
      option.textContent = `${sucursal.nombre} (${sucursal.empresa})`;
      sucursalSelect.appendChild(option);
    });
  }

  private setupEventListeners(): void {
    const form = this.container.querySelector('#promocion-form') as HTMLFormElement;

    // ⭐ Cambio de empresa → cargar sucursales
    const empresaSelect = this.container.querySelector('#empresaId') as HTMLSelectElement;
    empresaSelect.addEventListener('change', async (e) => {
      const empresaId = parseInt((e.target as HTMLSelectElement).value);

      if (empresaId) {
        loadingOverlay.show('Cargando sucursales...');
        await this.loadSucursalesByEmpresa(empresaId);
        loadingOverlay.hide();
      } else {
        const sucursalSelect = this.container.querySelector('#sucursalId') as HTMLSelectElement;
        sucursalSelect.innerHTML = '<option value="">Primero selecciona una empresa</option>';
      }
    });

    // Submit del formulario
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      await this.handleSubmit();
    });

    // Botón cancelar
    const cancelarBtn = this.container.querySelector('#cancelar-btn') as HTMLButtonElement;
    cancelarBtn.addEventListener('click', () => {
      this.resetForm();
      window.location.hash = '#/promociones';
    });

    // Validación en tiempo real de fechas
    const fechaDesde = this.container.querySelector('#fechaDesde') as HTMLInputElement;
    const fechaHasta = this.container.querySelector('#fechaHasta') as HTMLInputElement;

    fechaDesde.addEventListener('change', () => this.validateDateRange());
    fechaHasta.addEventListener('change', () => this.validateDateRange());

    // Establecer fecha mínima como hoy
    const today = new Date().toISOString().split('T')[0];
    fechaDesde.min = today;
    fechaHasta.min = today;
  }

  private setupValidation(): void {
    // Validación de precios en tiempo real
    const precioDescuento = this.container.querySelector('#precioDescuento') as HTMLInputElement;
    const precioPromocional = this.container.querySelector('#precioPromocional') as HTMLInputElement;

    precioDescuento.addEventListener('input', () => this.validatePrices());
    precioPromocional.addEventListener('input', () => this.validatePrices());
  }

  private validateDateRange(): boolean {
    const fechaDesde = this.container.querySelector('#fechaDesde') as HTMLInputElement;
    const fechaHasta = this.container.querySelector('#fechaHasta') as HTMLInputElement;

    if (fechaDesde.value && fechaHasta.value) {
      if (new Date(fechaDesde.value) > new Date(fechaHasta.value)) {
        this.showFieldError(fechaHasta, 'La fecha de fin no puede ser anterior a la fecha de inicio');
        return false;
      } else {
        this.clearFieldError(fechaHasta);
        return true;
      }
    }
    return true;
  }

  private validatePrices(): boolean {
    const precioPromocional = this.container.querySelector('#precioPromocional') as HTMLInputElement;
    const precio = parseFloat(precioPromocional.value);

    if (precio <= 0) {
      this.showFieldError(precioPromocional, 'El precio debe ser mayor a 0');
      return false;
    } else {
      this.clearFieldError(precioPromocional);
      return true;
    }
  }

  private async handleSubmit(): Promise<void> {
    try {
      const form = this.container.querySelector('#promocion-form') as HTMLFormElement;
      const formData = new FormData(form);

      const promocionData: CreatePromocionRequest = {
        nombre: formData.get('nombre') as string,
        denominacion: formData.get('denominacion') as string || '',
        fechaDesde: formData.get('fechaDesde') as string,
        fechaHasta: formData.get('fechaHasta') as string,
        horaDesde: formData.get('horaDesde') as string,
        horaHasta: formData.get('horaHasta') as string,
        precioDescuento: parseFloat(formData.get('precioDescuento') as string),
        precioPromocional: parseFloat(formData.get('precioPromocional') as string),
        tipoPromocion: formData.get('tipoPromocion') as TipoPromocion,
        sucursalId: parseInt(formData.get('sucursalId') as string)
      };

      if (!this.validatePromocion(promocionData)) {
        return;
      }

      loadingOverlay.show(this.isEditing ? 'Actualizando promoción...' : 'Creando promoción...');

      if (this.isEditing && this.editingId) {
        const promocionActualizada = await promocionesService.update(this.editingId, promocionData);
        notifications.success(`Promoción "${promocionActualizada.nombre}" actualizada exitosamente`);
      } else {
        const nuevaPromocion = await promocionesService.create(promocionData);
        notifications.success(`Promoción "${nuevaPromocion.nombre}" creada exitosamente`);
      }

      loadingOverlay.hide();
      this.resetForm();

      // Redirigir a la lista de promociones
      setTimeout(() => {
        window.location.hash = '#/promociones';
      }, 1500);

    } catch (error) {
      console.error('Error procesando promoción:', error);
      notifications.error('Error al procesar la promoción');
      loadingOverlay.hide();
    }
  }

  private validatePromocion(promocion: CreatePromocionRequest): boolean {
    // Validaciones básicas
    if (!promocion.nombre?.trim()) {
      notifications.error('El nombre es requerido');
      return false;
    }

    if (!promocion.sucursalId) {
      notifications.error('Debe seleccionar una sucursal');
      return false;
    }

    if (new Date(promocion.fechaDesde) > new Date(promocion.fechaHasta)) {
      notifications.error('La fecha de inicio no puede ser mayor a la fecha de fin');
      return false;
    }

    if (promocion.precioPromocional <= 0) {
      notifications.error('El precio promocional debe ser mayor a 0');
      return false;
    }

    return true;
  }

  // ⭐ MÉTODO PARA EDITAR PROMOCIÓN EXISTENTE
  async loadForEdit(promocionId: number): Promise<void> {
    try {
      loadingOverlay.show('Cargando promoción...');

      const promocion = await promocionesService.getById(promocionId);
      this.isEditing = true;
      this.editingId = promocionId;

      // Llenar el formulario con los datos existentes
      (this.container.querySelector('#nombre') as HTMLInputElement).value = promocion.nombre;
      (this.container.querySelector('#denominacion') as HTMLTextAreaElement).value = promocion.denominacion;
      (this.container.querySelector('#fechaDesde') as HTMLInputElement).value = promocion.fechaDesde;
      (this.container.querySelector('#fechaHasta') as HTMLInputElement).value = promocion.fechaHasta;
      (this.container.querySelector('#horaDesde') as HTMLInputElement).value = promocion.horaDesde;
      (this.container.querySelector('#horaHasta') as HTMLInputElement).value = promocion.horaHasta;
      (this.container.querySelector('#precioDescuento') as HTMLInputElement).value = promocion.precioDescuento.toString();
      (this.container.querySelector('#precioPromocional') as HTMLInputElement).value = promocion.precioPromocional.toString();
      (this.container.querySelector('#tipoPromocion') as HTMLSelectElement).value = promocion.tipoPromocion;

      // Actualizar título
      const titulo = this.container.querySelector('h2');
      if (titulo) titulo.textContent = `Editar Promoción: ${promocion.nombre}`;

      // Actualizar botón
      const submitBtn = this.container.querySelector('#submit-btn');
      if (submitBtn) submitBtn.textContent = 'Actualizar Promoción';

      loadingOverlay.hide();

    } catch (error) {
      console.error('Error cargando promoción para editar:', error);
      notifications.error('Error al cargar la promoción');
      loadingOverlay.hide();
    }
  }

  private resetForm(): void {
    const form = this.container.querySelector('#promocion-form') as HTMLFormElement;
    form.reset();
    this.isEditing = false;
    this.editingId = undefined;

    const sucursalSelect = this.container.querySelector('#sucursalId') as HTMLSelectElement;
    sucursalSelect.innerHTML = '<option value="">Primero selecciona una empresa</option>';

    // Restaurar título y botón
    const titulo = this.container.querySelector('h2');
    if (titulo) titulo.textContent = 'Crear Nueva Promoción';

    const submitBtn = this.container.querySelector('#submit-btn');
    if (submitBtn) submitBtn.textContent = 'Crear Promoción';
  }

  private showFieldError(field: HTMLElement, message: string): void {
    field.classList.add('border-red-500');

    let errorDiv = field.parentElement?.querySelector('.field-error');
    if (!errorDiv) {
      errorDiv = document.createElement('div');
      errorDiv.className = 'field-error text-red-500 text-sm mt-1';
      field.parentElement?.appendChild(errorDiv);
    }
    errorDiv.textContent = message;
  }

  private clearFieldError(field: HTMLElement): void {
    field.classList.remove('border-red-500');
    const errorDiv = field.parentElement?.querySelector('.field-error');
    if (errorDiv) {
      errorDiv.remove();
    }
  }
}