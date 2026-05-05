"use client";

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  { href: '/dashboard', label: 'Inicio' },
  { href: '/employees', label: 'Empleados' },
  { href: '/routes', label: 'Rutas' },
  { href: '/stops', label: 'Paradas' },
  { href: '/schedules', label: 'Horarios' },
];

export function Header() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/dashboard') return pathname === '/dashboard';
    return pathname.startsWith(href);
  };

  const isHome = pathname === '/';

  return (
    <nav className="bg-white/95 backdrop-blur shadow-sm px-6 py-4 border-b border-slate-200 sticky top-0 z-30">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
        <Link href={isHome ? '/' : '/dashboard'} className="flex items-center gap-3">
          <Image src="/logos/logo.jpg" alt="MIO" width={40} height={40} />
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-sky-700 font-semibold">Metro Cali</p>
            <p className="text-lg font-bold text-slate-900 leading-none">MIO Admin</p>
          </div>
        </Link>

        <div className="flex flex-wrap gap-2 text-sm md:text-base">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={
                isActive(link.href)
                  ? 'rounded-full bg-sky-50 text-sky-700 font-semibold px-4 py-2'
                  : 'rounded-full text-slate-600 hover:text-sky-700 hover:bg-slate-50 px-4 py-2'
              }
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
