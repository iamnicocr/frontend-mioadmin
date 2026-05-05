import Link from "next/link";
import { Employee } from "@/types/api";

interface EmployeeCardProps {
  employee: Employee;
  onDelete?: (id: number) => void;
}

export function EmployeeCard({ employee, onDelete }: EmployeeCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-wide text-blue-600 font-semibold">
            @{employee.username}
          </p>
          <h3 className="text-lg font-semibold text-gray-900">{employee.name}</h3>
          <p className="text-sm text-gray-600">{employee.position}</p>
        </div>
        <span className="text-sm rounded-full bg-blue-50 text-blue-700 px-3 py-1">
          {employee.age} años
        </span>
      </div>

      <p className="text-2xl font-bold text-green-600 mt-4">
        ${Number(employee.salary).toLocaleString("es-CO")}
      </p>

      <p className="mt-2 text-sm text-gray-500">
        Rutas asignadas: {employee.routes?.length ?? 0}
      </p>

      <div className="mt-5 flex gap-4 text-sm">
        <Link href={`/employees/${employee.id}`} className="text-blue-700 hover:underline">
          Ver detalle
        </Link>
        {onDelete && (
          <button onClick={() => onDelete(employee.id)} className="text-red-600 hover:underline">
            Eliminar
          </button>
        )}
      </div>
    </div>
  );
}
