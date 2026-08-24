"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface Tarea {
  id: number;
  titulo: string;
  descripcion: string;
  proyecto: string;
  prioridad: "Alta" | "Media" | "Baja";
  estado: "Pendiente" | "En progreso" | "Completada";
  fecha: string;
}

export default function DashboardTareas() {
  const router = useRouter();

  // Datos precargados
  const [tareas, setTareas] = useState<Tarea[]>([
    {
      id: 1,
      titulo: "Diseñar interfaz de Login y Registro",
      descripcion: "Maquetar formularios responsivos con Tailwind CSS",
      proyecto: "Proyecto Web Next.js",
      prioridad: "Alta",
      estado: "Completada",
      fecha: "20/08/2026",
    },
    {
      id: 2,
      titulo: "Configurar enrutamiento y middleware",
      descripcion: "Organizar rutas protegidas en el directorio app",
      proyecto: "Proyecto Web Next.js",
      prioridad: "Alta",
      estado: "Completada",
      fecha: "22/08/2026",
    },
    {
      id: 3,
      titulo: "Diseñar esquema de base de datos relacional",
      descripcion: "Modelar tablas de usuarios, roles y asignación de tareas",
      proyecto: "Sistema de Gestión",
      prioridad: "Media",
      estado: "En progreso",
      fecha: "23/08/2026",
    },
    {
      id: 4,
      titulo: "Implementar endpoints de API REST",
      descripcion: "Crear rutas API en Next.js para operaciones CRUD de tareas",
      proyecto: "Backend & API",
      prioridad: "Alta",
      estado: "En progreso",
      fecha: "24/08/2026",
    },
    {
      id: 5,
      titulo: "Configurar contenedor Docker para despliegue",
      descripcion: "Generar Dockerfile y archivo docker-compose para el entorno",
      proyecto: "DevOps & Infraestructura",
      prioridad: "Baja",
      estado: "Pendiente",
      fecha: "26/08/2026",
    },
    {
      id: 6,
      titulo: "Optimizar consultas e índices SQL",
      descripcion: "Crear procedimientos almacenados y planes de ejecución",
      proyecto: "Sistema de Gestión",
      prioridad: "Media",
      estado: "Pendiente",
      fecha: "27/08/2026",
    },
  ]);

  const [nuevaTarea, setNuevaTarea] = useState("");
  const [nuevoProyecto, setNuevoProyecto] = useState("");
  const [nuevaPrioridad, setNuevaPrioridad] = useState<"Alta" | "Media" | "Baja">("Media");

  const handleLogout = () => {
    router.push("/login");
  };

  const handleEliminar = (id: number) => {
    setTareas(tareas.filter((t) => t.id !== id));
  };

  const handleAgregar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nuevaTarea.trim()) return;

    const tareaCreada: Tarea = {
      id: Date.now(),
      titulo: nuevaTarea,
      descripcion: "Tarea añadida manualmente desde el panel de administración",
      proyecto: nuevoProyecto || "General",
      prioridad: nuevaPrioridad,
      estado: "Pendiente",
      fecha: new Date().toLocaleDateString("es-ES"),
    };

    setTareas([tareaCreada, ...tareas]);
    setNuevaTarea("");
    setNuevoProyecto("");
  };

  // Contadores de métricas
  const totalTareas = tareas.length;
  const completadas = tareas.filter((t) => t.estado === "Completada").length;
  const enProgreso = tareas.filter((t) => t.estado === "En progreso").length;
  const pendientes = tareas.filter((t) => t.estado === "Pendiente").length;

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col text-slate-800">
      
      {/* 1. Barra de navegación superior (Navbar de la pizarra) */}
      <header className="bg-slate-900 text-white px-6 py-3.5 shadow-md">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-4">
          <div className="font-bold text-lg tracking-wide flex items-center gap-2">
            <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded font-mono">ADM</span>
            <span>Panel de Administracion</span>
          </div>

          <nav className="flex items-center gap-6 text-sm font-medium text-slate-300">
            <Link href="/dashboard" className="hover:text-white transition">Home</Link>
            <Link href="/dashboard" className="text-white border-b-2 border-blue-500 pb-0.5 font-bold">Dashboard</Link>
            <Link href="/dashboard" className="hover:text-white transition">Perfil</Link>
            <Link href="/dashboard" className="hover:text-white transition">Proyectos</Link>
            <Link href="/dashboard" className="hover:text-white transition">Tareas</Link>
            <Link href="/dashboard" className="hover:text-white transition">Usuarios</Link>
          </nav>

          {/* Botón Salir / Logout */}
          <button
            onClick={handleLogout}
            title="Cerrar sesión"
            className="flex items-center gap-2 text-slate-400 hover:text-red-400 transition"
          >
            <span className="text-xs font-semibold">Cerrar sesión</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
          </button>
        </div>
      </header>

      {/* 2. Contenido principal */}
      <main className="max-w-7xl mx-auto w-full p-6 flex-1 flex flex-col gap-6">
        
        {/* Encabezado: Título y Botón "Añadir tarea ⊕" */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200 pb-4">
          <div>
            <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider">Dashboard</span>
            <h1 className="text-2xl font-bold text-slate-900">Tareas del usuario</h1>
            <p className="text-sm text-slate-500 mt-0.5">Gestión y seguimiento de actividades asignadas</p>
          </div>

          <a
            href="#formulario"
            className="bg-blue-600 text-white px-4 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 transition flex items-center gap-2 shadow"
          >
            <span>añadir tarea</span>
            <span className="text-lg font-bold leading-none">⊕</span>
          </a>
        </div>

        {/* 3. Cuadrícula: Tabla principal (Izquierda) + Panel lateral (Derecha) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          
          {/* Tabla de tareas (2 columnas) */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-4 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
              <h2 className="font-bold text-slate-700 text-sm uppercase tracking-wide">Listado de Actividades</h2>
              <span className="text-xs bg-slate-200 text-slate-700 px-2.5 py-0.5 rounded-full font-semibold">
                {totalTareas} registros
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200 uppercase text-xs">
                  <tr>
                    <th className="p-4">Tarea / Descripción</th>
                    <th className="p-4">Proyecto</th>
                    <th className="p-4">Estado</th>
                    <th className="p-4 text-center">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {tareas.map((tarea) => (
                    <tr key={tarea.id} className="hover:bg-slate-50/90 transition">
                      <td className="p-4">
                        <p className="font-semibold text-slate-900">{tarea.titulo}</p>
                        <p className="text-xs text-slate-500 mt-0.5">{tarea.descripcion}</p>
                        <div className="flex gap-2 items-center mt-1.5">
                          <span className="text-[11px] text-slate-400">📅 {tarea.fecha}</span>
                          <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                            tarea.prioridad === "Alta"
                              ? "bg-red-50 text-red-600 border border-red-200"
                              : tarea.prioridad === "Media"
                              ? "bg-amber-50 text-amber-600 border border-amber-200"
                              : "bg-slate-50 text-slate-600 border border-slate-200"
                          }`}>
                            Prioridad {tarea.prioridad}
                          </span>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="font-medium text-slate-700 bg-slate-100 px-2.5 py-1 rounded text-xs">
                          {tarea.proyecto}
                        </span>
                      </td>
                      <td className="p-4">
                        <span
                          className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full ${
                            tarea.estado === "Completada"
                              ? "bg-emerald-100 text-emerald-700"
                              : tarea.estado === "En progreso"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-amber-100 text-amber-700"
                          }`}
                        >
                          {tarea.estado}
                        </span>
                      </td>
                      {/* Acciones de la pizarra: Editar, Eliminar, Ver detalle */}
                      <td className="p-4">
                        <div className="flex items-center justify-center gap-3">
                          {/* Editar */}
                          <button
                            title="Editar tarea"
                            className="p-1.5 rounded text-blue-600 hover:bg-blue-50 transition"
                            onClick={() => alert(`Editar: ${tarea.titulo}`)}
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                          </button>

                          {/* Eliminar */}
                          <button
                            title="Eliminar tarea"
                            className="p-1.5 rounded text-red-500 hover:bg-red-50 transition"
                            onClick={() => handleEliminar(tarea.id)}
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>

                          {/* Ver Detalle */}
                          <button
                            title="Ver detalles"
                            className="p-1.5 rounded text-slate-500 hover:bg-slate-100 transition"
                            onClick={() => alert(`Detalles: ${tarea.titulo}\nProyecto: ${tarea.proyecto}\nEstado: ${tarea.estado}`)}
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Panel Lateral Derecho: Resumen rápido + Formulario */}
          <aside className="flex flex-col gap-6">
            
            {/* Resumen de métricas */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
              <h3 className="font-bold text-slate-800 text-sm uppercase tracking-wide mb-4">Resumen de Estado</h3>
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-lg">
                  <p className="text-xl font-bold text-emerald-700">{completadas}</p>
                  <p className="text-[11px] font-semibold text-emerald-600 mt-1">Listas</p>
                </div>
                <div className="bg-blue-50 border border-blue-200 p-3 rounded-lg">
                  <p className="text-xl font-bold text-blue-700">{enProgreso}</p>
                  <p className="text-[11px] font-semibold text-blue-600 mt-1">En curso</p>
                </div>
                <div className="bg-amber-50 border border-amber-200 p-3 rounded-lg">
                  <p className="text-xl font-bold text-amber-700">{pendientes}</p>
                  <p className="text-[11px] font-semibold text-amber-600 mt-1">Espera</p>
                </div>
              </div>
            </div>

            {/* Formulario para agregar tarea */}
            <div id="formulario" className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
              <h2 className="font-bold text-slate-800 text-base border-b border-slate-100 pb-3 mb-4">
                Nueva Tarea
              </h2>
              
              <form onSubmit={handleAgregar} className="flex flex-col gap-3.5">
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">Título de la actividad</label>
                  <input
                    type="text"
                    placeholder="Ej: Implementar autenticación"
                    value={nuevaTarea}
                    onChange={(e) => setNuevaTarea(e.target.value)}
                    className="w-full border border-slate-300 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">Proyecto asignado</label>
                  <input
                    type="text"
                    placeholder="Ej: Frontend Next.js"
                    value={nuevoProyecto}
                    onChange={(e) => setNuevoProyecto(e.target.value)}
                    className="w-full border border-slate-300 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">Prioridad</label>
                  <select
                    value={nuevaPrioridad}
                    onChange={(e) => setNuevaPrioridad(e.target.value as "Alta" | "Media" | "Baja")}
                    className="w-full border border-slate-300 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                  >
                    <option value="Alta">Alta</option>
                    <option value="Media">Media</option>
                    <option value="Baja">Baja</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full bg-slate-900 text-white py-2.5 rounded-lg text-sm font-semibold hover:bg-slate-800 transition shadow mt-1"
                >
                  Guardar Tarea
                </button>
              </form>
            </div>

          </aside>

        </div>
      </main>
    </div>
  );
}