"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { auth } from "@/lib/firebase";
import { uploadImagem } from "@/lib/uploadService";
import {
  atualizarMensagem,
  getMensagemPorId,
} from "@/lib/mensagensService";
import FundoTela from "@/components/FundoTela";
import { onAuthStateChanged } from "firebase/auth";

export default function EditarMensagemPage() {
  const params = useParams();
  const router = useRouter();

  const [usuario, setUsuario] = useState(null);
  const [verificando, setVerificando] = useState(true);
  const [carregando, setCarregando] = useState(true);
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
    imagemReflexao: "",
    imagemOracao: "",
    imagemMantra: "",
  });

  useEffect(() => {
    const cancelar = onAuthStateChanged(auth, (user) => {
      setUsuario(user);
      setVerificando(false);
    });

    return () => cancelar();
  }, []);

  useEffect(() => {
    async function carregarMensagem() {
      if (!params.id) return;

      const dados = await getMensagemPorId(params.id);

      if (!dados) {
        setStatus("Mensagem não encontrada.");
        setCarregando(false);
        return;
      }

      setForm({
        data: dados.data || "",
        frase: dados.frase || "",
        autoria: dados.autoria || "",
        reflexao: dados.reflexao || "",
        tituloOracao: dados.tituloOracao || "",
        oracao: dados.oracao || "",
        mantra: dados.mantra || "",
        afirmacoes: Array.isArray(dados.afirmacoes)
          ? dados.afirmacoes.join("\n")
          : "",
        intencao: dados.intencao || "",
        acao: dados.acao || "",
        imagemReflexao: dados.imagemReflexao || "",
        imagemOracao: dados.imagemOracao || "",
        imagemMantra: dados.imagemMantra || "",
      });

      setCarregando(false);
    }

    carregarMensagem();
  }, [params.id]);

  function alterar(campo, valor) {
    setForm((atual) => ({
      ...atual,
      [campo]: valor,
    }));
  }

  async function salvar(e) {
    e.preventDefault();

    if (!usuario) {
      setStatus("Você precisa estar logada para editar.");
      return;
    }

    setStatus("Salvando alterações...");

    try {
      let imagemReflexao = form.imagemReflexao;
      let imagemOracao = form.imagemOracao;
      let imagemMantra = form.imagemMantra;

      if (imagemReflexaoFile) {
        imagemReflexao = await uploadImagem(imagemReflexaoFile, "reflexoes");
      }

      if (imagemOracaoFile) {
        imagemOracao = await uploadImagem(imagemOracaoFile, "oracoes");
      }

      if (imagemMantraFile) {
        imagemMantra = await uploadImagem(imagemMantraFile, "mantras");
      }

      await atualizarMensagem(params.id, {
        data: form.data,
        frase: form.frase,
        autoria: form.autoria,
        reflexao: form.reflexao,
        tituloOracao: form.tituloOracao,
        oracao: form.oracao,
        mantra: form.mantra,
        afirmacoes: form.afirmacoes
          .split("\n")
          .map((item) => item.trim())
          .filter(Boolean),
        intencao: form.intencao,
        acao: form.acao,
        imagemReflexao,
        imagemOracao,
        imagemMantra,
      });

      setStatus("Mensagem atualizada com sucesso!");
      setTimeout(() => {
        router.push("/historico");
      }, 900);
    } catch (erro) {
      console.error(erro);
      setStatus("Erro ao salvar alterações.");
    }
  }

  if (verificando || carregando) {
    return (
      <FundoTela tela="admin">
        <CardAviso texto="Carregando edição..." />
      </FundoTela>
    );
  }

  if (!usuario) {
    return (
      <FundoTela tela="admin">
        <CardAviso texto="Você precisa estar logada no Admin para editar." />
      </FundoTela>
    );
  }

  return (
    <FundoTela tela="admin">
      <div className="space-y-6 text-[#3d3225]">
        <div className="rounded-3xl bg-white/50 backdrop-blur-sm p-6 shadow-2xl">
          <div className="mb-6">
            <Link href="/historico" className="font-bold underline">
              ← Voltar ao histórico
            </Link>

            <h1 className="text-3xl font-bold mt-4">Editar Mensagem</h1>
          </div>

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

            <CampoImagem
              label="Imagem da reflexão"
              valor={form.imagemReflexao}
              file={imagemReflexaoFile}
              onFile={setImagemReflexaoFile}
              onRemove={() => alterar("imagemReflexao", "")}
            />

            <CampoImagem
              label="Imagem da oração"
              valor={form.imagemOracao}
              file={imagemOracaoFile}
              onFile={setImagemOracaoFile}
              onRemove={() => alterar("imagemOracao", "")}
            />

            <CampoImagem
              label="Imagem do mantra"
              valor={form.imagemMantra}
              file={imagemMantraFile}
              onFile={setImagemMantraFile}
              onRemove={() => alterar("imagemMantra", "")}
            />

            <button
              type="submit"
              className="w-full rounded-2xl bg-[#3d3225] text-white py-3 font-bold"
            >
              Salvar Alterações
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
          className="mt-1 w-full rounded-2xl border border-white/40 bg-white/60 p-3 min-h-28 font-bold text-[#3d3225]"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
        />
      ) : (
        <input
          type={type}
          className="mt-1 w-full rounded-2xl border border-white/40 bg-white/60 p-3 font-bold text-[#3d3225]"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
        />
      )}
    </label>
  );
}

function CampoImagem({ label, valor, file, onFile, onRemove }) {
  return (
    <div className="block rounded-2xl border border-white/40 bg-white/60 p-4">
      <span className="block text-sm font-bold text-[#3d3225] mb-2">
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
        onChange={(e) => onFile(e.target.files?.[0] || null)}
      />

      {file && (
        <p className="mt-2 text-xs font-bold text-[#6b4a2f]">
          Nova imagem selecionada: {file.name}
        </p>
      )}

      {valor && (
        <button
          type="button"
          onClick={onRemove}
          className="mt-3 w-full rounded-xl bg-red-100 text-red-700 py-2 text-sm font-bold"
        >
          Remover imagem atual
        </button>
      )}
    </div>
  );
}

function CardAviso({ texto }) {
  return (
    <div className="rounded-3xl bg-white/50 backdrop-blur-sm p-6 shadow-2xl text-center">
      <p className="text-xl font-bold text-[#3d3225]">{texto}</p>
    </div>
  );
}