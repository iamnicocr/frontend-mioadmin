import Link from "next/link";
import { Route } from "@/types/api";

interface RouteCardProps {
  route: Route;
  onDelete?: (id: number) => void;
}

export function RouteCard({ route, onDelete }: RouteCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-wide text-blue-600 font-semibold">Ruta</p>
          <h3 className="text-2xl font-bold text-gray-900">{route.name}</h3>
        </div>
        <span className="rounded-full bg-green-50 text-green-700 px-3 py-1 text-sm">
          {route.stops.length} paradas
        </span>
      </div>

      <p className="text-sm text-gray-600 mt-3">Empleado: {route.employee?.name ?? "Sin asignar"}</p>
      <p className="text-sm text-gray-600 mt-1">
        Horario: {route.schedule ? `${route.schedule.dayRange} · ${route.schedule.timeRange}` : "Sin horario"}
      </p>

      <div className="mt-5 flex gap-4 text-sm">
        <Link href={`/routes/${route.id}`} className="text-blue-700 hover:underline">
          Ver detalle
        </Link>
        {onDelete && (
          <button onClick={() => onDelete(route.id)} className="text-red-600 hover:underline">
            Eliminar
          </button>
        )}
      </div>
    </div>
  );
}
