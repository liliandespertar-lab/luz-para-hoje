"use client";

import { useState } from "react";
import { auth } from "@/lib/firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";

export default function EntrarPage() {
  const [modo, setModo] = useState("entrar");
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [status, setStatus] = useState("");

  async function enviar(e) {
    e.preventDefault();
    setStatus(modo === "entrar" ? "Entrando..." : "Criando conta...");

    try {
      if (modo === "entrar") {
        await signInWithEmailAndPassword(auth, email, senha);
      } else {
        const credencial = await createUserWithEmailAndPassword(
          auth,
          email,
          senha
        );

        await updateProfile(credencial.user, {
          displayName: nome,
        });
      }
    } catch (erro) {
      console.error(erro);
      setStatus("Não foi possível continuar. Verifique os dados.");
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#98785f] via-[#d8b7a0] to-[#8ba6b8] flex items-center justify-center px-5">
      <div className="w-full max-w-md rounded-3xl bg-white/70 backdrop-blur-sm p-7 shadow-2xl text-[#3d3225]">
        <h1 className="text-4xl font-bold text-center mb-2">
          Luz para Hoje
        </h1>

        <p className="text-center font-bold mb-6">
          uma mensagem para iluminar o seu dia
        </p>

        <div className="grid grid-cols-2 gap-3 mb-6">
          <button
            type="button"
            onClick={() => setModo("entrar")}
            className={`rounded-2xl py-3 font-bold ${
              modo === "entrar"
                ? "bg-[#3d3225] text-white"
                : "bg-white/70 text-[#3d3225]"
            }`}
          >
            Entrar
          </button>

          <button
            type="button"
            onClick={() => setModo("cadastrar")}
            className={`rounded-2xl py-3 font-bold ${
              modo === "cadastrar"
                ? "bg-[#3d3225] text-white"
                : "bg-white/70 text-[#3d3225]"
            }`}
          >
            Criar conta
          </button>
        </div>

        {status && (
          <div className="mb-4 rounded-xl bg-white/70 p-3 text-center font-bold">
            {status}
          </div>
        )}

        <form onSubmit={enviar} className="space-y-4">
          {modo === "cadastrar" && (
            <Campo
              label="Nome"
              value={nome}
              onChange={setNome}
              required
            />
          )}

          <Campo
            label="E-mail"
            type="email"
            value={email}
            onChange={setEmail}
            required
          />

          <Campo
            label="Senha"
            type="password"
            value={senha}
            onChange={setSenha}
            required
          />

          <button
            type="submit"
            className="w-full rounded-2xl bg-[#3d3225] text-white py-3 font-bold"
          >
            {modo === "entrar" ? "Entrar" : "Criar conta"}
          </button>
        </form>
      </div>
    </div>
  );
}

function Campo({ label, value, onChange, type = "text", required = false }) {
  return (
    <label className="block">
      <span className="text-sm font-bold">{label}</span>

      <input
        type={type}
        className="mt-1 w-full rounded-2xl border bg-white/80 p-3 font-bold text-[#3d3225]"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
      />
    </label>
  );
}