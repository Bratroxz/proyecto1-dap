"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";

interface Proyecto {
  id: number;
  nombre: string;
  descripcion: string;
  progreso: number;
  estado: "En desarrollo" | "Finalizado" | "Planificación";
  fechaEntrega: string;
}

export default function ProyectosPage() {
  const router = useRouter();

  const handleLogout = () => {
    router.push("/login");
  };

  const proyectos: Proyecto[] = [
    {
      id: 1,
      nombre: "Sistema Web Next.js & App Router",
      descripcion: "Desarrollo de módulos de login, registro, dashboard y gestión de tareas.",
      progreso: 85,
      estado: "En desarrollo",
      fechaEntrega: "28/08/2026",
    },
    {
      id: 2,
      nombre: "Diseño de Base de Datos Relacional",
      descripcion: "Esquemas SQL, stored procedures, transacciones e índices optimizados.",
      progreso: 100,
      estado: "Finalizado",
      fechaEntrega: "20/08/2026",
    },
    {
      id: 3,
      nombre: "Infraestructura & Contenedores Docker",
      descripcion: "Despliegue y containerización de servicios en contenedores Docker.",
      progreso: 40,
      estado: "Planificación",
      fechaEntrega: "05/09/2026",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col text-slate-800">
      {/* Navbar */}
      <header className="bg-slate-900 text-white px-6 py-3.5 shadow-md">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-4">
          <div className="font-bold text-lg tracking-wide flex items-center gap-2">
            <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded font-mono">ADM</span>
            <span>Panel de Administracion</span>
          </div>

          <nav className="flex items-center gap-6 text-sm font-medium text-slate-300">
            <Link href="/dashboard" className="hover:text-white transition">Home</Link>
            <Link href="/dashboard" className="hover:text-white transition">Dashboard</Link>
            <Link href="/perfil" className="hover:text-white transition">Perfil</Link>
            <Link href="/proyectos" className="text-white border-b-2 border-blue-500 pb-0.5 font-bold">Proyectos</Link>
            <Link href="/dashboard" className="hover:text-white transition">Tareas</Link>
            <Link href="/usuarios" className="hover:text-white transition">Usuarios</Link>
          </nav>

          <button onClick={handleLogout} className="flex items-center gap-2 text-slate-400 hover:text-red-400 transition">
            <span className="text-xs font-semibold">Cerrar sesión</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
          </button>
        </div>
      </header>

      {/* Contenido Proyectos */}
      <main className="max-w-7xl mx-auto w-full p-6 flex-1 flex flex-col gap-6">
        <div className="flex justify-between items-center border-b border-slate-200 pb-4">
          <div>
            <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider">Gestión</span>
            <h1 className="text-2xl font-bold text-slate-900">Listado de Proyectos</h1>
            <p className="text-sm text-slate-500 mt-0.5">Control de avance y fechas límite</p>
          </div>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition shadow">
            + Nuevo Proyecto
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {proyectos.map((proyecto) => (
            <div key={proyecto.id} className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-3">
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                    proyecto.estado === "Finalizado"
                      ? "bg-emerald-100 text-emerald-700"
                      : proyecto.estado === "En desarrollo"
                      ? "bg-blue-100 text-blue-700"
                      : "bg-amber-100 text-amber-700"
                  }`}>
                    {proyecto.estado}
                  </span>
                  <span className="text-xs text-slate-400">📅 {proyecto.fechaEntrega}</span>
                </div>
                <h3 className="font-bold text-slate-900 text-lg mb-2">{proyecto.nombre}</h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">{proyecto.descripcion}</p>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
                  <span>Progreso</span>
                  <span>{proyecto.progreso}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                  <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${proyecto.progreso}%` }}></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}