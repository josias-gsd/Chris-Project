import React from "react";
import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import "./Login.css";

export default function RegisterPage() {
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
              className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 text-black"
              placeholder="Digite o nome da empresa"
            />
          </div>

          {/* Email */}
          <div className="flex flex-col w-full">
            <label className="text-green-700 font-medium mb-1">Email</label>
            <input
              type="email"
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
              className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 text-black"
              placeholder="NIF da empresa"
            />
          </div>

          {/* Contacto */}
          <div className="flex flex-col w-full">
            <label className="text-green-700 font-medium mb-1">Contacto</label>
            <input
              type="text"
              className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 text-black"
              placeholder="Número de contacto"
            />
          </div>

          {/* Série */}
          <div className="flex flex-col w-full">
            <label className="text-green-700 font-medium mb-1">Sua Série</label>
            <input
              type="text"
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
              className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 text-black h-24"
              placeholder="Descreva brevemente a actividade da empresa"
            ></textarea>
          </div>

          {/* Regime */}
          <div>
            <label className="text-green-700 font-medium">Regime</label>
            <div className="grid grid-cols-2 gap-2 mt-2 text-black">
              {["Isento", "1%", "2%", "5%", "15%"].map((item, idx) => (
                <label
                  key={idx}
                  className="flex items-center gap-2 bg-gray-100 p-2 rounded-lg cursor-pointer hover:bg-gray-200"
                >
                  <input type="checkbox" className="w-4 h-4 text-green-600" />
                  <span>{item}</span>
                </label>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="mt-4 bg-green-600 text-white hover:bg-green-700 font-semibold py-3 rounded-xl shadow-lg transition duration-300"
          >
            Registar
          </button>
        </form>

        <p className="text-center text-green-700 mt-6 text-sm">
          Já tem conta?
          <a
            href="/login"
            className="text-green-700 font-semibold ml-1 hover:underline"
          >
            Entrar
          </a>
        </p>
      </motion.div>
    </div>
  );
}
