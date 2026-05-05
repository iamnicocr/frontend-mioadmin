"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { EmployeeCard } from "@/components/employees/EmployeeCard";
import { employeesService } from "@/modules/employees";
import { Employee } from "@/types/api";

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    employeesService
      .getAll()
      .then(setEmployees)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm("¿Eliminar este empleado?")) return;
    try {
      await employeesService.delete(id);
      setEmployees((prev) => prev.filter((employee) => employee.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al eliminar");
    }
  };

  if (loading) return <p className="text-center py-8">Cargando...</p>;
  if (error) return <p className="text-center py-8 text-red-600">Error: {error}</p>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <p className="text-gray-600">{employees.length} empleados registrados</p>
        <Link href="/employees/create" className="px-4 py-2 bg-blue-700 text-white rounded-md hover:bg-blue-800">
          Nuevo empleado
        </Link>
      </div>

      {employees.length === 0 ? (
        <p className="text-gray-500 text-center py-8">No hay empleados registrados.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {employees.map((employee) => (
            <EmployeeCard key={employee.id} employee={employee} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  );
}
