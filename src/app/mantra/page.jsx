"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getMensagemDoDia, getUltimaMensagem } from "@/lib/mensagensService";
import FundoTela from "@/components/FundoTela";

export default function MantraPage() {
  const [mensagem, setMensagem] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    async function carregar() {
      const hoje = new Date().toISOString().slice(0, 10);
      let dados = await getMensagemDoDia(hoje);

      if (!dados) dados = await getUltimaMensagem();

      setMensagem(dados);
      setCarregando(false);
    }

    carregar();
  }, []);

  return (
    <FundoTela tela="mantra">
      <div className="min-h-screen flex flex-col justify-center space-y-5 text-[#3d3225]">
       <header className="text-center text-white drop-shadow-lg">
  <h1 className="text-4xl font-bold leading-tight">
    Som da Alma
  </h1>

  <p className="mt-2 text-lg leading-snug font-semibold text-white/90">
    afirmações positivas e mantras para iluminar seu caminho espiritual
  </p>
</header>
        {carregando ? (
          <CardTransparente titulo="Carregando...">
            Carregando mantra...
          </CardTransparente>
        ) : !mensagem ? (
          <CardTransparente titulo="Aviso">
            Nenhuma mensagem cadastrada.
          </CardTransparente>
        ) : (
          <>
            <CardTransparente titulo="🌟 Mantra do Dia">
              {mensagem.mantra}
            </CardTransparente>

            <CardTransparente titulo="💭 Afirmações positivas">
              {(mensagem.afirmacoes || [])
                .map((item) => `• ${item}`)
                .join("\n")}
            </CardTransparente>

            <CardTransparente titulo="🌿 Intenção do dia">
              {mensagem.intencao}
            </CardTransparente>

            <CardTransparente titulo="✅ Ação prática do dia">
              {mensagem.acao}
            </CardTransparente>
          </>
        )}

        <div className="grid grid-cols-2 gap-3">
          <Link
            href="/"
            className="bg-white/50 backdrop-blur-sm text-[#3d3225] p-4 rounded-2xl text-center shadow font-bold"
          >
            Hoje
          </Link>

          <Link
            href="/prece"
            className="bg-white/50 backdrop-blur-sm text-[#3d3225] p-4 rounded-2xl text-center shadow font-bold"
          >
            Prece
          </Link>
        </div>
      </div>
    </FundoTela>
  );
}

function CardTransparente({ titulo, children }) {
  return (
    <section className="rounded-3xl bg-white/50 backdrop-blur-sm p-5 shadow-2xl">
      <h2 className="text-2xl font-bold mb-3">{titulo}</h2>
      <p className="text-xl leading-relaxed whitespace-pre-line font-bold">
        {children}
      </p>
    </section>
  );
}