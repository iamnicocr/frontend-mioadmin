"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ApiError } from "@/lib/api";
import { stopsService } from "@/modules/stops";

export default function CreateStopPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [name, setName] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await stopsService.create({ name });
      router.push("/stops");
    } catch (err) {
      if (err instanceof ApiError) setError(err.status === 409 ? "Ya existe una parada con ese nombre." : err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6 max-w-xl space-y-4">
      <h2 className="text-xl font-semibold">Crear parada</h2>
      {error && <div className="bg-red-50 border border-red-200 p-3 rounded text-red-800 text-sm">{error}</div>}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
        <input value={name} onChange={(e) => setName(e.target.value)} required className="w-full border border-gray-300 rounded-md p-2" placeholder="Ej: Estación Universidades" />
      </div>
      <div className="flex gap-3 pt-2">
        <button type="submit" className="px-4 py-2 bg-blue-700 text-white rounded-md hover:bg-blue-800">Crear</button>
        <Link href="/stops" className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50">Cancelar</Link>
      </div>
    </form>
  );
}
