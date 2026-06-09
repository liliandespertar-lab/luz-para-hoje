"use client";

import { useEffect, useState } from "react";
import { auth } from "@/lib/firebase";
import { salvarMensagem } from "@/lib/mensagensService";
import { uploadImagem } from "@/lib/uploadService";
import FundoTela from "@/components/FundoTela";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";

export default function AdminPage() {
  const [usuario, setUsuario] = useState(null);
  const [verificando, setVerificando] = useState(true);
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [status, setStatus] = useState("");

  const [imagemReflexaoFile, setImagemReflexaoFile] = useState(null);
  const [imagemOracaoFile, setImagemOracaoFile] = useState(null);
  const [imagemMantraFile, setImagemMantraFile] = useState(null);

  const [form, setForm] = useState({
    data: "",
    frase: "",
    autoria: "",
    reflexao: "",
    tituloOracao: "",
    oracao: "",
    mantra: "",
    afirmacoes: "",
    intencao: "",
    acao: "",
  });

  useEffect(() => {
    const cancelar = onAuthStateChanged(auth, (user) => {
      setUsuario(user);
      setVerificando(false);
    });

    return () => cancelar();
  }, []);

  function alterar(campo, valor) {
    setForm({ ...form, [campo]: valor });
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
    setStatus("Você saiu do Admin.");
  }

  async function salvar(e) {
    e.preventDefault();
    setStatus("Enviando imagens...");

    try {
      const imagemReflexao = imagemReflexaoFile
        ? await uploadImagem(imagemReflexaoFile, "reflexoes")
        : "";

      const imagemOracao = imagemOracaoFile
        ? await uploadImagem(imagemOracaoFile, "oracoes")
        : "";

      const imagemMantra = imagemMantraFile
        ? await uploadImagem(imagemMantraFile, "mantras")
        : "";

      setStatus("Salvando mensagem...");

      await salvarMensagem({
        ...form,
        afirmacoes: form.afirmacoes
          .split("\n")
          .map((item) => item.trim())
          .filter(Boolean),
        imagemReflexao,
        imagemOracao,
        imagemMantra,
      });

      setStatus("Mensagem cadastrada com sucesso!");

      setForm({
        data: "",
        frase: "",
        autoria: "",
        reflexao: "",
        tituloOracao: "",
        oracao: "",
        mantra: "",
        afirmacoes: "",
        intencao: "",
        acao: "",
      });

      setImagemReflexaoFile(null);
      setImagemOracaoFile(null);
      setImagemMantraFile(null);
    } catch (erro) {
      console.error(erro);
      setStatus("Erro ao salvar. Verifique o Storage, Firestore e permissões.");
    }
  }

  if (verificando) {
    return (
      <FundoTela tela="admin">
        <div className="rounded-3xl bg-white/50 backdrop-blur-sm p-6 shadow-2xl text-center">
          <p className="text-xl font-bold text-[#3d3225]">
            Verificando acesso...
          </p>
        </div>
      </FundoTela>
    );
  }

  if (!usuario) {
    return (
      <FundoTela tela="admin">
        <div className="rounded-3xl bg-white/50 backdrop-blur-sm p-6 shadow-2xl text-[#3d3225]">
          <h1 className="text-3xl font-bold mb-4 text-center">Admin</h1>

          <p className="mb-6 text-center font-bold">
            Entre com seu e-mail e senha para cadastrar as mensagens.
          </p>

          {status && (
            <div className="mb-4 rounded-xl bg-white/60 p-3 shadow font-bold text-center">
              {status}
            </div>
          )}

          <form onSubmit={entrar} className="space-y-4">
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
              Entrar
            </button>
          </form>
        </div>
      </FundoTela>
    );
  }

  return (
    <FundoTela tela="admin">
      <div className="space-y-6 text-[#3d3225]">
        <div className="rounded-3xl bg-white/50 backdrop-blur-sm p-6 shadow-2xl">
          <div className="flex items-start justify-between gap-3 mb-6">
            <div>
              <h1 className="text-3xl font-bold">Admin</h1>
              <p className="text-sm font-bold text-[#6b4a2f]">
                {usuario.email}
              </p>
            </div>

            <button
              type="button"
              onClick={sair}
              className="rounded-xl bg-white/60 px-4 py-2 text-sm font-bold shadow"
            >
              Sair
            </button>
          </div>

          <p className="mb-6 font-bold">
            Cadastre aqui a mensagem do dia.
          </p>

          {status && (
            <div className="mb-4 rounded-xl bg-white/60 p-3 shadow font-bold text-center">
              {status}
            </div>
          )}

          <form onSubmit={salvar} className="space-y-4">
            <Campo
              label="Data"
              type="date"
              value={form.data}
              onChange={(v) => alterar("data", v)}
              required
            />

            <Campo
              label="Frase"
              textarea
              value={form.frase}
              onChange={(v) => alterar("frase", v)}
            />

            <Campo
              label="Autoria"
              value={form.autoria}
              onChange={(v) => alterar("autoria", v)}
            />

            <Campo
              label="Reflexão"
              textarea
              value={form.reflexao}
              onChange={(v) => alterar("reflexao", v)}
            />

            <Campo
              label="Título da oração"
              value={form.tituloOracao}
              onChange={(v) => alterar("tituloOracao", v)}
            />

            <Campo
              label="Oração"
              textarea
              value={form.oracao}
              onChange={(v) => alterar("oracao", v)}
            />

            <Campo
              label="Mantra"
              textarea
              value={form.mantra}
              onChange={(v) => alterar("mantra", v)}
            />

            <Campo
              label="Afirmações positivas — uma por linha"
              textarea
              value={form.afirmacoes}
              onChange={(v) => alterar("afirmacoes", v)}
            />

            <Campo
              label="Intenção do dia"
              textarea
              value={form.intencao}
              onChange={(v) => alterar("intencao", v)}
            />

            <Campo
              label="Ação prática do dia"
              textarea
              value={form.acao}
              onChange={(v) => alterar("acao", v)}
            />

            <CampoArquivo
              label="Imagem da reflexão"
              file={imagemReflexaoFile}
              onChange={setImagemReflexaoFile}
            />

            <CampoArquivo
              label="Imagem da oração"
              file={imagemOracaoFile}
              onChange={setImagemOracaoFile}
            />

            <CampoArquivo
              label="Imagem do mantra"
              file={imagemMantraFile}
              onChange={setImagemMantraFile}
            />

            <button
              type="submit"
              className="w-full rounded-2xl bg-[#3d3225] text-white py-3 font-bold"
            >
              Salvar Mensagem
            </button>
          </form>
        </div>
      </div>
    </FundoTela>
  );
}

function Campo({
  label,
  value,
  onChange,
  textarea = false,
  type = "text",
  required = false,
}) {
  return (
    <label className="block">
      <span className="text-sm font-bold text-[#3d3225]">{label}</span>

      {textarea ? (
        <textarea
          className="mt-1 w-full rounded-2xl border border-white/40 bg-white/60 p-3 min-h-28 font-bold text-[#3d3225] placeholder:text-[#6b4a2f]"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
        />
      ) : (
        <input
          type={type}
          className="mt-1 w-full rounded-2xl border border-white/40 bg-white/60 p-3 font-bold text-[#3d3225] placeholder:text-[#6b4a2f]"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
        />
      )}
    </label>
  );
}

function CampoArquivo({ label, file, onChange }) {
  return (
    <label className="block rounded-2xl border border-white/40 bg-white/60 p-4">
      <span className="block text-sm font-bold text-[#3d3225] mb-2">
        {label}
      </span>

      <input
        type="file"
        accept="image/*"
        onChange={(e) => onChange(e.target.files?.[0] || null)}
      />

      {file && (
        <p className="mt-2 text-xs font-bold text-[#6b4a2f]">
          Arquivo selecionado: {file.name}
        </p>
      )}
    </label>
  );
}