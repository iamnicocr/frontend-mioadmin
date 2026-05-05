"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ApiError } from "@/lib/api";
import { employeesService } from "@/modules/employees";
import { routesService } from "@/modules/routes";
import { stopsService } from "@/modules/stops";
import { Employee, Stop } from "@/types/api";

export default function CreateRoutePage() {
  const router = useRouter();
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [stops, setStops] = useState<Stop[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", employeeId: "", stopIds: [] as number[] });

  useEffect(() => {
    Promise.all([employeesService.getAll(), stopsService.getAll()])
      .then(([employeesData, stopsData]) => {
        setEmployees(employeesData);
        setStops(stopsData);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoadingData(false));
  }, []);

  const toggleStop = (stopId: number) => {
    setForm((prev) => ({
      ...prev,
      stopIds: prev.stopIds.includes(stopId) ? prev.stopIds.filter((id) => id !== stopId) : [...prev.stopIds, stopId],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await routesService.create({
        name: form.name,
        employeeId: Number(form.employeeId),
        stopIds: form.stopIds,
      });
      router.push("/routes");
    } catch (err) {
      if (err instanceof ApiError) setError(err.status === 409 ? "Ya existe una ruta con ese nombre." : err.message);
    }
  };

  if (loadingData) return <p className="text-center py-8">Cargando datos relacionados...</p>;

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6 max-w-2xl space-y-5">
      <h2 className="text-xl font-semibold">Crear ruta</h2>
      {error && <div className="bg-red-50 border border-red-200 p-3 rounded text-red-800 text-sm">{error}</div>}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Nombre de la ruta</label>
        <input name="name" value={form.name} onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))} required className="w-full border border-gray-300 rounded-md p-2" placeholder="Ej: A11" />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Empleado asociado</label>
        <select value={form.employeeId} onChange={(e) => setForm((prev) => ({ ...prev, employeeId: e.target.value }))} required className="w-full border border-gray-300 rounded-md p-2 bg-white">
          <option value="">Selecciona un empleado</option>
          {employees.map((employee) => <option key={employee.id} value={employee.id}>{employee.name} — {employee.position}</option>)}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Paradas del recorrido</label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 border border-gray-200 rounded-lg p-4 max-h-64 overflow-auto">
          {stops.map((stop) => (
            <label key={stop.id} className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={form.stopIds.includes(stop.id)} onChange={() => toggleStop(stop.id)} />
              {stop.name}
            </label>
          ))}
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <button type="submit" className="px-4 py-2 bg-blue-700 text-white rounded-md hover:bg-blue-800">Crear</button>
        <Link href="/routes" className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50">Cancelar</Link>
      </div>
    </form>
  );
}
