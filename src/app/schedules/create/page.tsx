"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ApiError } from "@/lib/api";
import { routesService } from "@/modules/routes";
import { schedulesService } from "@/modules/schedules";
import { Route } from "@/types/api";

export default function CreateSchedulePage() {
  const router = useRouter();
  const [routes, setRoutes] = useState<Route[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({ timeRange: "", dayRange: "", routeId: "" });

  useEffect(() => {
    routesService.getAll().then(setRoutes).catch((err) => setError(err.message)).finally(() => setLoadingData(false));
  }, []);

  const availableRoutes = routes.filter((route) => !route.schedule);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await schedulesService.create({
        timeRange: form.timeRange,
        dayRange: form.dayRange,
        routeId: Number(form.routeId),
      });
      router.push("/schedules");
    } catch (err) {
      if (err instanceof ApiError) setError(err.message);
    }
  };

  if (loadingData) return <p className="text-center py-8">Cargando rutas...</p>;

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6 max-w-xl space-y-4">
      <h2 className="text-xl font-semibold">Crear horario</h2>
      {error && <div className="bg-red-50 border border-red-200 p-3 rounded text-red-800 text-sm">{error}</div>}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Rango de horas</label>
        <input value={form.timeRange} onChange={(e) => setForm((prev) => ({ ...prev, timeRange: e.target.value }))} required className="w-full border border-gray-300 rounded-md p-2" placeholder="Ej: 05:00 - 10:00" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Rango de días</label>
        <input value={form.dayRange} onChange={(e) => setForm((prev) => ({ ...prev, dayRange: e.target.value }))} required className="w-full border border-gray-300 rounded-md p-2" placeholder="Ej: Lunes a Viernes" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Ruta asociada</label>
        <select value={form.routeId} onChange={(e) => setForm((prev) => ({ ...prev, routeId: e.target.value }))} required className="w-full border border-gray-300 rounded-md p-2 bg-white">
          <option value="">Selecciona una ruta</option>
          {availableRoutes.map((route) => <option key={route.id} value={route.id}>{route.name}</option>)}
        </select>
      </div>
      <div className="flex gap-3 pt-2">
        <button type="submit" className="px-4 py-2 bg-blue-700 text-white rounded-md hover:bg-blue-800">Crear</button>
        <Link href="/schedules" className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50">Cancelar</Link>
      </div>
    </form>
  );
}
