export const API_CONFIG = {
  BASE_URL: 'http://localhost:8080',
  API_BASE: 'http://localhost:8080/api/v1',
  SWAGGER_UI: 'http://localhost:8080/swagger-ui.html',
  H2_CONSOLE: 'http://localhost:8080/h2-console',
  TIMEOUT: 10000
} as const;

export const ROUTES = {
  DASHBOARD: '/',
  EMPRESAS: '/empresas',
  SUCURSALES: '/sucursales',
  PROMOCIONES: '/promociones',  // ⭐ RUTA PRINCIPAL
  CLIENTES: '/clientes',
  ARTICULOS: '/articulos'
} as const;

export const DATE_FORMATS = {
  API_DATE: 'YYYY-MM-DD',
  API_TIME: 'HH:mm',
  DISPLAY_DATE: 'DD/MM/YYYY',
  DISPLAY_DATETIME: 'DD/MM/YYYY HH:mm'
} as const;

export const VALIDATION_RULES = {
  NOMBRE_MIN_LENGTH: 3,
  NOMBRE_MAX_LENGTH: 100,
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  TELEFONO_REGEX: /^261-\d{7}$/,
  CUIL_LENGTH: 11
} as const;