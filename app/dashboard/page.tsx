"use client";

import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();

  const handleLogout = () => {
    router.push("/login");
  };

  return (
    <main className="min-h-screen bg-slate-100 flex flex-col">
      {/* Barra de navegación superior */}
      <header className="bg-white shadow-sm py-4 px-8 flex justify-between items-center">
        <h1 className="text-xl font-bold text-slate-800">Panel Principal</h1>
        <button
          onClick={handleLogout}
          className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-700 transition-colors"
        >
          Cerrar Sesión
        </button>
      </header>

      {/* Contenido principal */}
      <div className="p-8 max-w-4xl mx-auto w-full flex-1">
        <div className="bg-white rounded-xl shadow p-6 mb-6">
          <h2 className="text-2xl font-bold text-slate-800 mb-2">¡Bienvenido al Sistema!</h2>
          <p className="text-slate-600">
            Has iniciado sesión correctamente. Esta es la vista protegida del usuario.
          </p>
        </div>

        {/* Tarjetas de ejemplo */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-5 rounded-xl shadow border-l-4 border-blue-500">
            <h3 className="font-semibold text-slate-700">Estado</h3>
            <p className="text-xl font-bold text-slate-900 mt-2">Activo</p>
          </div>
          <div className="bg-white p-5 rounded-xl shadow border-l-4 border-green-500">
            <h3 className="font-semibold text-slate-700">Tareas</h3>
            <p className="text-xl font-bold text-slate-900 mt-2">Completadas</p>
          </div>
          <div className="bg-white p-5 rounded-xl shadow border-l-4 border-purple-500">
            <h3 className="font-semibold text-slate-700">Rol</h3>
            <p className="text-xl font-bold text-slate-900 mt-2">Estudiante</p>
          </div>
        </div>
      </div>
    </main>
  );
}