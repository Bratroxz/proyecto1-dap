"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";

export default function Login() {
  const router = useRouter();
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault(); // Evita que se recargue la página
    
    // Si escribió algo, lo mandamos al dashboard
    if (usuario.trim() !== "" && password.trim() !== "") {
      router.push("/dashboard");
    } else {
      alert("Por favor completa los campos");
    }
  };

  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-slate-100 p-4">
      <div className="flex flex-col md:flex-row w-full max-w-2xl bg-white rounded-xl shadow-lg overflow-hidden">
        
        {/* Formulario */}
        <div className="w-full md:w-1/2 p-8 flex flex-col justify-center">
          <h1 className="text-2xl font-bold text-slate-800 mb-6">Iniciar Sesión</h1>
          
          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Usuario"
              value={usuario}
              onChange={(e) => setUsuario(e.target.value)}
              className="border border-slate-300 rounded-lg p-2.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-600"
            />
            <input
              type="password"
              placeholder="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border border-slate-300 rounded-lg p-2.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-600"
            />
            <button
              type="submit"
              className="bg-[#313638] text-white py-2.5 rounded-lg font-semibold hover:bg-slate-700 transition-colors"
            >
              Ingresar
            </button>
          </form>

          <p className="text-sm text-slate-600 mt-4 text-center">
            ¿No tienes cuenta?{" "}
            <Link href="/register" className="text-blue-600 hover:underline font-medium">
              Regístrate
            </Link>
          </p>
        </div>

        {/* Panel lateral decorativo */}
        <div className="w-full md:w-1/2 bg-[#313638] text-white p-8 flex flex-col justify-center items-center text-center">
          <h2 className="text-xl font-bold mb-2">¡Bienvenido!</h2>
          <p className="text-slate-300 text-sm">
            Ingresa tus datos para acceder a tu panel de control del sistema.
          </p>
        </div>

      </div>
    </main>
  );
}