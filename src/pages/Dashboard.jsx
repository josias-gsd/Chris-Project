import "./Login.css";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import api from "../services/api";
import {
  Search,
  ChevronDown,
  Plus,
  Pencil,
  Trash2,
  Menu,
  LogOut,
  User,
} from "lucide-react";

export default function Dashboard() {
  const [openProfile, setOpenProfile] = useState(false);
  const [openSidebar, setOpenSidebar] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [user, setUser] = useState(null);
  const launches = Array.from({ length: 12 }).map(() => ({
    id: Math.floor(1000 + Math.random() * 9000),
    date: "2025-01-12",
    invoice: "FT-" + Math.floor(10000 + Math.random() * 90000),
    total: (Math.random() * 1000 + 100).toFixed(2),
  }));

  useEffect(() => {
    async function loadUser() {
      try {
        const token = localStorage.getItem("token");
        const res = await api.get("/ver", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(res.data);
        console.log(res.data.name);
      } catch (err) {
        console.error(err);
      }
    }

    loadUser();
  }, []);

  const totalValue = launches
    .reduce((acc, l) => acc + Number(l.total), 0)
    .toFixed(2);

  return (
    <>
      {!user ? (
        <p>Carregando...</p>
      ) : (
        <div
          className="w-screen h-screen bg-gray-100 flex overflow-hidden"
          onClick={() => {
            openSidebar && setOpenSidebar(false);
            openProfile && setOpenProfile(false);
            openModal && setOpenModal(false);
          }}
        >
          {/* SIDEBAR */}
          <aside
            className={`fixed md:static z-30 h-full w-64 p-6 flex flex-col shadow-xl bg-gradient-to-b from-green-800 via-green-700 to-green-600 transition-transform duration-300 ${
              openSidebar
                ? "translate-x-0"
                : "-translate-x-full md:translate-x-0"
            } rounded-tr-xl rounded-br-xl`}
          >
            <h1 className="text-2xl font-bold text-white mb-10 cursor-pointer">
              MeuApp
            </h1>
            <nav className="flex flex-col gap-3 text-green-50 font-medium">
              <a className="bg-white/10 px-4 py-2 rounded-lg cursor-pointer">
                Dashboard
              </a>
              <a className="hover:bg-white/10 px-4 py-2 rounded-lg cursor-pointer">
                Lançamentos
              </a>
              <a className="hover:bg-white/10 px-4 py-2 rounded-lg cursor-pointer">
                Perfil
              </a>
              <a className="hover:bg-white/10 px-4 py-2 rounded-lg cursor-pointer">
                Relatórios
              </a>
              <a className="hover:bg-white/10 px-4 py-2 rounded-lg cursor-pointer">
                Definições
              </a>
              <a className="hover:bg-white/10 px-4 py-2 rounded-lg cursor-pointer">
                Sobre
              </a>
            </nav>
          </aside>

          {/* MAIN */}
          <main className="flex-1 flex flex-col">
            {/* TOP BAR */}
            <header className="bg-white shadow-md px-6 py-4 flex items-center justify-between gap-4 relative rounded-b-xl">
              <div className="flex items-center gap-3">
                <button
                  className="md:hidden"
                  onClick={() => setOpenSidebar((prev) => !prev)}
                >
                  <Menu className="w-6 h-6 text-green-700" />
                </button>
                <h2 className="text-xl font-bold text-green-700">Dashboard</h2>
              </div>

              <div className="flex-1 max-w-md hidden sm:flex items-center bg-gray-100 rounded-2xl px-4">
                <Search className="w-4 h-4 text-gray-500" />
                <input
                  type="text"
                  placeholder="Pesquisar..."
                  className="bg-transparent p-2 w-full focus:outline-none text-sm"
                />
              </div>

              <div
                className="flex items-center gap-2 cursor-pointer"
                onClick={() => setOpenProfile(!openProfile)}
              >
                <span className="font-medium text-gray-700 hidden sm:block">
                  {user.name}
                </span>
                <ChevronDown className="w-4 h-4 text-gray-500" />
                <img
                  src="https://i.pravatar.cc/40"
                  alt="user"
                  className="w-10 h-10 rounded-full"
                />
              </div>

              {/* PROFILE DROPDOWN */}
              {openProfile && (
                <div
                  className="absolute right-6 top-16 w-80 bg-white shadow-xl rounded-2xl p-4 z-40 text-center"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="space-y-2 text-sm text-gray-700 text-center">
                    <p>
                      <strong>Nome:</strong> {user.name}
                    </p>
                    <p>
                      <strong>Contacto:</strong> {user.contacto}
                    </p>
                    <p>
                      <strong>NIF:</strong> {user.nif}
                    </p>
                    <p>
                      <strong>Email:</strong> {user.email}
                    </p>
                    <p>
                      <strong>Descrição:</strong> {user.descricao}
                    </p>
                    <p>
                      <strong>Regime:</strong> {user.regime}
                    </p>
                    <p>
                      <strong>Série:</strong> {user.serie}
                    </p>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <button className="flex-1 flex items-center justify-center gap-2 bg-green-600 text-white py-2 rounded-xl cursor-pointer">
                      <User className="w-4 h-4" /> Editar Perfil
                    </button>
                    <button className="flex items-center justify-center p-2 bg-red-100 text-red-600 rounded-xl cursor-pointer">
                      <LogOut className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </header>

            {/* CONTENT */}
            <motion.div
              className="flex-1 p-6 overflow-y-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {/* GREETING + ADD */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
                <p className="text-gray-700 text-lg">
                  Olá, <span className="font-semibold"> {user.name}</span> 👋
                </p>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpenModal(true);
                  }}
                  className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Adicionar Lançamento
                </button>
              </div>

              {/* TABLE */}
              <div className="bg-white rounded-2xl shadow-md overflow-hidden">
                <div className="max-h-[55vh] overflow-y-auto no-scrollbar">
                  <table className="min-w-full text-sm">
                    <thead className="text-gray-500">
                      <tr>
                        <th className="p-3 text-left">ID</th>
                        <th className="p-3 text-left">Data</th>
                        <th className="p-3 text-left">Factura</th>
                        <th className="p-3 text-left">Total</th>
                        <th className="p-3 text-right">Ações</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {launches.map((l) => (
                        <tr key={l.id} className="hover:bg-gray-50">
                          <td className="p-3">#{l.id}</td>
                          <td className="p-3">{l.date}</td>
                          <td className="p-3">{l.invoice}</td>
                          <td className="p-3 font-semibold">{l.total} STN</td>
                          <td className="p-3 flex justify-end gap-2">
                            <button className="p-2 rounded-lg bg-green-100 text-green-700 cursor-pointer">
                              <Pencil className="w-4 h-4" />
                            </button>
                            <button className="p-2 rounded-lg bg-red-100 text-red-600 cursor-pointer">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* TOTAL */}
                <div className="flex flex-col sm:flex-row items-center justify-between p-4 gap-4 border-t">
                  <p className="text-lg font-semibold">
                    Total do período:{" "}
                    <span className="text-green-700">{totalValue} STN</span>
                  </p>
                  <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-xl cursor-pointer">
                    Enviar
                  </button>
                </div>
              </div>
            </motion.div>
          </main>

          {/* MODAL ADICIONAR LANÇAMENTO */}
          {openModal && (
            <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
              <div
                className="bg-white rounded-2xl p-6 w-80"
                onClick={(e) => e.stopPropagation()}
              >
                <h3 className="text-center text-xl font-bold mb-4">
                  Adicionar Lançamento
                </h3>
                <div className="flex flex-col gap-3">
                  <input
                    type="text"
                    placeholder="Número da Factura"
                    className="p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                  <input
                    type="number"
                    placeholder="Valor Total"
                    className="p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 appearance-none"
                  />
                  <button className="bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl mt-2">
                    Lançar
                  </button>
                  <button
                    onClick={() => setOpenModal(false)}
                    className="text-sm text-gray-500 mt-1 hover:underline"
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            </div>
          )}
          <style>{`
        .no-scrollbar::-webkit-scrollbar { width: 6px; }
        .no-scrollbar::-webkit-scrollbar-track { background: #c4c4c4; }
        .no-scrollbar::-webkit-scrollbar-thumb { background: #c4c4c4; border-radius: 10px; }
        .no-scrollbar::-webkit-scrollbar-button { display: none; }
      `}</style>
        </div>
      )}
    </>
  );
}
