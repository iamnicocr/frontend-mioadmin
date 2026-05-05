"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { StopCard } from "@/components/stops/StopCard";
import { stopsService } from "@/modules/stops";
import { Stop } from "@/types/api";

export default function StopsPage() {
  const [stops, setStops] = useState<Stop[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    stopsService.getAll().then(setStops).catch((err) => setError(err.message)).finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm("¿Eliminar esta parada?")) return;
    try {
      await stopsService.delete(id);
      setStops((prev) => prev.filter((stop) => stop.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al eliminar");
    }
  };

  if (loading) return <p className="text-center py-8">Cargando...</p>;
  if (error) return <p className="text-center py-8 text-red-600">Error: {error}</p>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <p className="text-gray-600">{stops.length} paradas registradas</p>
        <Link href="/stops/create" className="px-4 py-2 bg-blue-700 text-white rounded-md hover:bg-blue-800">Nueva parada</Link>
      </div>

      {stops.length === 0 ? <p className="text-gray-500 text-center py-8">No hay paradas registradas.</p> : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {stops.map((stop) => <StopCard key={stop.id} stop={stop} onDelete={handleDelete} />)}
        </div>
      )}
    </div>
  );
}
