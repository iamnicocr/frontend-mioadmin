"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ApiError } from "@/lib/api";
import { employeesService } from "@/modules/employees";

export default function CreateEmployeePage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    position: "",
    age: "",
    username: "",
    salary: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    try {
      await employeesService.create({
        name: form.name,
        position: form.position,
        age: Number(form.age),
        username: form.username,
        salary: Number(form.salary),
      });
      router.push("/employees");
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.status === 409 ? "Ya existe un empleado con ese username." : err.message);
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6 max-w-xl space-y-4">
      <h2 className="text-xl font-semibold">Crear empleado</h2>
      {error && <div className="bg-red-50 border border-red-200 p-3 rounded text-red-800 text-sm">{error}</div>}

      {[
        ["name", "Nombre", "Ej: Carlos Andrés Gómez", "text"],
        ["position", "Cargo", "Ej: Conductor", "text"],
        ["age", "Edad", "Ej: 35", "number"],
        ["username", "Usuario", "Ej: cgomez", "text"],
        ["salary", "Salario", "Ej: 3200000", "number"],
      ].map(([name, label, placeholder, type]) => (
        <div key={name}>
          <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
          <input
            name={name}
            type={type}
            value={form[name as keyof typeof form]}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-md p-2"
            placeholder={placeholder}
          />
        </div>
      ))}

      <div className="flex gap-3 pt-2">
        <button type="submit" className="px-4 py-2 bg-blue-700 text-white rounded-md hover:bg-blue-800">Crear</button>
        <Link href="/employees" className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50">Cancelar</Link>
      </div>
    </form>
  );
}
