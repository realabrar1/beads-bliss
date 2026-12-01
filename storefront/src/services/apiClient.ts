import { ApiResponse } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api/v1';
const GUEST_SESSION_KEY = 'beadsbliss_guest_session_id';

export const getGuestSessionId = (): string => {
  if (typeof window === 'undefined') return '';
  let id = localStorage.getItem(GUEST_SESSION_KEY) || localStorage.getItem('femmeera_guest_session_id');
  if (!id) {
    id = 'guest_' + Math.random().toString(36).substring(2) + '_' + Date.now();
    localStorage.setItem(GUEST_SESSION_KEY, id);
  }
  return id;
};

export class ApiError extends Error {
  status: number;
  errors?: Record<string, string[]>;

  constructor(message: string, status: number, errors?: Record<string, string[]>) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.errors = errors;
  }
}

export async function apiClient<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  const token = typeof window !== 'undefined' ? (localStorage.getItem('beadsbliss_customer_token') || localStorage.getItem('femmeera_customer_token')) : null;
  const guestSessionId = typeof window !== 'undefined' ? getGuestSessionId() : '';

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    ...(guestSessionId ? { 'X-Guest-Session-ID': guestSessionId } : {}),
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  let cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  if (cleanEndpoint.startsWith('/api/v1/')) {
    cleanEndpoint = cleanEndpoint.replace('/api/v1', '');
  } else if (cleanEndpoint === '/api/v1') {
    cleanEndpoint = '';
  }

  const url = `${API_BASE_URL}${cleanEndpoint}`;

  try {
    const response = await fetch(url, {
      cache: 'no-store',
      ...options,
      headers,
    });

    const data: ApiResponse<T> = await response.json();

    if (!response.ok || !data?.success) {
      return {
        success: false,
        message: data?.message || 'An error occurred during request execution.',
        data: undefined as unknown as T,
        errors: data?.errors,
      };
    }

    return data;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    return {
      success: false,
      message: 'Unable to connect to BEADSBLISS backend service.',
      data: [] as unknown as T,
    };
  }
}

apiClient.get = function <T>(endpoint: string, options: RequestInit = {}) {
  return apiClient<T>(endpoint, { ...options, method: 'GET' });
};

apiClient.post = function <T>(endpoint: string, body?: any, options: RequestInit = {}) {
  return apiClient<T>(endpoint, {
    ...options,
    method: 'POST',
    body: body ? JSON.stringify(body) : undefined,
  });
};

apiClient.put = function <T>(endpoint: string, body?: any, options: RequestInit = {}) {
  return apiClient<T>(endpoint, {
    ...options,
    method: 'PUT',
    body: body ? JSON.stringify(body) : undefined,
  });
};

apiClient.delete = function <T>(endpoint: string, options: RequestInit = {}) {
  return apiClient<T>(endpoint, { ...options, method: 'DELETE' });
};
