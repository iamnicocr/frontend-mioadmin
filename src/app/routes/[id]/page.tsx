"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { use, useEffect, useState } from "react";
import { routesService } from "@/modules/routes";
import { Route } from "@/types/api";

export default function RouteDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [route, setRoute] = useState<Route | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    routesService.getById(Number(id)).then(setRoute).catch((err) => setError(err.message)).finally(() => setLoading(false));
  }, [id]);

  const handleDelete = async () => {
    if (!confirm("¿Eliminar esta ruta?")) return;
    await routesService.delete(Number(id));
    router.push("/routes");
  };

  if (loading) return <p className="text-center py-8">Cargando...</p>;
  if (error) return <p className="text-center py-8 text-red-600">Error: {error}</p>;
  if (!route) return <p className="text-center py-8">Ruta no encontrada</p>;

  return (
    <div className="bg-white rounded-lg shadow-md p-6 max-w-3xl">
      <div className="flex items-center justify-between gap-4 mb-4">
        <h2 className="text-3xl font-semibold">{route.name}</h2>
        <span className="rounded-full bg-blue-50 text-blue-700 px-3 py-1 text-sm">{route.stops.length} paradas</span>
      </div>

      <dl className="space-y-4">
        <div><dt className="text-sm text-gray-500">Empleado asociado</dt><dd className="font-medium">{route.employee?.name} — {route.employee?.position}</dd></div>
        <div><dt className="text-sm text-gray-500">Horario</dt><dd className="font-medium">{route.schedule ? `${route.schedule.dayRange} · ${route.schedule.timeRange}` : "Sin horario asociado"}</dd></div>
        <div><dt className="text-sm text-gray-500">Recorrido</dt><dd className="font-medium">{route.stops.map((stop) => stop.name).join(" → ") || "Sin paradas"}</dd></div>
      </dl>

      <div className="flex gap-3 mt-6">
        <Link href={`/routes/${route.id}/edit`} className="px-4 py-2 bg-yellow-500 text-white rounded-md hover:bg-yellow-600">Editar</Link>
        <button onClick={handleDelete} className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700">Eliminar</button>
        <Link href="/routes" className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50">Volver</Link>
      </div>
    </div>
  );
}
