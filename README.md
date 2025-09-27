# 🏪 Dashboard Restaurante - Sistema de Gestión de Promociones

> **Dashboard educativo completo para gestión de restaurante**
> Stack: HTML5, CSS3, Tailwind CSS, TypeScript, Vite

## 📋 Descripción del Proyecto

Dashboard administrativo educativo para gestión de restaurante con funcionalidad principal centrada en **Promociones por Empresa/Sucursal**. Proyecto desarrollado con tecnologías web fundamentales sin frameworks complejos.

### ⭐ Funcionalidad Principal: Empresa → Sucursal → Promoción

```
TechFood Solutions (Empresa)
├── Sucursal Centro
│   ├── Promoción: "Happy Hour Centro"
│   ├── Promoción: "2x1 Pizzas Martes"
│   └── Promoción: "Descuento Estudiantes"
└── Sucursal Norte
    ├── Promoción: "Combo Familiar Norte"
    ├── Promoción: "Lunes Sin IVA"
    └── Promoción: "Promo Delivery Gratis"
```

## 🚀 Inicio Rápido

### Prerrequisitos

1. **Backend corriendo en `http://localhost:8080`**
   - Swagger UI: `http://localhost:8080/swagger-ui.html`
   - H2 Console: `http://localhost:8080/h2-console`

2. **Node.js** (versión 18+)

### Instalación

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm run dev

# 3. Abrir navegador en http://localhost:3000
```

### Comandos Disponibles

```bash
npm run dev      # Servidor de desarrollo
npm run build    # Build para producción
npm run preview  # Preview del build
npm run lint     # Linting del código
```

## 🏗️ Arquitectura del Proyecto

### Stack Tecnológico

- ✅ **HTML5** - Estructura semántica y moderna
- ✅ **CSS3 + Tailwind** - Estilos utilitarios para desarrollo rápido
- ✅ **TypeScript** - Tipado estático y mejor desarrollo
- ✅ **Vite** - Build tool moderno y rápido
- ✅ **Axios** - Cliente HTTP para API
- ✅ **Day.js** - Manejo de fechas

### Estructura de Directorios

```
src/
├── types/                 # Definiciones TypeScript
│   ├── api.ts
│   ├── empresa.ts
│   ├── sucursal.ts
│   └── promocion.ts       # ⭐ TIPOS PRINCIPALES
├── services/              # Servicios API
│   ├── api-client.ts
│   ├── empresas.service.ts
│   ├── sucursales.service.ts
│   └── promociones.service.ts  # ⭐ SERVICIO PRINCIPAL
├── components/            # Componentes reutilizables
│   ├── layout/
│   ├── forms/
│   │   └── promocion-form.ts   # ⭐ FORMULARIO PRINCIPAL
│   └── ui/
├── pages/                 # Páginas del dashboard
│   ├── dashboard/
│   └── promociones/       # ⭐ MÓDULO PRINCIPAL
└── utils/                 # Utilidades
```

## 🎯 Funcionalidades Principales

### ⭐ 1. Gestión de Promociones (Funcionalidad Central)

- **Crear promociones** asignadas a sucursales específicas
- **Filtrar promociones** por empresa y sucursal dinámicamente
- **Estados en tiempo real**: Vigente, Vencida, Futura
- **CRUD completo** con validaciones

### 📊 2. Dashboard Principal

- **Estadísticas** en tiempo real
- **Promociones vigentes** destacadas
- **Resumen por empresa** con métricas
- **Acciones rápidas** para gestión

### 🔍 3. Sistema de Filtros Dinámicos

- **Por empresa** → carga automática de sucursales
- **Por sucursal** → promociones específicas
- **Por estado** → vigente/vencida/futura
- **Por tipo** → diferentes categorías de promoción

## 📡 Integración con API Backend

### Endpoints Principales

```typescript
// Empresas
GET    /api/v1/empresas
POST   /api/v1/empresas
GET    /api/v1/empresas/{id}
PUT    /api/v1/empresas/{id}
DELETE /api/v1/empresas/{id}

// Sucursales (por empresa)
GET    /api/v1/sucursales/buscar-por-empresa?empresaId={id}

// ⭐ Promociones (Funcionalidad Principal)
GET    /api/v1/promociones
POST   /api/v1/promociones
GET    /api/v1/promociones/{id}
PUT    /api/v1/promociones/{id}
DELETE /api/v1/promociones/{id}
GET    /api/v1/promociones/buscar-por-sucursal?sucursalId={id}
GET    /api/v1/promociones/vigentes
```

### Configuración de API

```typescript
// src/services/api-client.ts
const API_BASE_URL = 'http://localhost:8080/api/v1';

// Interceptores configurados para:
// - Logging automático de requests
// - Manejo de errores 401, 404, 500
// - Timeouts y reintentos
```

## 🎨 Componentes Principales

### 1. PromocionForm (Formulario Principal)

```typescript
// Funcionalidades:
// ✅ Selección dinámica Empresa → Sucursal
// ✅ Validación de fechas y precios
// ✅ Creación y edición de promociones
// ✅ Integración con API backend
```

### 2. PromocionesListPage (Lista con Filtros)

```typescript
// Funcionalidades:
// ✅ Filtros dinámicos inteligentes
// ✅ Estados en tiempo real
// ✅ Acciones CRUD completas
// ✅ Paginación y búsqueda
```

### 3. DashboardPage (Panel Principal)

```typescript
// Funcionalidades:
// ✅ Métricas en tiempo real
// ✅ Promociones vigentes destacadas
// ✅ Resumen por empresa
// ✅ Acciones rápidas
```

## 🔧 Desarrollo y Testing

### Verificación de Conexión API

```typescript
// Verificar que el backend esté corriendo
await window.debug.checkApi();

