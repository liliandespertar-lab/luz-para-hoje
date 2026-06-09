"use client";

import { useEffect, useState } from "react";
import { auth } from "@/lib/firebase";
import { uploadImagem } from "@/lib/uploadService";
import { getTemaVisual, salvarTemaVisual } from "@/lib/visualService";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";

export default function VisualAdminPage() {
  const [usuario, setUsuario] = useState(null);
  const [verificando, setVerificando] = useState(true);
  const [status, setStatus] = useState("");

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const [tema, setTema] = useState({
    fundoHome: "",
    fundoPrece: "",
    fundoMantra: "",
    fundoHistorico: "",
    fundoAdmin: "",
    logo: "",
  });

  const [arquivos, setArquivos] = useState({
    fundoHome: null,
    fundoPrece: null,
    fundoMantra: null,
    fundoHistorico: null,
    fundoAdmin: null,
    logo: null,
  });

  useEffect(() => {
    const cancelar = onAuthStateChanged(auth, async (user) => {
      setUsuario(user);
      setVerificando(false);

      if (user) {
        const dados = await getTemaVisual();
        setTema((atual) => ({ ...atual, ...dados }));
      }
    });

    return () => cancelar();
  }, []);

  function escolherArquivo(campo, file) {
    setArquivos((atual) => ({
      ...atual,
      [campo]: file,
    }));
  }

  function removerImagem(campo) {
    setTema((atual) => ({
      ...atual,
      [campo]: "",
    }));

    setArquivos((atual) => ({
      ...atual,
      [campo]: null,
    }));

    setStatus("Imagem removida. Clique em Salvar Configurações Visuais.");
  }

  async function entrar(e) {
    e.preventDefault();
    setStatus("Entrando...");

    try {
      await signInWithEmailAndPassword(auth, email, senha);
      setStatus("");
      setSenha("");
    } catch (erro) {
      console.error(erro);
      setStatus("E-mail ou senha inválidos.");
    }
  }

  async function sair() {
    await signOut(auth);
  }

  async function salvar(e) {
    e.preventDefault();
    setStatus("Enviando imagens...");

    try {
      const novoTema = { ...tema };

      for (const campo of Object.keys(arquivos)) {
        if (arquivos[campo]) {
          novoTema[campo] = await uploadImagem(
            arquivos[campo],
            "configuracoes-visuais"
          );
        }
      }

      setStatus("Salvando configurações...");
      await salvarTemaVisual(novoTema);

      setTema(novoTema);

      setArquivos({
        fundoHome: null,
        fundoPrece: null,
        fundoMantra: null,
        fundoHistorico: null,
        fundoAdmin: null,
        logo: null,
      });

      setStatus("Configurações visuais salvas com sucesso!");
    } catch (erro) {
      console.error(erro);
      setStatus("Erro ao salvar configurações visuais.");
    }
  }

  if (verificando) {
    return <div className="p-6 text-center">Verificando acesso...</div>;
  }

  if (!usuario) {
    return (
      <div className="max-w-md mx-auto p-6 pb-28">
        <h1 className="text-3xl font-bold mb-4">Configurações Visuais</h1>

        {status && (
          <div className="mb-4 rounded-xl bg-white p-3 shadow">{status}</div>
        )}

        <form onSubmit={entrar} className="space-y-4">
          <Campo
            label="E-mail"
            type="email"
            value={email}
            onChange={setEmail}
          />

          <Campo
            label="Senha"
            type="password"
            value={senha}
            onChange={setSenha}
          />

          <button className="w-full rounded-2xl bg-slate-800 text-white py-3 font-semibold">
            Entrar
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto p-6 pb-28">
      <div className="flex items-start justify-between gap-3 mb-6">
        <div>
          <h1 className="text-3xl font-bold">Configurações Visuais</h1>
          <p className="text-sm text-slate-600">{usuario.email}</p>
        </div>

        <button
          type="button"
          onClick={sair}
          className="rounded-xl bg-slate-200 px-4 py-2 text-sm"
        >
          Sair
        </button>
      </div>

      {status && (
        <div className="mb-4 rounded-xl bg-white p-3 shadow">{status}</div>
      )}

      <form onSubmit={salvar} className="space-y-4">
        <CampoArquivo
          label="Fundo da Home"
          campo="fundoHome"
          valor={tema.fundoHome}
          file={arquivos.fundoHome}
          onChange={escolherArquivo}
          onRemove={removerImagem}
        />

        <CampoArquivo
          label="Fundo da Prece"
          campo="fundoPrece"
          valor={tema.fundoPrece}
          file={arquivos.fundoPrece}
          onChange={escolherArquivo}
          onRemove={removerImagem}
        />

        <CampoArquivo
          label="Fundo do Mantra"
          campo="fundoMantra"
          valor={tema.fundoMantra}
          file={arquivos.fundoMantra}
          onChange={escolherArquivo}
          onRemove={removerImagem}
        />

        <CampoArquivo
          label="Fundo do Histórico"
          campo="fundoHistorico"
          valor={tema.fundoHistorico}
          file={arquivos.fundoHistorico}
          onChange={escolherArquivo}
          onRemove={removerImagem}
        />

        <CampoArquivo
          label="Fundo do Admin"
          campo="fundoAdmin"
          valor={tema.fundoAdmin}
          file={arquivos.fundoAdmin}
          onChange={escolherArquivo}
          onRemove={removerImagem}
        />

        <CampoArquivo
          label="Logo do App"
          campo="logo"
          valor={tema.logo}
          file={arquivos.logo}
          onChange={escolherArquivo}
          onRemove={removerImagem}
        />

        <button className="w-full rounded-2xl bg-slate-800 text-white py-3 font-semibold">
          Salvar Configurações Visuais
        </button>
      </form>
    </div>
  );
}

function Campo({ label, value, onChange, type = "text" }) {
  return (
    <label className="block">
      <span className="text-sm text-slate-700">{label}</span>

      <input
        type={type}
        className="mt-1 w-full rounded-2xl border p-3"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required
      />
    </label>
  );
}

function CampoArquivo({ label, campo, valor, file, onChange, onRemove }) {
  return (
    <div className="block rounded-2xl border bg-white p-4">
      <span className="block text-sm font-semibold text-slate-700 mb-2">
        {label}
      </span>

      {valor && (
        <img
          src={valor}
          alt={label}
          className="mb-3 h-28 w-full object-cover rounded-xl"
        />
      )}

      <input
        type="file"
        accept="image/*"
        onChange={(e) => onChange(campo, e.target.files?.[0] || null)}
      />

      {file && (
        <p className="mt-2 text-xs text-slate-500">
          Arquivo selecionado: {file.name}
        </p>
      )}

      {valor && (
        <button
          type="button"
          onClick={() => onRemove(campo)}
          className="mt-3 w-full rounded-xl bg-red-100 text-red-700 py-2 text-sm font-bold"
        >
          Remover imagem
        </button>
      )}
    </div>
  );
}