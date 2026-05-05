"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { use, useEffect, useState } from "react";
import { ApiError } from "@/lib/api";
import { employeesService } from "@/modules/employees";

export default function EditEmployeePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", position: "", age: "", username: "", salary: "" });

  useEffect(() => {
    employeesService
      .getById(Number(id))
      .then((employee) => {
        setForm({
          name: employee.name,
          position: employee.position,
          age: String(employee.age),
          username: employee.username,
          salary: String(employee.salary),
        });
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await employeesService.update(Number(id), {
        name: form.name,
        position: form.position,
        age: Number(form.age),
        username: form.username,
        salary: Number(form.salary),
      });
      router.push(`/employees/${id}`);
    } catch (err) {
      if (err instanceof ApiError) setError(err.message);
    }
  };

  if (loading) return <p className="text-center py-8">Cargando...</p>;

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6 max-w-xl space-y-4">
      <h2 className="text-xl font-semibold">Editar empleado #{id}</h2>
      {error && <div className="bg-red-50 border border-red-200 p-3 rounded text-red-800 text-sm">{error}</div>}
      {[
        ["name", "Nombre", "text"],
        ["position", "Cargo", "text"],
        ["age", "Edad", "number"],
        ["username", "Usuario", "text"],
        ["salary", "Salario", "number"],
      ].map(([name, label, type]) => (
        <div key={name}>
          <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
          <input name={name} type={type} value={form[name as keyof typeof form]} onChange={handleChange} required className="w-full border border-gray-300 rounded-md p-2" />
        </div>
      ))}
      <div className="flex gap-3 pt-2">
        <button type="submit" className="px-4 py-2 bg-blue-700 text-white rounded-md hover:bg-blue-800">Guardar</button>
        <Link href={`/employees/${id}`} className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50">Cancelar</Link>
      </div>
    </form>
  );
}
