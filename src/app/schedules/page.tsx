"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ScheduleCard } from "@/components/schedules/ScheduleCard";
import { schedulesService } from "@/modules/schedules";
import { Schedule } from "@/types/api";

export default function SchedulesPage() {
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    schedulesService.getAll().then(setSchedules).catch((err) => setError(err.message)).finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm("¿Eliminar este horario?")) return;
    try {
      await schedulesService.delete(id);
      setSchedules((prev) => prev.filter((schedule) => schedule.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al eliminar");
    }
  };

  if (loading) return <p className="text-center py-8">Cargando...</p>;
  if (error) return <p className="text-center py-8 text-red-600">Error: {error}</p>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <p className="text-gray-600">{schedules.length} horarios registrados</p>
        <Link href="/schedules/create" className="px-4 py-2 bg-blue-700 text-white rounded-md hover:bg-blue-800">Nuevo horario</Link>
      </div>

      {schedules.length === 0 ? <p className="text-gray-500 text-center py-8">No hay horarios registrados.</p> : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {schedules.map((schedule) => <ScheduleCard key={schedule.id} schedule={schedule} onDelete={handleDelete} />)}
        </div>
      )}
    </div>
  );
}
