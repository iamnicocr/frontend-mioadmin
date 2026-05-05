"use client";

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function HomePage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({ username: '', password: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!form.username.trim() || !form.password.trim()) {
      setError('Debes ingresar usuario y contraseña.');
      return;
    }

    router.push('/dashboard');
  };

  return (
    <div className="min-h-[calc(100vh-148px)] grid lg:grid-cols-[1.2fr_0.8fr]">
      <section className="bg-gradient-to-br from-sky-800 via-sky-700 to-blue-900 text-white p-10 lg:p-16 flex flex-col justify-center">
        <div className="flex items-center gap-5 mb-8">
          <Image src="/logos/logo.jpg" alt="MIO" width={74} height={74} />
          <Image src="/logos/metrocali-wordmark.svg" alt="Metro Cali" width={240} height={68} className="h-auto w-auto max-w-[240px]" />
        </div>
        <p className="uppercase tracking-[0.3em] text-sky-100 text-sm">Sistema administrativo</p>
        <h1 className="text-4xl lg:text-5xl font-bold mt-4">Gestión operativa y administrativa del MIO</h1>
        <p className="mt-6 text-sky-100 text-lg max-w-xl">
          Interfaz administrative de gestión de empleados, rutas, paradas y horarios del sistema MIO desde una sola plataforma.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-10 max-w-2xl">
          {[
            'CRUD de empleados',
            'CRUD de rutas',
            'CRUD de paradas',
            'CRUD de horarios',
          ].map((item) => (
            <div key={item} className="rounded-2xl bg-white/10 px-4 py-4 backdrop-blur-sm border border-white/10">
              {item}
            </div>
          ))}
        </div>
      </section>

      <section className="p-8 lg:p-16 flex items-center justify-center bg-slate-50">
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-xl w-full max-w-md p-8 space-y-5 border border-slate-200">
          <div className="flex items-center gap-3">
            <Image src="/logos/logo.jpg" alt="MIO" width={44} height={44} />
            <div>
              <p className="text-sm font-semibold text-sky-700 uppercase tracking-wider">Inicio de sesión</p>
              <h2 className="text-2xl font-bold text-slate-900">Bienvenido al panel MIO</h2>
            </div>
          </div>

          <p className="text-slate-500">Pantalla visual de acceso para navegar al panel principal de la entrega frontend. El usuario y contraseña pueden ser cualquiera</p>

          {error && <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl p-3">{error}</div>}

          <div>
            <label className="block text-sm font-medium mb-1">Usuario</label>
            <input
              name="username"
              value={form.username}
              onChange={handleChange}
              className="w-full border border-slate-300 rounded-xl p-3"
              placeholder="Ej: administrador"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Contraseña</label>
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              className="w-full border border-slate-300 rounded-xl p-3"
              placeholder="Ingresa tu contraseña"
              required
            />
          </div>

          <button type="submit" className="w-full py-3 rounded-xl bg-sky-700 text-white font-semibold hover:bg-sky-800 transition-colors">
            Ingresar
          </button>
        </form>
      </section>
    </div>
  );
}
