import "./Login.css";
import React, { useState, useEffect, useRef } from "react";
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
  X,
  Edit3,
} from "lucide-react";

export default function Dashboard() {
  const [openProfile, setOpenProfile] = useState(false);
  const [openSidebar, setOpenSidebar] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [user, setUser] = useState(null);
  const [facturas, setFacturas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [numero, setNumero] = useState("");
  const [total, setTotal] = useState("");
  const [openEditProfile, setOpenEditProfile] = useState(false);
  const [editingFactura, setEditingFactura] = useState(null);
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
  const profileData = {
    foto: "https://i.pravatar.cc/100",
  };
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

  async function handleEnviarFacturas() {
    const token = localStorage.getItem("token");

    try {
      await api.post(
        "/enviar",
        {
          month, // 0–11
          year, // 2025
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      // atualizar lista
      setFacturas((prev) =>
        prev.map((f) =>
          f.status === "pendente" ? { ...f, status: "ENVIADA" } : f
        )
      );

      alert("Facturas enviadas com sucesso!");
    } catch (err) {
      console.error(err);
      alert("Erro ao enviar facturas");
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user"); // se estiveres a guardar dados do usuário

    window.location.href = "/";
  };

  async function handleEditFactura() {
    try {
      const token = localStorage.getItem("token");

      const res = await api.put(
        `/actualizar/${editingFactura.id}`,
        { numero, total },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setFacturas((prev) =>
        prev.map((f) => (f.id === editingFactura.id ? res.data : f))
      );

      setOpenModal(false);
      setEditingFactura(null);
      setNumero("");
      setTotal("");
    } catch (err) {
      console.error("Erro ao editar factura:", err);
    }
  }
  /*useEffect(() => {
  const token = localStorage.getItem("token");  quando alguem tenta acessar sem token
  if (!token) {
    window.location.href = "/login";
  }
}, []);
*/
  async function handleDeleteFactura(id) {
    if (!confirm("Tem certeza que deseja eliminar esta factura?")) return;

    try {
      const token = localStorage.getItem("token");

      await api.delete(`/deletar/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setFacturas((prev) => prev.filter((f) => f.id !== id));
    } catch (err) {
      console.error("Erro ao eliminar factura:", err);
    }
  }

  async function handleCreateFactura() {
    if (!numero || !total) {
      alert("Preencha todos os campos");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      const res = await api.post(
        "/criar",
        {
          numero,
          total,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // adiciona a nova factura na tabela sem recarregar
      setFacturas((prev) => [res.data, ...prev]);

      // limpar modal
      setNumero("");
      setTotal("");
      setOpenModal(false);
    } catch (err) {
      console.error("Erro ao criar factura:", err);
      alert("Erro ao criar factura");
    }
  }

  useEffect(() => {
    async function loadFacturas() {
      setLoading(true);

      // 🔥 LIMPA AS FACTURAS AO TROCAR O MÊS
      setFacturas([]);

      try {
        const token = localStorage.getItem("token");

        const res = await api.get("/ver", {
          headers: { Authorization: `Bearer ${token}` },
          params: { month, year },
        });

        setFacturas(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("Erro ao buscar facturas:", err);
        setFacturas([]);
      } finally {
        setLoading(false);
      }
    }

    loadFacturas();
  }, [month, year]);

  useEffect(() => {
    async function loadUser() {
      try {
        const token = localStorage.getItem("token");
        const res = await api.get("/eu", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(res.data);
      } catch (err) {
        console.error(err);
      }
    }

    loadUser();
  }, []);

  const totalValue = facturas
    .reduce((acc, factura) => acc + Number(factura.total), 0)
    .toFixed(2);

  return (
    <>
      {!user ? (
        <p className="text-gray-400 text-center mt-4">Carregando...</p>
      ) : (
        <div
          className="w-screen h-screen bg-gray-100 flex overflow-hidden"
          onClick={() => {
            openSidebar && setOpenSidebar(false);
            openProfile && setOpenProfile(false);
            openModal && setOpenModal(false);
            setEditingFactura(null);
            setNumero("");
            setTotal("");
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
                    <button
                      className="flex-1 flex items-center justify-center gap-2 bg-green-600 text-white py-2 rounded-xl cursor-pointer"
                      onClick={() => setOpenEditProfile(true)}
                    >
                      <User className="w-4 h-4" /> Editar Perfil
                    </button>
                    <button
                      onClick={handleLogout}
                      className="flex items-center justify-center p-2 bg-red-100 text-red-600 rounded-xl cursor-pointer"
                    >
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

                <div className="flex justify-center items-center gap-4 my-6 ">
                  <button
                    onClick={() => handleMonthChange("prev")}
                    className="text-green-800 hover:text-green-900 text-2xl font-semibold cursor-pointer"
                  >
                    ‹
                  </button>

                  <div className="relative" ref={monthMenuRef}>
                    <button
                      onClick={() => setShowMonthMenu((v) => !v)}
                      className="
        px-5 py-2
        rounded-full
        border border-green-700
        text-green-800
        text-sm
        font-medium
        flex items-center justify-center gap-2
        w-[200px]
        bg-white
        shadow-sm
        hover:bg-green-50
        transition cursor-pointer
      "
                    >
                      <span className="flex-1 text-center truncate">
                        {months[month]}, {year}
                      </span>
                      <ChevronDown size={16} className="text-green-700" />
                    </button>

                    {showMonthMenu && (
                      <div
                        className="
          absolute top-11 left-1/2 -translate-x-1/2
          bg-white
          border border-green-200
          rounded-xl
          shadow-xl
          z-50
          w-[200px]
          max-h-60
          overflow-y-auto
        "
                      >
                        {months.map((m, i) => (
                          <button
                            key={m}
                            onClick={() => {
                              setMonth(i);
                              setShowMonthMenu(false);
                            }}
                            className="
              w-full
              px-4 py-2
              text-sm
              text-gray-700
              hover:bg-green-100
              hover:text-green-900
              transition
              text-center cursor-pointer
            "
                          >
                            {m}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() => handleMonthChange("next")}
                    className="text-green-800 hover:text-green-900 text-2xl font-semibold cursor-pointer"
                  >
                    ›
                  </button>
                </div>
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
                        <th className="p-3 text-left">Estado</th>

                        <th className="p-3 text-right">Ações</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {facturas.map((factura) => (
                        <tr key={factura.id} className="hover:bg-gray-50">
                          <td className="p-3">{factura.id}</td>
                          <td className="p-3">
                            {new Date(factura.date).toLocaleDateString("pt-PT")}
                          </td>
                          <td className="p-3">{factura.numero}</td>
                          <td className="p-3 font-semibold">
                            {factura.total} STN
                          </td>
                          <td className="p-3">
                            {factura.status === "pendente" ? (
                              <span className="text-yellow-600 font-semibold">
                                Pendente
                              </span>
                            ) : (
                              <span className="text-green-600 font-semibold">
                                Enviada
                              </span>
                            )}
                          </td>

                          <td className="p-3 flex justify-end gap-2">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setEditingFactura(factura);
                                setNumero(factura.numero);
                                setTotal(factura.total);
                                setOpenModal(true);
                              }}
                              className="p-2 rounded-lg bg-green-100 text-green-700 cursor-pointer"
                            >
                              <Pencil className="w-4 h-4" />
                            </button>

                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDeleteFactura(factura.id);
                              }}
                              className="p-2 rounded-lg bg-red-100 text-red-600 cursor-pointer"
                            >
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
                  <button
                    onClick={handleEnviarFacturas}
                    className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-xl cursor-pointer"
                  >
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
                  {editingFactura ? "Editar Factura" : "Adicionar Lançamento"}
                </h3>

                <div className="flex flex-col gap-3">
                  <input
                    type="text"
                    placeholder="Número da Factura"
                    value={numero}
                    onChange={(e) => setNumero(e.target.value)}
                    className="p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
                  />

                  <input
                    type="number"
                    placeholder="Valor Total"
                    value={total}
                    onChange={(e) => setTotal(e.target.value)}
                    className="p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 appearance-none"
                  />
                  <button
                    onClick={
                      editingFactura ? handleEditFactura : handleCreateFactura
                    }
                    className="bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl mt-2"
                  >
                    {editingFactura ? "Atualizar" : "Lançar"}
                  </button>

                  <button
                    onClick={() => {
                      setOpenModal(false),
                        setEditingFactura(null),
                        setNumero(""),
                        setTotal("");
                    }}
                    className="text-sm text-gray-500 mt-1 hover:underline"
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            </div>
          )}
          {/* EDIT PROFILE MODAL */}
          {openEditProfile && (
            <div
              className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
              onClick={() => setOpenEditProfile(false)}
            >
              <div
                className="bg-green-50 rounded-2xl w-[450px] max-h-[80vh] overflow-y-auto relative shadow-lg"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="sticky top-0 bg-green-50 p-6 rounded-t-2xl">
                  <button
                    className="absolute top-4 right-4 text-black hover:text-gray-700"
                    onClick={() => setOpenEditProfile(false)}
                  >
                    <X size={20} />
                  </button>
                  <h3 className="text-2xl font-bold text-center text-green-800">
                    Editar Perfil
                  </h3>
                </div>

                <div className="flex flex-col items-center gap-4 my-4">
                  <img
                    src={profileData.foto}
                    alt="Foto do usuário"
                    className="w-20 h-20 rounded-full border-2 border-green-600"
                  />
                  <button className="text-green-800 font-medium hover:underline">
                    Alterar Foto
                  </button>
                </div>

                <div className="flex flex-col gap-4 px-6 pb-20">
                  <div className="flex flex-col">
                    <label className="text-green-800 font-medium mb-1">
                      Nome
                    </label>
                    <input
                      type="text"
                      defaultValue={user.name}
                      className="p-3 border border-green-400 rounded-xl focus:ring-2 focus:ring-green-500 text-black bg-transparent"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-green-800 font-medium mb-1">
                      Contacto
                    </label>
                    <input
                      type="text"
                      defaultValue={user.contacto}
                      className="p-3 border border-green-400 rounded-xl focus:ring-2 focus:ring-green-500 text-black bg-transparent"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-green-800 font-medium mb-1">
                      NIF
                    </label>
                    <input
                      type="text"
                      defaultValue={user.nif}
                      className="p-3 border border-green-400 rounded-xl focus:ring-2 focus:ring-green-500 text-black bg-transparent"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-green-800 font-medium mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      defaultValue={user.email}
                      className="p-3 border border-green-400 rounded-xl focus:ring-2 focus:ring-green-500 text-black bg-transparent"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-green-800 font-medium mb-1">
                      Descrição
                    </label>
                    <input
                      type="text"
                      defaultValue={user.descricao}
                      className="p-3 border border-green-400 rounded-xl focus:ring-2 focus:ring-green-500 text-black bg-transparent"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-green-800 font-medium mb-1">
                      Regime
                    </label>
                    <div className="flex gap-3 text-black">
                      {["Isento", "1%", "2%", "5%", "15%"].map((r) => (
                        <label key={r} className="flex items-center gap-1">
                          <input
                            type="radio"
                            name="regime"
                            value={r}
                            className="accent-green-600"
                            defaultChecked={user.regime === r}
                          />{" "}
                          {r}
                        </label>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <label className="text-green-800 font-medium mb-1">
                      Serie
                    </label>
                    <input
                      type="text"
                      defaultValue={user.serie}
                      className="p-3 border border-green-400 rounded-xl focus:ring-2 focus:ring-green-500 text-black bg-transparent"
                    />
                  </div>
                </div>

                <div className="sticky bottom-0 bg-green-50 p-6 rounded-b-2xl">
                  <button className="bg-green-600 hover:bg-green-700 text-white py-2 w-full rounded-xl">
                    Salvar Alterações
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
