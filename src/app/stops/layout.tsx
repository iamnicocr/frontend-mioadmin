export default function SectionLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-6xl mx-auto px-6 py-10 w-full">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Gestión de paradas</h1>
        <p className="text-gray-600 mt-2">Controla las paradas disponibles y sus rutas relacionadas.</p>
      </div>
      {children}
    </div>
  );
}
