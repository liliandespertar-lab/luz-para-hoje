"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getMensagemDoDia, getUltimaMensagem } from "@/lib/mensagensService";
import FundoTela from "@/components/FundoTela";

export default function Home() {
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
      <div className="space-y-5">
        <header className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white drop-shadow-lg">
            Luz para Hoje
          </h1>

          <p className="text-xl text-white/90 mt-2 drop-shadow">
            uma mensagem para iluminar o seu dia
          </p>
        </header>

        {carregando ? (
          <p className="text-center text-white text-xl drop-shadow">
            Carregando luz...
          </p>
        ) : !mensagem ? (
          <div className="rounded-2xl bg-white/90 p-6 text-center shadow-2xl">
            <p className="text-[#3d3225] mb-4">
              Nenhuma mensagem cadastrada ainda.
            </p>

            <Link
              href="/admin"
              className="inline-block bg-[#3d3225] text-white px-6 py-3 rounded-full shadow"
            >
              Cadastrar primeira mensagem
            </Link>
          </div>
        ) : (
          <>
            <section className="rounded-2xl bg-white/90 p-7 text-center shadow-2xl backdrop-blur-sm msg-fade">
              <img
                src="/imagens/icone-luz-para-hoje.png"
                alt="Ícone Luz para Hoje"
                className="w-24 h-24 mx-auto mb-4 object-contain"
              />

              <p className="text-2xl italic leading-relaxed text-[#3d3225]">
                “{mensagem.frase}”
              </p>

              {mensagem.autoria && (
                <p className="mt-4 text-[#6f5b45] text-lg">
                  — {mensagem.autoria}
                </p>
              )}
            </section>

            <section className="rounded-2xl bg-white/90 p-6 shadow-xl">
              <h2 className="text-2xl font-bold text-[#3d3225] mb-3">
                Reflexão
              </h2>

              <p className="text-lg leading-relaxed text-[#3d3225] whitespace-pre-line">
                {mensagem.reflexao}
              </p>
            </section>

            <div className="grid grid-cols-2 gap-3">
              <Link
                href="/prece"
                className="bg-white/90 text-[#3d3225] p-4 rounded-2xl text-center shadow font-semibold"
              >
                Da Frase à Prece
              </Link>

              <Link
                href="/mantra"
                className="bg-white/90 text-[#3d3225] p-4 rounded-2xl text-center shadow font-semibold"
              >
                Som da Alma
              </Link>
            </div>
          </>
        )}
      </div>
    </FundoTela>
  );
}