"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";

export default function PerfilPage() {
  const router = useRouter();

  const handleLogout = () => {
    router.push("/login");
  };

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
            <Link href="/perfil" className="text-white border-b-2 border-blue-500 pb-0.5 font-bold">Perfil</Link>
            <Link href="/proyectos" className="hover:text-white transition">Proyectos</Link>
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

      {/* Contenido Perfil */}
      <main className="max-w-7xl mx-auto w-full p-6 flex-1 flex flex-col gap-6">
        <div>
          <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider">Configuración</span>
          <h1 className="text-2xl font-bold text-slate-900">Perfil de Usuario</h1>
          <p className="text-sm text-slate-500 mt-0.5">Información general de la cuenta y preferencias</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Tarjeta de usuario */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col items-center text-center">
            <div className="w-24 h-24 rounded-full bg-blue-600 text-white font-bold text-3xl flex items-center justify-center shadow-md mb-4">
              BT
            </div>
            <h2 className="text-xl font-bold text-slate-900">Brayan Troncoso</h2>
            <p className="text-sm text-blue-600 font-medium">Estudiante / Desarrollador</p>
            <span className="mt-2 text-xs bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full font-semibold">
              Cuenta Activa
            </span>

            <div className="w-full border-t border-slate-100 mt-6 pt-4 text-left text-xs space-y-2 text-slate-600">
              <p><strong>Ubicación:</strong> Santa Cruz, Bolivia</p>
              <p><strong>Email:</strong> brayan@ejemplo.com</p>
              <p><strong>Miembro desde:</strong> Agosto 2026</p>
            </div>
          </div>

          {/* Detalles del sistema */}
          <div className="md:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h3 className="font-bold text-slate-800 text-base border-b border-slate-100 pb-3 mb-4">
              Información de la Cuenta
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                <span className="text-xs text-slate-500 block">Rol en la plataforma</span>
                <span className="font-semibold text-slate-800">Administrador / Estudiante</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                <span className="text-xs text-slate-500 block">Proyectos Asignados</span>
                <span className="font-semibold text-slate-800">4 Activos</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                <span className="text-xs text-slate-500 block">Tareas completadas</span>
                <span className="font-semibold text-slate-800">12 realizadas</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                <span className="text-xs text-slate-500 block">Tecnologías principales</span>
                <span className="font-semibold text-slate-800">Next.js · Tailwind · React</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}