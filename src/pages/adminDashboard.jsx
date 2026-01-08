import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  Search,
  ChevronDown,
  Menu,
  LogOut,
  ShieldCheck,
  X,
} from "lucide-react";
import api from "../services/api";

export default function AdminDashboard() {
  const [openProfile, setOpenProfile] = useState(false);
  const [openSidebar, setOpenSidebar] = useState(false);
  const [openModal, setOpenModal] = useState(null);
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [month, setMonth] = useState(new Date().getMonth());
  const [year, setYear] = useState(new Date().getFullYear());
  const [showMonthMenu, setShowMonthMenu] = useState(false);

  const monthMenuRef = useRef(null);
  const months = [
    "Janeiro",
    "Fevereiro",
    "Março",
    "Abril",
    "Maio",
    "Junho",
    "Julho",
    "Agosto",
    "Setembro",
    "Outubro",
    "Novembro",
    "Dezembro",
  ];

  const handleMonthChange = (direction) => {
    setMonth((m) => {
      let newMonth = direction === "prev" ? m - 1 : m + 1;
      let newYear = year;
      if (newMonth < 0) {
        newMonth = 11;
        newYear = year - 1;
      } else if (newMonth > 11) {
        newMonth = 0;
        newYear = year + 1;
      }
      setYear(newYear);
      return newMonth;
    });
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        monthMenuRef.current &&
        !monthMenuRef.current.contains(event.target)
      ) {
        setShowMonthMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const totalPeriodo = submissions
    .reduce((acc, f) => acc + Number(f.total), 0)
    .toFixed(2);

  // -----------------------------
  // Carrega todas as facturas do backend para o admin
  // -----------------------------
  useEffect(() => {
    async function loadSubmissions() {
      try {
        const token = localStorage.getItem("token");
        console.log("mês,ano:", month, year);
        const res = await api.get("admin/envios", {
          headers: { Authorization: `Bearer ${token}` },
          params: { month: month, year: year }, // mês e ano selecionados
        });
        setSubmissions(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("Erro ao buscar facturas do admin:", err);
        setSubmissions([]); // evita quebrar o map
      } finally {
        setLoading(false);
      }
    }
    loadSubmissions();
  }, [month, year]);

  if (loading) return <p className="text-white p-6">Carregando dados...</p>;

  return (
    <div
      className="w-screen h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 flex overflow-hidden text-slate-100"
      onClick={() => {
        setOpenProfile(false);
        setOpenSidebar(false);
        setOpenModal(null);
      }}
    >
      {/* SIDEBAR */}
      <aside
        className={`fixed md:static z-30 h-full w-64 p-6 flex flex-col shadow-2xl bg-gradient-to-b from-slate-900 via-slate-950 to-black transition-transform duration-300 ${
          openSidebar ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <h1 className="text-2xl font-bold text-green-400 mb-10">Admin Panel</h1>
        <nav className="flex flex-col gap-3 font-medium">
          <a className="bg-white/10 px-4 py-2 rounded-lg cursor-pointer">
            Visão Geral
          </a>
          <a className="hover:bg-white/10 px-4 py-2 rounded-lg cursor-pointer">
            Lançamentos
          </a>
          <a className="hover:bg-white/10 px-4 py-2 rounded-lg cursor-pointer">
            Utilizadores
          </a>
          <a className="hover:bg-white/10 px-4 py-2 rounded-lg cursor-pointer">
            Relatórios
          </a>
          <a className="hover:bg-white/10 px-4 py-2 rounded-lg cursor-pointer">
            Configurações
          </a>
        </nav>
      </aside>

      {/* MAIN */}
      <main className="flex-1 flex flex-col">
        {/* TOP BAR */}
        <header
          className="bg-slate-900 shadow-lg px-6 py-4 flex items-center justify-between gap-4 relative"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center gap-3">
            <button
              className="md:hidden cursor-pointer"
              onClick={() => setOpenSidebar((prev) => !prev)}
            >
              <Menu className="w-6 h-6 text-green-400" />
            </button>
            <h2 className="text-xl font-bold text-green-400">
              Dashboard Administrativo
            </h2>
          </div>

          <div className="flex-1 max-w-md hidden sm:flex items-center bg-slate-800 rounded-3xl px-4">
            <Search className="w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Pesquisar lançamentos..."
              className="bg-transparent p-2 w-full focus:outline-none text-sm text-slate-200"
            />
          </div>

          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => setOpenProfile(!openProfile)}
          >
            <span className="font-medium text-slate-200 hidden sm:block">
              Administrador
            </span>
            <ChevronDown className="w-4 h-4 text-slate-400" />
            <div className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
          </div>
        </header>

        {/* CONTENT */}
        <div className="flex-1 p-6 overflow-y-auto">
          <p className="mb-2 text-slate-300">
            Olá,{" "}
            <span className="font-semibold text-green-400">Administrador</span>{" "}
            👋
          </p>
          <div className="flex items-center justify-center gap-3">
            <button
              className="text-slate-300 hover:text-white cursor-pointer text-2xl"
              onClick={() => handleMonthChange("prev")}
            >
              ‹
            </button>
            <div className="relative" ref={monthMenuRef}>
              <button
                onClick={() => setShowMonthMenu((v) => !v)}
                className="px-4 py-1 rounded-full border border-green-600 text-green-400 text-sm flex items-center justify-center gap-2 cursor-pointer w-[180px] truncate"
              >
                <span className="flex-1 text-center truncate">
                  {months[month]}, {year}
                </span>
                <ChevronDown size={16} className="flex-shrink-0" />
              </button>
              {showMonthMenu && (
                <div className="absolute top-9 left-1/2 -translate-x-1/2 bg-slate-900 rounded-xl shadow-lg p-3 flex flex-col gap-2 z-50 w-[180px]">
                  {months.map((m, i) => (
                    <button
                      key={m}
                      onClick={() => {
                        setMonth(i);
                        setShowMonthMenu(false);
                      }}
                      className="px-3 py-1 rounded-lg hover:bg-slate-700 text-sm text-left w-full text-center truncate"
                    >
                      {m}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <button
              className="text-slate-300 hover:text-white cursor-pointer text-2xl"
              onClick={() => handleMonthChange("next")}
            >
              ›
            </button>
          </div>
          <div className="flex justify-between items-center mb-4">
            <span></span>
            <h3 className="text-lg font-semibold text-slate-200">
              Lançamentos enviados pelos utilizadores
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {submissions.map((s) => (
              <div
                key={s.id}
                className="bg-slate-900 rounded-2xl shadow-lg p-5 hover:bg-slate-800 transition cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenModal(s);
                }}
              >
                <div className="text-sm text-slate-400 mb-2">ID: {s.id}</div>
                <p className="font-semibold text-green-400">{s.user.name}</p>
                <p className="text-sm text-slate-300">NIF: {s.user.nif}</p>
                <p className="text-sm text-slate-300">Email: {s.user.email}</p>
                <p className="text-sm text-slate-400">
                  Enviado em:{" "}
                  {new Date(s.createdAt).toLocaleDateString("pt-PT")}
                </p>

                <div className="mt-4 text-right">
                  <p className="text-xl font-bold text-green-500">
                    {Number(s.total).toFixed(2)} STN
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* MODAL */}
        {openModal && (
          <div
            className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
            onClick={() => setOpenModal(null)}
          >
            <div
              className="bg-slate-900 rounded-2xl p-8 w-96 text-center relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="absolute top-4 right-4 text-slate-300 hover:text-white"
                onClick={() => setOpenModal(null)}
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src="https://i.pravatar.cc/100"
                className="w-24 h-24 rounded-full mx-auto mb-4"
              />
              <h3 className="text-2xl font-bold text-green-400 mb-2">
                {openModal.user.name}
              </h3>
              <p className="text-sm text-slate-300">
                NIF: {openModal.user.nif}
              </p>
              <p className="text-sm text-slate-300">
                Email: {openModal.user.email}
              </p>
              <p className="text-sm text-slate-300">
                Contacto: {openModal.user.contacto}
              </p>
              <p className="text-sm text-slate-300">Serie: {openModal.serie}</p>
              <p className="text-sm text-slate-300">
                Regime: {openModal.user.regime}
              </p>
              <p className="text-sm text-slate-300 mt-2">
                Descrição: {openModal.user.descricao}
              </p>
              <p className="text-sm text-slate-400 mt-2">
                Factura: {openModal.numero}
              </p>
              <p className="text-sm text-slate-400">
                Data: {new Date(openModal.date).toLocaleDateString()}
              </p>
              <p className="text-2xl font-bold text-green-500 mt-4">
                {Number(openModal.total).toFixed(2)} STN
              </p>

              <button className="mt-5 bg-green-600 hover:bg-green-700 text-white py-2 w-full rounded-xl cursor-pointer">
                Gerar PDF
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
