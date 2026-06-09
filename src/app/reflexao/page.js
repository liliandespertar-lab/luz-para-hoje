"use client";

import { useEffect, useState } from "react";
import { getMensagemDoDia, getUltimaMensagem } from "@/lib/mensagensService";
import FundoTela from "@/components/FundoTela";

export default function ReflexaoPage() {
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
    <FundoTela tela="home">
      <div className="min-h-screen flex flex-col justify-center text-center text-[#3d3225]">
        <section className="rounded-[2.5rem] bg-[#fff3d6]/70 backdrop-blur-sm px-7 py-10 shadow-2xl">
          <h1 className="text-4xl font-bold mb-8 tracking-widest">
            REFLEXÃO
          </h1>

          {carregando ? (
            <p className="text-2xl italic">Carregando reflexão...</p>
          ) : !mensagem ? (
            <p className="text-2xl italic">
              Nenhuma mensagem cadastrada ainda.
            </p>
          ) : (
            <p className="text-2xl leading-relaxed whitespace-pre-line">
              {mensagem.reflexao}
            </p>
          )}
        </section>
      </div>
    </FundoTela>
  );
}