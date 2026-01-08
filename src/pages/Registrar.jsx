import React from "react";
import { useEffect, useState, useRef } from "react";

import api from "../services/api";

import { motion } from "framer-motion";
import "./Login.css";

export default function RegisterPage() {
  const [regime, setRegime] = useState("Isento");
  const inputNome = useRef();
  const inputEmail = useRef();
  const inputNif = useRef();
  const inputContacto = useRef();
  const inputPassword = useRef();
  const inputSerie = useRef();
  const inputDescricao = useRef();
  const inputRegime = useRef();

  async function registrar() {
    try {
      const formData = new FormData();
      formData.append("name", inputNome.current.value);
      formData.append("email", inputEmail.current.value);
      formData.append("password", inputPassword.current.value);
      formData.append("nif", inputNif.current.value);
      formData.append("contacto", inputContacto.current.value);
      formData.append("serie", inputSerie.current.value);
      formData.append("descricao", inputDescricao.current.value);
      formData.append("regime", regime); // string

      const res = await api.post("/cadastrar", formData, {
        headers: { "Content-Type": "application/json" },
      });

      const novoId = res.data.id;
      console.log(novoId);
      navigate(`/`);
    } catch (err) {
      console.error("Erro ao registrar:", err);
      alert("Erro ao enviar dados. Verifique o console para mais detalhes.");
    }
  }
  return (
    <div className="w-screen min-h-screen flex items-center justify-center bg-white p-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white shadow-2xl rounded-2xl w-full max-w-lg p-8"
      >
        <h2 className="text-3xl font-bold text-center text-green-700 mb-6">
          Registar Empresa
        </h2>

        <form className="flex flex-col gap-4 max-h-[70vh] overflow-y-auto pr-2 no-scrollbar">
          {/* Nome da Empresa */}
          <div className="flex flex-col w-full">
            <label className="text-green-700 font-medium mb-1">
              Nome da Empresa
            </label>
            <input
              type="text"
              ref={inputNome}
              className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 text-black"
              placeholder="Digite o nome da empresa"
            />
          </div>

          {/* Email */}
          <div className="flex flex-col w-full">
            <label className="text-green-700 font-medium mb-1">Email</label>
            <input
              type="email"
              ref={inputEmail}
              className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 text-black"
              placeholder="Digite o email"
            />
          </div>

          {/* Senha + Confirmar Senha Inline */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 w-full">
            <div className="flex flex-col w-full">
              <label className="text-green-700 font-medium mb-1">Senha</label>
              <input
                type="password"
                ref={inputPassword}
                className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 text-black"
                placeholder="Digite a senha"
              />
            </div>

            <div className="flex flex-col w-full">
              <label className="text-green-700 font-medium mb-1">
                Confirmar Senha
              </label>
              <input
                type="password"
                className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 text-black"
                placeholder="Confirme a senha"
              />
            </div>
          </div>

          {/* NIF */}
          <div className="flex flex-col w-full">
            <label className="text-green-700 font-medium mb-1">NIF</label>
            <input
              type="text"
              ref={inputNif}
              className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 text-black"
              placeholder="NIF da empresa"
            />
          </div>

          {/* Contacto */}
          <div className="flex flex-col w-full">
            <label className="text-green-700 font-medium mb-1">Contacto</label>
            <input
              type="tel"
              ref={inputContacto}
              className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 text-black"
              placeholder="Número de contacto"
            />
          </div>

          {/* Série */}
          <div className="flex flex-col w-full">
            <label className="text-green-700 font-medium mb-1">Sua Série</label>
            <input
              type="text"
              ref={inputSerie}
              className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 text-black"
              placeholder="Ex: A1, B2..."
            />
          </div>

          {/* Descrição */}
          <div className="flex flex-col w-full">
            <label className="text-green-700 font-medium mb-1">
              Descrição da Actividade
            </label>
            <textarea
              ref={inputDescricao}
              className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 text-black h-24"
              placeholder="Descreva brevemente a actividade da empresa"
            ></textarea>
          </div>

          {/* Regime */}
          <div>
            <label className="text-green-700 font-medium">Regime</label>
            <div className="mt-2 grid grid-cols-2 gap-2 text-black">
              {["Isento", "1%", "2%", "5%", "15%"].map((item, idx) => (
                <label
                  key={idx}
                  className="flex items-center gap-2 bg-gray-100 p-2 rounded-lg cursor-pointer hover:bg-gray-200"
                >
                  <input
                    type="radio"
                    name="regime"
                    value={item}
                    onChange={(e) => setRegime(e.target.value)} // cria um state: const [regime, setRegime] = useState("Isento");
                    className="w-4 h-4 text-green-600"
                  />
                  <span>{item}</span>
                </label>
              ))}
            </div>
          </div>

          <button
            type="submit"
            onClick={registrar}
            className="mt-4 bg-green-600 text-white hover:bg-green-700 font-semibold py-3 rounded-xl shadow-lg transition duration-300"
          >
            Registar
          </button>
        </form>

        <p className="text-center text-green-700 mt-6 text-sm">
          Já tem conta?
          <a
            href="/"
            className="text-green-700 font-semibold ml-1 hover:underline"
          >
            Entrar
          </a>
        </p>
      </motion.div>
    </div>
  );
}
