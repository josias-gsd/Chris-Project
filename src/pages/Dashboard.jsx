import React from "react";
import { motion } from "framer-motion";
import "./Login.css";

export default function Dashboard() {
  return (
    <div className="w-screen min-h-screen bg-gray-100 p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto"
      >
        {/* NAVBAR */}
        <nav className="w-full bg-white shadow-md rounded-xl p-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-green-700">Dashboard</h1>
          <div className="hidden md:flex gap-6 text-green-700 font-medium">
            <a href="#perfil" className="hover:text-green-800">
              Perfil
            </a>
            <a href="#empresa" className="hover:text-green-800">
              Empresa
            </a>
            <a href="#regime" className="hover:text-green-800">
              Regime
            </a>
            <a href="#logout" className="hover:text-red-500">
              Sair
            </a>
          </div>
        </nav>

        {/* SECTION PERFIL */}
        <section id="perfil" className="mt-6 bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-xl font-bold text-green-700 mb-4">
            Informações Pessoais
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-black">
            <div>
              <p className="text-sm text-gray-500">Email</p>
              <p className="font-semibold">empresa@email.com</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Contacto</p>
              <p className="font-semibold">+239 900 0000</p>
            </div>
          </div>
        </section>

        {/* SECTION EMPRESA */}
        <section
          id="empresa"
          className="mt-6 bg-white p-6 rounded-xl shadow-md"
        >
          <h2 className="text-xl font-bold text-green-700 mb-4">
            Dados da Empresa
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-black">
            <div>
              <p className="text-sm text-gray-500">Nome da Empresa</p>
              <p className="font-semibold">Minha Empresa Lda</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">NIF</p>
              <p className="font-semibold">123456789</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Série</p>
              <p className="font-semibold">A1</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Descrição</p>
              <p className="font-semibold">Actividade Comercial</p>
            </div>
          </div>
        </section>

        {/* SECTION REGIME */}
        <section id="regime" className="mt-6 bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-xl font-bold text-green-700 mb-4">
            Regime Aplicado
          </h2>
          <div className="flex flex-wrap gap-2">
            {["Isento", "1%", "2%", "5%", "15%"].map((item, idx) => (
              <span
                key={idx}
                className="px-4 py-2 bg-green-100 text-green-700 rounded-full font-medium"
              >
                {item}
              </span>
            ))}
          </div>
        </section>
      </motion.div>
    </div>
  );
}
