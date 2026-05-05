"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { RouteCard } from "@/components/routes/RouteCard";
import { routesService } from "@/modules/routes";
import { Route } from "@/types/api";

export default function RoutesPage() {
  const [routes, setRoutes] = useState<Route[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    routesService.getAll().then(setRoutes).catch((err) => setError(err.message)).finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm("¿Eliminar esta ruta?")) return;
    try {
      await routesService.delete(id);
      setRoutes((prev) => prev.filter((route) => route.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al eliminar");
    }
  };

  if (loading) return <p className="text-center py-8">Cargando...</p>;
  if (error) return <p className="text-center py-8 text-red-600">Error: {error}</p>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <p className="text-gray-600">{routes.length} rutas registradas</p>
        <Link href="/routes/create" className="px-4 py-2 bg-blue-700 text-white rounded-md hover:bg-blue-800">Nueva ruta</Link>
      </div>

      {routes.length === 0 ? <p className="text-gray-500 text-center py-8">No hay rutas registradas.</p> : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {routes.map((route) => <RouteCard key={route.id} route={route} onDelete={handleDelete} />)}
        </div>
      )}
    </div>
  );
}
