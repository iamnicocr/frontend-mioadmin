export default function SectionLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-6xl mx-auto px-6 py-10 w-full">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Gestión de horarios</h1>
        <p className="text-gray-600 mt-2">Asigna franjas horarias y días a cada ruta del sistema.</p>
      </div>
      {children}
    </div>
  );
}
