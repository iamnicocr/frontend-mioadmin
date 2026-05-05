import Link from "next/link";
import { Stop } from "@/types/api";

interface StopCardProps {
  stop: Stop;
  onDelete?: (id: number) => void;
}

export function StopCard({ stop, onDelete }: StopCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <p className="text-xs uppercase tracking-wide text-blue-600 font-semibold">Parada</p>
      <h3 className="text-lg font-semibold text-gray-900 mt-1">{stop.name}</h3>
      <p className="text-sm text-gray-500 mt-3">Rutas relacionadas: {stop.routes?.length ?? 0}</p>

      <div className="mt-5 flex gap-4 text-sm">
        <Link href={`/stops/${stop.id}`} className="text-blue-700 hover:underline">
          Ver detalle
        </Link>
        {onDelete && (
          <button onClick={() => onDelete(stop.id)} className="text-red-600 hover:underline">
            Eliminar
          </button>
        )}
      </div>
    </div>
  );
}
