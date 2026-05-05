import { NextRequest, NextResponse } from 'next/server';

const BACKEND_URL = process.env.BACKEND_URL || 'http://13.59.51.80:3000/';
const ALLOWED_TOP_LEVEL = new Set(['employees', 'stops', 'routes', 'schedules']);

async function proxy(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  const { path } = await context.params;

  if (!path?.length || !ALLOWED_TOP_LEVEL.has(path[0])) {
    return NextResponse.json(
      { statusCode: 404, message: 'Recurso no soportado por el proxy del frontend.' },
      { status: 404 },
    );
  }

  const target = new URL(`${BACKEND_URL}/${path.join('/')}`);
  request.nextUrl.searchParams.forEach((value, key) => {
    target.searchParams.set(key, value);
  });

  try {
    const init: RequestInit = {
      method: request.method,
      headers: {
        Accept: 'application/json',
      },
      cache: 'no-store',
    };

    const contentType = request.headers.get('content-type');
    if (contentType) {
      (init.headers as Record<string, string>)['Content-Type'] = contentType;
    }

    if (!['GET', 'HEAD'].includes(request.method)) {
      init.body = await request.text();
    }

    const response = await fetch(target, init);
    const responseText = await response.text();
    const backendType = response.headers.get('content-type') || '';

    if (!responseText) {
      return new NextResponse(null, { status: response.status });
    }

    if (backendType.includes('application/json')) {
      return new NextResponse(responseText, {
        status: response.status,
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
      });
    }

    return NextResponse.json(
      {
        statusCode: response.status,
        message: `El backend respondió un contenido no JSON (${backendType || 'desconocido'}).`,
        raw: responseText.slice(0, 200),
      },
      { status: response.status || 502 },
    );
  } catch (error) {
    return NextResponse.json(
      {
        statusCode: 502,
        message: 'No fue posible conectar con el backend NestJS. Verifica que esté corriendo en BACKEND_URL.',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 502 },
    );
  }
}

export async function GET(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  return proxy(request, context);
}

export async function POST(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  return proxy(request, context);
}

export async function PATCH(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  return proxy(request, context);
}

export async function DELETE(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  return proxy(request, context);
}