// Logs en consola para debugging
// 🚀 GET /api/v1/empresas
// ✅ 200 /api/v1/empresas
```

### Estado de Promociones en Tiempo Real

```typescript
// Las promociones se evalúan dinámicamente:
const ahora = new Date();
const fechaDesde = new Date(promocion.fechaDesde);
const fechaHasta = new Date(promocion.fechaHasta);

// ✅ Vigente: ahora >= fechaDesde && ahora <= fechaHasta
// 🔮 Futura: ahora < fechaDesde
// ❌ Vencida: ahora > fechaHasta
```

### Flujo de Trabajo Completo

```typescript
// 1. Usuario selecciona empresa
→ Carga automática de sucursales de esa empresa

// 2. Usuario selecciona sucursal
→ Filtra promociones específicas de esa sucursal

// 3. Usuario crea promoción
→ Se asigna automáticamente a la sucursal seleccionada

// 4. Sistema evalúa estado
→ Muestra badge dinámico según fechas actuales
```

## 📚 Conceptos Educativos

### Tecnologías Web Fundamentales

- ✅ **Manipulación del DOM** - Sin bibliotecas de UI
- ✅ **TypeScript** - Tipado estático y interfaces
- ✅ **CSS Moderno** - Flexbox, Grid, Tailwind
- ✅ **Fetch/Axios** - Comunicación con APIs
- ✅ **Módulos ES6** - Importación y exportación

### Patrones de Diseño

- ✅ **Separación de Responsabilidades** - Services, Components, Types
- ✅ **Programación Orientada a Objetos** - Classes y Encapsulación
- ✅ **Observer Pattern** - Para notificaciones
- ✅ **Strategy Pattern** - Para diferentes tipos de filtros

### Arquitectura Frontend

- ✅ **Routing SPA** - Sistema de rutas simple pero funcional
- ✅ **Estado Local** - Gestión de estado en componentes
- ✅ **Comunicación HTTP** - Con interceptores y manejo de errores
- ✅ **Validación de Formularios** - Client-side y server-side

## 🚨 Troubleshooting

### API No Conecta

```bash
# Verificar que el backend esté corriendo
curl http://localhost:8080/api/v1/empresas

# Verificar proxy en vite.config.ts
proxy: {
  '/api': {
    target: 'http://localhost:8080',
    changeOrigin: true
  }
}
```

### Errores de TypeScript

```bash
# Verificar configuración
npx tsc --noEmit

# Verificar paths en tsconfig.json
"paths": {
  "@/*": ["./src/*"]
}
```

### Problemas de Styling

```bash
# Verificar Tailwind
npm run build
# Verificar que las clases se estén aplicando

# Purge configurado correctamente en tailwind.config.js
content: ["./index.html", "./src/**/*.{js,ts,html}"]
```

## 🎯 Casos de Uso Principales

### 1. Crear Promoción para Sucursal Específica

```
Usuario → Promociones → Crear
1. Selecciona "TechFood Solutions"
2. Sistema carga sucursales automáticamente
3. Selecciona "Sucursal Centro"
4. Completa datos de promoción
5. Sistema asigna promoción a esa sucursal
```

### 2. Filtrar Promociones por Empresa

```
Usuario → Promociones → Filtros
1. Selecciona "TechFood Solutions"
2. Sistema muestra promociones de TODAS las sucursales de esa empresa
3. Puede refinar por sucursal específica
4. Estados calculados en tiempo real
```

### 3. Ver Solo Promociones Vigentes

```
Usuario → Promociones → "Ver Solo Vigentes"
1. Sistema consulta endpoint /vigentes
2. Muestra solo promociones activas HOY
3. Estados calculados dinámicamente
```

## 🏆 Características Destacadas

### ⭐ Sistema de Filtros Inteligente

- **Carga dinámica**: Empresa → Sucursales automático
- **Filtros combinados**: Empresa + Estado + Tipo
- **Performance optimizada**: Requests en paralelo

### ⭐ Estados en Tiempo Real

- **Cálculo dinámico**: Basado en fecha/hora actual
- **Badges visuales**: ✅ Vigente, 🔮 Futura, ❌ Vencida
- **Actualización automática**: Sin refresh manual

### ⭐ Experiencia de Usuario

- **Feedback visual**: Loading states, notificaciones
- **Responsive design**: Móvil, tablet, desktop
- **Navegación intuitiva**: Breadcrumbs y botones claros

---

## 📞 Soporte

Para soporte o consultas sobre el proyecto:

1. **Revisar logs** en consola del navegador
2. **Verificar API** con herramientas de debug
3. **Comprobar configuración** de backend

---

> **Dashboard desarrollado con fines educativos**
> Enfoque en tecnologías web fundamentales y buenas prácticas de desarrollo frontend.