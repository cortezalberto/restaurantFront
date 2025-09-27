export interface ApiResponse<T> {
  data: T;
  status: number;
  message?: string;
}

export interface PaginatedResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}

export interface ErrorResponse {
  error: string;
  message: string;
  status: number;
  timestamp: string;
  path?: string;
}

// Códigos de estado HTTP
export enum HttpStatus {
  OK = 200,
  CREATED = 201,
  NO_CONTENT = 204,
  BAD_REQUEST = 400,
  NOT_FOUND = 404,
  CONFLICT = 409,
  INTERNAL_SERVER_ERROR = 500
}

// Utility type para operaciones CRUD
export interface CrudService<T, CreateRequest> {
  getAll(): Promise<T[]>;
  getById(id: number): Promise<T>;
  create(data: CreateRequest): Promise<T>;
  update(id: number, data: CreateRequest): Promise<T>;
  delete(id: number): Promise<void>;
}