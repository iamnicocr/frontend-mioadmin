"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { use, useEffect, useState } from "react";
import { employeesService } from "@/modules/employees";
import { Employee } from "@/types/api";

export default function EmployeeDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [employee, setEmployee] = useState<Employee | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    employeesService
      .getById(Number(id))
      .then(setEmployee)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  const handleDelete = async () => {
    if (!confirm("¿Eliminar este empleado?")) return;
    await employeesService.delete(Number(id));
    router.push("/employees");
  };

  if (loading) return <p className="text-center py-8">Cargando...</p>;
  if (error) return <p className="text-center py-8 text-red-600">Error: {error}</p>;
  if (!employee) return <p className="text-center py-8">Empleado no encontrado</p>;

  return (
    <div className="bg-white rounded-lg shadow-md p-6 max-w-2xl">
      <h2 className="text-2xl font-semibold mb-4">{employee.name}</h2>
      <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div><dt className="text-sm text-gray-500">ID</dt><dd className="font-medium">{employee.id}</dd></div>
        <div><dt className="text-sm text-gray-500">Cargo</dt><dd className="font-medium">{employee.position}</dd></div>
        <div><dt className="text-sm text-gray-500">Edad</dt><dd className="font-medium">{employee.age} años</dd></div>
        <div><dt className="text-sm text-gray-500">Usuario</dt><dd className="font-medium">@{employee.username}</dd></div>
        <div><dt className="text-sm text-gray-500">Salario</dt><dd className="font-medium">${Number(employee.salary).toLocaleString("es-CO")}</dd></div>
        <div><dt className="text-sm text-gray-500">Rutas asociadas</dt><dd className="font-medium">{employee.routes?.map((route) => route.name).join(", ") || "Sin rutas"}</dd></div>
      </dl>

      <div className="flex gap-3 mt-6">
        <Link href={`/employees/${employee.id}/edit`} className="px-4 py-2 bg-yellow-500 text-white rounded-md hover:bg-yellow-600">Editar</Link>
        <button onClick={handleDelete} className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700">Eliminar</button>
        <Link href="/employees" className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50">Volver</Link>
      </div>
    </div>
  );
}
