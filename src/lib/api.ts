export class ApiError extends Error {
  public status: number;
  public data: { statusCode?: number; message?: string | string[]; error?: string; raw?: string };

  constructor(
    status: number,
    data: { statusCode?: number; message?: string | string[]; error?: string; raw?: string },
  ) {
    const msg = Array.isArray(data.message)
      ? data.message.join(', ')
      : data.message || 'Ocurrió un error inesperado.';
    super(msg);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

async function safeJson(res: Response) {
  const text = await res.text();

  if (!text) return null;

  try {
    return JSON.parse(text);
  } catch {
    return {
      statusCode: res.status,
      message:
        text.startsWith('<!DOCTYPE') || text.startsWith('<html')
          ? 'El frontend recibió HTML en lugar de JSON. Revisa el backend o el proxy de /api.'
          : text,
      raw: text.slice(0, 200),
    };
  }
}

async function parseResponse<T>(res: Response): Promise<T> {
  if (res.status === 204) {
    return undefined as T;
  }

  const data = await safeJson(res);

  if (!res.ok) {
    throw new ApiError(res.status, data || { message: 'Error sin detalle.' });
  }

  return data as T;
}

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    ...init,
    cache: 'no-store',
    headers: {
      Accept: 'application/json',
      ...(init?.headers || {}),
    },
  });

  return parseResponse<T>(res);
}

export const apiClient = {
  get<T>(url: string): Promise<T> {
    return request<T>(url);
  },

  post<T>(url: string, data: unknown): Promise<T> {
    return request<T>(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
  },

  patch<T>(url: string, data: unknown): Promise<T> {
    return request<T>(url, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
  },

  delete<T>(url: string): Promise<T> {
    return request<T>(url, { method: 'DELETE' });
  },
};
