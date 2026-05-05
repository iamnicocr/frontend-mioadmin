"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { use, useEffect, useState } from "react";
import { stopsService } from "@/modules/stops";
import { Stop } from "@/types/api";

export default function StopDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [stop, setStop] = useState<Stop | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    stopsService.getById(Number(id)).then(setStop).catch((err) => setError(err.message)).finally(() => setLoading(false));
  }, [id]);

  const handleDelete = async () => {
    if (!confirm("¿Eliminar esta parada?")) return;
    await stopsService.delete(Number(id));
    router.push("/stops");
  };

  if (loading) return <p className="text-center py-8">Cargando...</p>;
  if (error) return <p className="text-center py-8 text-red-600">Error: {error}</p>;
  if (!stop) return <p className="text-center py-8">Parada no encontrada</p>;

  return (
    <div className="bg-white rounded-lg shadow-md p-6 max-w-2xl">
      <h2 className="text-2xl font-semibold mb-4">{stop.name}</h2>
      <dl className="space-y-4">
        <div><dt className="text-sm text-gray-500">ID</dt><dd className="font-medium">{stop.id}</dd></div>
        <div><dt className="text-sm text-gray-500">Rutas asociadas</dt><dd className="font-medium">{stop.routes?.map((route) => route.name).join(", ") || "Sin rutas"}</dd></div>
      </dl>
      <div className="flex gap-3 mt-6">
        <Link href={`/stops/${stop.id}/edit`} className="px-4 py-2 bg-yellow-500 text-white rounded-md hover:bg-yellow-600">Editar</Link>
        <button onClick={handleDelete} className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700">Eliminar</button>
        <Link href="/stops" className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50">Volver</Link>
      </div>
    </div>
  );
}
