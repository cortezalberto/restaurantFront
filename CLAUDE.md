# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **Restaurant Management Dashboard** built as an educational TypeScript project focusing on promotion management. The core functionality revolves around the **Empresa → Sucursal → Promoción** hierarchy where companies have branches (sucursales) and each branch can have multiple promotions.

**Key Architecture Principle**: This is a vanilla TypeScript SPA without complex frameworks, emphasizing fundamental web technologies and clean architecture patterns.

## Development Commands

```bash
# Development server (runs on port 3000)
npm run dev

# Production build
npm run build

# Preview production build
npm run preview

# Type checking (TypeScript)
npm run type-check

# Linting with auto-fix
npm run lint
```

## Backend Dependency

**Critical**: This frontend requires a Spring Boot backend running on `http://localhost:8080` with the following endpoints:
- Swagger UI: `http://localhost:8080/swagger-ui.html`
- H2 Console: `http://localhost:8080/h2-console`
- API Base: `http://localhost:8080/api/v1`

The Vite dev server proxies `/api` requests to the backend automatically.

## Core Architecture

### Service Layer Pattern
All API communication follows a service-based architecture:

- **`api-client.ts`**: Centralized Axios instance with interceptors for logging, auth tokens, and error handling
- **Service classes**: Each entity has its own service (e.g., `promociones.service.ts`, `empresas.service.ts`) implementing CRUD operations
- **TypeScript interfaces**: Strongly typed DTOs and request objects in `/types`

### Key Service Relationship
```typescript
// Core flow: When user selects an empresa, load its sucursales
const sucursales = await sucursalesService.getByEmpresa(empresaId);
// Then create/filter promociones for specific sucursal
const promociones = await promocionesService.getBySucursal(sucursalId);
```

### Component Architecture
- **Class-based components**: Each component is a TypeScript class that manipulates DOM directly
- **No virtual DOM**: Components handle their own DOM lifecycle and event listeners
- **Composition over inheritance**: Components are composed together rather than extending base classes

### Routing System
Uses a custom hash-based SPA router (`SimpleRouter`) in `/router/router.ts`:
- Routes are registered in `main.ts` with path patterns
- Supports parameter extraction (e.g., `/promociones/:id`)
- No external routing library dependencies

### State Management
- **Local component state**: Each component manages its own state
- **No global state store**: Data flows through service calls and component composition
- **Real-time calculations**: Promotion status (vigente/vencida/futura) calculated client-side based on current date

## Key Business Logic

### Promotion Status Calculation
Promotions have real-time status based on current date/time:
```typescript
// Implemented in multiple places - keep logic consistent
const ahora = new Date();
const fechaDesde = new Date(promocion.fechaDesde);
const fechaHasta = new Date(promocion.fechaHasta);

if (ahora >= fechaDesde && ahora <= fechaHasta) return 'vigente';
if (ahora < fechaDesde) return 'futura';
if (ahora > fechaHasta) return 'vencida';
```

### Dynamic Filtering System
The promotion list implements intelligent filtering:
1. **Empresa selection** → auto-loads that empresa's sucursales
2. **Sucursal selection** → filters promotions for that specific sucursal
3. **Combined with estado/tipo filters** for precise searches

### Form Validation Pattern
Forms use real-time validation with visual feedback:
- Field-level validation on input events
- Cross-field validation (e.g., date ranges)
- Visual error states with Tailwind CSS classes
- Custom error message injection

## Styling and UI

### Tailwind CSS Integration
- **Utility-first approach**: All styling uses Tailwind utilities
- **Component classes**: Defined in `style.css` for commonly used patterns
- **Responsive design**: Mobile-first with breakpoint modifiers
- **Custom color palette**: Extended Tailwind config with project-specific colors

### UI Component System
- **Notification system**: Global toast notifications via `notifications` singleton
- **Loading states**: Centralized loading patterns and spinners
- **Modal system**: Reusable modal components for forms and confirmations

## Development Patterns

### Error Handling Strategy
- **Service level**: API errors caught and transformed to user-friendly messages
- **Component level**: Loading states and error boundaries for UI feedback
- **Global handlers**: Unhandled promise rejections and errors logged to console

### TypeScript Usage
- **Strict mode enabled**: Full type safety with strict TypeScript configuration
- **Interface segregation**: Separate interfaces for DTOs, requests, and internal types
- **Path aliases**: Use `@/` imports for clean module resolution

### API Integration Patterns
```typescript
// Standard service method pattern
async getBySucursal(sucursalId: number): Promise<PromocionDto[]> {
  const response = await apiClient.get<PromocionDto[]>(
    `${this.baseUrl}/buscar-por-sucursal?sucursalId=${sucursalId}`
  );
  return response.data;
}
```

## Debug Tools

The application exposes debug utilities via `window.debug`:
```javascript
// In browser console:
window.debug.checkApi()        // Test API connectivity
window.debug.router           // Access router instance
window.debug.notifications   // Access notification system
window.debug.apiClient       // Direct API client access
```

## Critical Files for Understanding

1. **`src/main.ts`**: Application entry point and routing configuration
2. **`src/services/promociones.service.ts`**: Core business logic service
3. **`src/components/forms/promocion-form.ts`**: Main form with dynamic empresa/sucursal selection
4. **`src/pages/promociones/promociones-list.ts`**: List page with intelligent filtering
5. **`src/types/promocion.ts`**: Core data types defining the business model

## Testing Strategy

This project currently has no test framework configured. When adding tests:
- Focus on service layer logic and API integration
- Test promotion status calculation functions
- Validate form validation logic
- Test router functionality and navigation flows