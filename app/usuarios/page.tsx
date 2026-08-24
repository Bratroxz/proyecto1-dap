"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface Usuario {
  id: number;
  nombre: string;
  correo: string;
  rol: "Administrador" | "Desarrollador" | "Diseñador" | "Estudiante";
  estado: "Activo" | "Inactivo";
}

export default function UsuariosPage() {
  const router = useRouter();

  const handleLogout = () => {
    router.push("/login");
  };

  const [usuarios] = useState<Usuario[]>([
    { id: 1, nombre: "Brayan Troncoso", correo: "brayan@ejemplo.com", rol: "Administrador", estado: "Activo" },
    { id: 2, nombre: "Carlos Mendoza", correo: "carlos.m@ejemplo.com", rol: "Desarrollador", estado: "Activo" },
    { id: 3, nombre: "Valeria Rios", correo: "valeria.r@ejemplo.com", rol: "Diseñador", estado: "Activo" },
    { id: 4, nombre: "Andrés Silva", correo: "andres.s@ejemplo.com", rol: "Estudiante", estado: "Inactivo" },
  ]);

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
            <Link href="/proyectos" className="hover:text-white transition">Proyectos</Link>
            <Link href="/dashboard" className="hover:text-white transition">Tareas</Link>
            <Link href="/usuarios" className="text-white border-b-2 border-blue-500 pb-0.5 font-bold">Usuarios</Link>
          </nav>

          <button onClick={handleLogout} className="flex items-center gap-2 text-slate-400 hover:text-red-400 transition">
            <span className="text-xs font-semibold">Cerrar sesión</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
          </button>
        </div>
      </header>

      {/* Contenido Usuarios */}
      <main className="max-w-7xl mx-auto w-full p-6 flex-1 flex flex-col gap-6">
        <div className="flex justify-between items-center border-b border-slate-200 pb-4">
          <div>
            <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider">Directorio</span>
            <h1 className="text-2xl font-bold text-slate-900">Usuarios del Sistema</h1>
            <p className="text-sm text-slate-500 mt-0.5">Control de cuentas y accesos asignados</p>
          </div>
          <button className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-slate-800 transition shadow">
            + Registrar Usuario
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200 uppercase text-xs">
              <tr>
                <th className="p-4">Usuario</th>
                <th className="p-4">Correo</th>
                <th className="p-4">Rol</th>
                <th className="p-4">Estado</th>
                <th className="p-4 text-center">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {usuarios.map((u) => (
                <tr key={u.id} className="hover:bg-slate-50 transition">
                  <td className="p-4 font-semibold text-slate-900">{u.nombre}</td>
                  <td className="p-4 text-slate-600">{u.correo}</td>
                  <td className="p-4 font-medium text-slate-700">{u.rol}</td>
                  <td className="p-4">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                      u.estado === "Activo" ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"
                    }`}>
                      {u.estado}
                    </span>
                  </td>
                  <td className="p-4 text-center">
                    <button className="text-blue-600 hover:text-blue-800 text-xs font-semibold mr-3">Editar</button>
                    <button className="text-red-500 hover:text-red-700 text-xs font-semibold">Desactivar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}