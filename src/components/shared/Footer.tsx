import Image from 'next/image';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white mt-auto">
      <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <Image src="/logos/metrocali-wordmark.svg" alt="Metro Cali" width={180} height={52} />
          <Image src="/logos/logo.jpg" alt="MIO" width={42} height={42} />
        </div>
        <div className="text-sm text-slate-500 space-y-1 md:text-right">
          <p>Sistema administrativo MIO — Frontend desarrollado en Next.js</p>
          <p>Realizado por Nicolas Carrillo, Juan Camacho y Emerson Perea</p>
        </div>
      </div>
    </footer>
  );
}
