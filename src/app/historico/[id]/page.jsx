"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { getMensagemPorId } from "@/lib/mensagensService";
import CardMensagem from "@/components/CardMensagem";

export default function HistoricoDetalhePage() {
  const params = useParams();
  const [mensagem, setMensagem] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    async function carregar() {
      const dados = await getMensagemPorId(params.id);
      setMensagem(dados);
      setCarregando(false);
    }

    if (params.id) carregar();
  }, [params.id]);

  if (carregando) {
    return <div className="p-6 text-center">Carregando mensagem...</div>;
  }

  if (!mensagem) {
    return <div className="p-6 text-center">Mensagem não encontrada.</div>;
  }

  return (
    <div className="max-w-md mx-auto p-6 pb-28 space-y-6">
      <Link href="/historico" className="text-sm underline text-slate-600">
        ← Voltar ao histórico
      </Link>

      <header className="text-center">
        <p className="text-sm text-slate-500">
          {formatarData(mensagem.data)}
        </p>

        <h1 className="text-3xl font-bold text-slate-800">
          Mensagem Completa
        </h1>
      </header>

      {mensagem.imagemReflexao && (
        <img
          src={mensagem.imagemReflexao}
          alt="Imagem da reflexão"
          className="rounded-3xl shadow-md w-full"
        />
      )}

      <CardMensagem titulo="Frase do Dia">
       {mensagem.frase}
        {mensagem.autoria && `\n\n— ${mensagem.autoria}`}
      </CardMensagem>

      <CardMensagem titulo="Reflexão">{mensagem.reflexao}</CardMensagem>

      {mensagem.imagemOracao && (
        <img
          src={mensagem.imagemOracao}
          alt="Imagem da oração"
          className="rounded-3xl shadow-md w-full"
        />
      )}

      <CardMensagem titulo={mensagem.tituloOracao || "Oração do Dia"}>
        {mensagem.oracao}
      </CardMensagem>

      {mensagem.imagemMantra && (
        <img
          src={mensagem.imagemMantra}
          alt="Imagem do mantra"
          className="rounded-3xl shadow-md w-full"
        />
      )}

      <CardMensagem titulo="🌟 Mantra do Dia">{mensagem.mantra}</CardMensagem>
      <CardMensagem titulo="💭 Afirmações positivas">
        {(mensagem.afirmacoes || []).join("\n")}
      </CardMensagem>

      <CardMensagem titulo="🌿 Intenção do dia">{mensagem.intencao}</CardMensagem>

      <CardMensagem titulo="✅ Ação prática do dia">{mensagem.acao}</CardMensagem>
    </div>
  );
}

function formatarData(data) {
  if (!data) return "";

  const [ano, mes, dia] = data.split("-");
  return `${dia}/${mes}/${ano}`;
}