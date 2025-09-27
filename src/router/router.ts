type RouteHandler = () => void | Promise<void>;

interface Route {
  path: string;
  handler: RouteHandler;
  exact?: boolean;
}

export class SimpleRouter {
  private routes: Route[] = [];
  private notFoundHandler?: RouteHandler;
  private currentPath: string = '';

  constructor() {
    // Escuchar cambios en el hash
    window.addEventListener('hashchange', () => this.handleRoute());
    window.addEventListener('load', () => this.handleRoute());
  }

  // Registrar una ruta
  addRoute(path: string, handler: RouteHandler, exact: boolean = true): void {
    this.routes.push({ path, handler, exact });
  }

  // Registrar manejador para rutas no encontradas
  setNotFoundHandler(handler: RouteHandler): void {
    this.notFoundHandler = handler;
  }

  // Navegar a una ruta
  navigate(path: string): void {
    window.location.hash = `#${path}`;
  }

  // Obtener la ruta actual
  getCurrentPath(): string {
    return this.currentPath;
  }

  // Manejar el routing
  private handleRoute(): void {
    // Obtener path del hash
    const hash = window.location.hash;
    const path = hash.startsWith('#') ? hash.substring(1) : '/';

    this.currentPath = path;

    // Buscar ruta que coincida
    const matchedRoute = this.findMatchingRoute(path);

    if (matchedRoute) {
      try {
        matchedRoute.handler();
      } catch (error) {
        console.error('Error executing route handler:', error);
        if (this.notFoundHandler) {
          this.notFoundHandler();
        }
      }
    } else if (this.notFoundHandler) {
      this.notFoundHandler();
    }
  }

  private findMatchingRoute(path: string): Route | null {
    // Primero buscar coincidencias exactas
    for (const route of this.routes) {
      if (route.exact && route.path === path) {
        return route;
      }
    }

    // Luego buscar coincidencias parciales
    for (const route of this.routes) {
      if (!route.exact && this.pathMatches(route.path, path)) {
        return route;
      }
    }

    return null;
  }

  private pathMatches(routePath: string, currentPath: string): boolean {
    // Convertir rutas con parámetros (/promociones/:id) a regex
    const regexPath = routePath
      .replace(/:\w+/g, '([^/]+)')  // :id -> ([^/]+)
      .replace(/\*/g, '.*');        // * -> .*

    const regex = new RegExp(`^${regexPath}$`);
    return regex.test(currentPath);
  }

  // Extraer parámetros de la URL
  getRouteParams(routePath: string, currentPath: string): Record<string, string> {
    const params: Record<string, string> = {};

    const routeParts = routePath.split('/');
    const pathParts = currentPath.split('/');

    if (routeParts.length !== pathParts.length) {
      return params;
    }

    for (let i = 0; i < routeParts.length; i++) {
      const routePart = routeParts[i];
      const pathPart = pathParts[i];

      if (routePart.startsWith(':')) {
        const paramName = routePart.substring(1);
        params[paramName] = pathPart;
      }
    }

    return params;
  }
}

// Instancia global del router
export const router = new SimpleRouter();