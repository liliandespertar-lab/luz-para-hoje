"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getMensagemDoDia, getUltimaMensagem } from "@/lib/mensagensService";
import FundoTela from "@/components/FundoTela";

export default function PrecePage() {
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
    <FundoTela tela="prece">
      <div className="min-h-screen flex flex-col justify-center space-y-6 text-[#3d3225]">
        <header className="text-center text-white drop-shadow-lg">
  <h1 className="text-4xl font-bold leading-tight">
    Da Frase à Prece
  </h1>

  <p className="mt-2 text-lg leading-snug font-semibold text-white/90">
    da leitura do dia a paz no coração
  </p>
</header>
        <section className="rounded-3xl bg-white/50 backdrop-blur-sm p-6 shadow-2xl">
          <h2 className="text-2xl font-bold mb-4">
            {mensagem?.tituloOracao || "Prece do Dia"}
          </h2>

          {carregando ? (
            <p className="text-xl font-bold">Carregando prece...</p>
          ) : !mensagem ? (
            <p className="text-xl font-bold">Nenhuma mensagem cadastrada.</p>
          ) : (
            <p className="text-xl leading-relaxed whitespace-pre-line font-bold">
              {mensagem.oracao}
            </p>
          )}
        </section>

        <div className="grid grid-cols-2 gap-3">
          <Link
            href="/"
            className="bg-white/50 backdrop-blur-sm text-[#3d3225] p-4 rounded-2xl text-center shadow font-bold"
          >
            Hoje
          </Link>

          <Link
            href="/mantra"
            className="bg-white/50 backdrop-blur-sm text-[#3d3225] p-4 rounded-2xl text-center shadow font-bold"
          >
            Mantra
          </Link>
        </div>
      </div>
    </FundoTela>
  );
}