"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { use, useEffect, useState } from "react";
import { schedulesService } from "@/modules/schedules";
import { Schedule } from "@/types/api";

export default function ScheduleDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [schedule, setSchedule] = useState<Schedule | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    schedulesService.getById(Number(id)).then(setSchedule).catch((err) => setError(err.message)).finally(() => setLoading(false));
  }, [id]);

  const handleDelete = async () => {
    if (!confirm("¿Eliminar este horario?")) return;
    await schedulesService.delete(Number(id));
    router.push("/schedules");
  };

  if (loading) return <p className="text-center py-8">Cargando...</p>;
  if (error) return <p className="text-center py-8 text-red-600">Error: {error}</p>;
  if (!schedule) return <p className="text-center py-8">Horario no encontrado</p>;

  return (
    <div className="bg-white rounded-lg shadow-md p-6 max-w-2xl">
      <h2 className="text-2xl font-semibold mb-4">Horario #{schedule.id}</h2>
      <dl className="space-y-4">
        <div><dt className="text-sm text-gray-500">Ruta asociada</dt><dd className="font-medium">{schedule.route?.name}</dd></div>
        <div><dt className="text-sm text-gray-500">Días</dt><dd className="font-medium">{schedule.dayRange}</dd></div>
        <div><dt className="text-sm text-gray-500">Horas</dt><dd className="font-medium">{schedule.timeRange}</dd></div>
      </dl>
      <div className="flex gap-3 mt-6">
        <Link href={`/schedules/${schedule.id}/edit`} className="px-4 py-2 bg-yellow-500 text-white rounded-md hover:bg-yellow-600">Editar</Link>
        <button onClick={handleDelete} className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700">Eliminar</button>
        <Link href="/schedules" className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50">Volver</Link>
      </div>
    </div>
  );
}
