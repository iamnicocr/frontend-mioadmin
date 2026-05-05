import Image from 'next/image';
import Link from 'next/link';

const modules = [
  {
    title: 'Gestión de rutas',
    description: 'Crear, editar, consultar y eliminar rutas del sistema MIO.',
    href: '/routes',
    icon: '🚌',
  },
  {
    title: 'Gestión de empleados',
    description: 'Administrar conductores y personal relacionado a las rutas.',
    href: '/employees',
    icon: '👷',
  },
  {
    title: 'Gestión de paradas',
    description: 'Controlar las estaciones y puntos asociados a las rutas.',
    href: '/stops',
    icon: '📍',
  },
  {
    title: 'Gestión de horarios',
    description: 'Asignar rangos de días y horas a cada ruta registrada.',
    href: '/schedules',
    icon: '🕒',
  },
];

export default function DashboardPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sky-700 font-semibold uppercase tracking-wide">Panel principal</p>
          <h1 className="text-4xl font-bold mt-2">Software de administración MIO</h1>
          <p className="text-slate-600 mt-3 max-w-3xl">
            Selecciona uno de los cuatro módulos principales para gestionar la información persistida en el backend NestJS.
          </p>
        </div>
        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
          <Image src="/logos/logo.jpg" alt="MIO" width={56} height={56} />
          <Image src="/logos/metrocali-wordmark.svg" alt="Metro Cali" width={180} height={52} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {modules.map((module) => (
          <Link
            key={module.href}
            href={module.href}
            className="bg-white rounded-3xl shadow-md p-8 hover:shadow-xl transition-shadow border border-slate-100"
          >
            <span className="text-5xl block">{module.icon}</span>
            <h2 className="text-2xl font-semibold mt-5">{module.title}</h2>
            <p className="text-slate-600 mt-3">{module.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
