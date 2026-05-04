export type ErrorBody = {
  error: string;
  message: string;
  details?: unknown;
  statusCode: number;
};

export type ApiError = {
  statusCode: number;
  body: ErrorBody;
};

const createApiError = (
  statusCode: number,
  message: string,
  errorType: string,
  details?: unknown,
): ApiError => {
  return {
    statusCode,
    body: {
      error: errorType,
      message,
      statusCode,
      details,
    },
  };
};

// Predefined helpers
const badRequest = (message: string, details?: unknown): ApiError => {
  return createApiError(400, message, 'badRequest', details);
};

const unauthorized = (message: string, details?: unknown): ApiError => {
  return createApiError(401, message, 'unauthorized', details);
};

const forbidden = (message: string, details?: unknown): ApiError => {
  return createApiError(403, message, 'forbidden', details);
};

const notFound = (message: string, details?: unknown): ApiError => {
  return createApiError(404, message, 'notFound', details);
};

const conflict = (message: string, details?: unknown): ApiError => {
  return createApiError(409, message, 'conflict', details);
};

const internalServerError = (message: string, details?: unknown): ApiError => {
  return createApiError(500, message, 'internalServerError', details);
};

// Used to send uniform API Gateway-like response
const formatApiResponse = (error: ApiError) => {
  return {
    statusCode: error.statusCode,
    body: JSON.stringify(error.body),
  };
};

// Centralized error handling if needed
const handleError = (error: unknown) => {
  if (typeof error === 'object' && error !== null && 'statusCode' in error) {
    return formatApiResponse(error as ApiError);
  }
  throw error;
};

// Grouped export
export const ApiError = {
  badRequest,
  unauthorized,
  forbidden,
  notFound,
  conflict,
  internalServerError,
  handleError,
  formatApiResponse,
};
