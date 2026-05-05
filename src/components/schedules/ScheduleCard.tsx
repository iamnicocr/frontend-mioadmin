import Link from "next/link";
import { Schedule } from "@/types/api";

interface ScheduleCardProps {
  schedule: Schedule;
  onDelete?: (id: number) => void;
}

export function ScheduleCard({ schedule, onDelete }: ScheduleCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <p className="text-xs uppercase tracking-wide text-blue-600 font-semibold">Horario</p>
      <h3 className="text-lg font-semibold text-gray-900 mt-1">{schedule.route?.name ?? "Ruta sin nombre"}</h3>
      <p className="text-sm text-gray-600 mt-2">{schedule.dayRange}</p>
      <p className="text-xl font-bold text-green-600 mt-2">{schedule.timeRange}</p>

      <div className="mt-5 flex gap-4 text-sm">
        <Link href={`/schedules/${schedule.id}`} className="text-blue-700 hover:underline">
          Ver detalle
        </Link>
        {onDelete && (
          <button onClick={() => onDelete(schedule.id)} className="text-red-600 hover:underline">
            Eliminar
          </button>
        )}
      </div>
    </div>
  );
}
