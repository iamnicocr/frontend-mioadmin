export default function SectionLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-6xl mx-auto px-6 py-10 w-full">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Gestión de empleados</h1>
        <p className="text-gray-600 mt-2">Consulta y administra el personal asociado al sistema MIO.</p>
      </div>
      {children}
    </div>
  );
}
