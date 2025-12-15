import React from "react";
import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import api from "../services/api";

export default function LoginPage() {
  const inputNif = useRef();
  const inputPassword = useRef();
  const navigate = useNavigate();

  async function login() {
    try {
      //const formData = new FormData();
      // formData.append("nif", inputNif.current.value);

      //formData.append("password", inputPassword.current.value);

      const res = await api.post("/login", {
        nif: inputNif.current.value,
        password: inputPassword.current.value,
      });
      console.log(res.data.token);
      localStorage.setItem("token", res.data.token);
      //const novoId = res.data.id;
      console.log("olá entrou");
      navigate(`/dashboard`);
    } catch (err) {
      console.error("Erro ao registrar:", err);
      alert("Erro ao enviar dados. Verifique o console para mais detalhes.");
    }
  }
  return (
    <div className="w-screen min-h-screen flex items-center justify-center bg-gradient-to-br from-green-400 via-green-500 to-green-700 p-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white/90 backdrop-blur-lg shadow-2xl rounded-2xl w-full max-w-md p-8"
      >
        <h2 className="text-3xl font-bold text-center text-green-700 mb-6">
          Login
        </h2>

        <form className="flex flex-col gap-4">
          <div className="flex flex-col w-full">
            <label className="text-gray-700 font-medium mb-1">NIF</label>
            <input
              type="text"
              ref={inputNif}
              className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 text-black"
              placeholder="Seu NIF"
            />
          </div>

          <div className="flex flex-col w-full">
            <label className="text-gray-700 font-medium mb-1">Senha</label>
            <input
              type="password"
              ref={inputPassword}
              className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 text-black"
              placeholder="Sua senha"
            />
          </div>
          <a
            href="#"
            className="text-sm text-green-700 hover:underline text-right mt-2 block"
          >
            Esqueceu a palavra-passe?
          </a>
          <button
            type="button"
            onClick={login}
            className="mt-4 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl shadow-lg transition duration-300"
          >
            Entrar
          </button>
        </form>

        <p className="text-center text-gray-600 mt-6 text-sm">
          Não tem conta?{" "}
          <a href="/registrar" className="text-green-700 font-semibold">
            Registre-se
          </a>
        </p>
      </motion.div>
    </div>
  );
}
