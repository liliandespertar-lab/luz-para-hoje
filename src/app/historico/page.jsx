"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { auth } from "@/lib/firebase";
import { isAdminUser } from "@/lib/adminConfig";
import { onAuthStateChanged } from "firebase/auth";
import { getHistoricoMensagens, excluirMensagem } from "@/lib/mensagensService";
import FundoTela from "@/components/FundoTela";

export default function HistoricoPage() {
  const [usuario, setUsuario] = useState(null);
  const [mensagens, setMensagens] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [status, setStatus] = useState("");

  const admin = isAdminUser(usuario);

  async function carregar() {
    const dados = await getHistoricoMensagens();
    setMensagens(dados);
    setCarregando(false);
  }

  useEffect(() => {
    const cancelar = onAuthStateChanged(auth, (user) => {
      setUsuario(user);
    });

    carregar();

    return () => cancelar();
  }, []);

  async function excluir(id) {
    if (!admin) {
      setStatus("Apenas a administradora pode excluir mensagens.");
      return;
    }

    const confirmar = confirm("Deseja excluir esta mensagem?");
    if (!confirmar) return;

    try {
      await excluirMensagem(id);
      setStatus("Mensagem excluída com sucesso.");
      await carregar();
    } catch (erro) {
      console.error(erro);
      setStatus("Erro ao excluir. Verifique suas permissões.");
    }
  }

  return (
    <FundoTela tela="historico">
      <div className="space-y-6 text-[#3d3225]">
        <header className="text-center text-white drop-shadow-lg">
          <h1 className="text-4xl font-bold">Histórico</h1>

          <p className="mt-2 text-lg font-semibold text-white/90">
            mensagens anteriores do Luz para Hoje
          </p>
        </header>

        {status && (
          <div className="rounded-2xl bg-white/60 p-4 text-center font-bold shadow">
            {status}
          </div>
        )}

        {carregando ? (
          <CardAviso texto="Carregando histórico..." />
        ) : mensagens.length === 0 ? (
          <CardAviso texto="Nenhuma mensagem cadastrada ainda." />
        ) : (
          <div className="space-y-3">
            {mensagens.map((msg) => (
              <div
                key={msg.id}
                className="rounded-3xl bg-white/50 backdrop-blur-sm p-5 shadow-2xl border border-white/30"
              >
                <Link href={`/historico/${msg.id}`}>
                  <p className="text-sm font-bold text-[#6b4a2f]">
                    {formatarData(msg.data)}
                  </p>

                  <p className="mt-2 text-xl font-bold text-[#3d3225] line-clamp-2">
                    {msg.frase || "Mensagem sem frase"}
                  </p>

                  {msg.autoria && (
                    <p className="text-base font-bold text-[#6b4a2f] mt-2">
                      — {msg.autoria}
                    </p>
                  )}
                </Link>

                {admin && (
                  <div className="grid grid-cols-2 gap-3 mt-4">
                    <Link
                      href={`/admin/editar/${msg.id}`}
                      className="rounded-xl bg-[#3d3225] text-white py-2 text-center font-bold"
                    >
                      Editar
                    </Link>

                    <button
                      type="button"
                      onClick={() => excluir(msg.id)}
                      className="rounded-xl bg-red-100 text-red-700 py-2 font-bold"
                    >
                      Excluir
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </FundoTela>
  );
}

function CardAviso({ texto }) {
  return (
    <div className="rounded-3xl bg-white/50 backdrop-blur-sm p-6 shadow-2xl text-center">
      <p className="text-xl font-bold">{texto}</p>
    </div>
  );
}

function formatarData(data) {
  if (!data) return "";
  const [ano, mes, dia] = data.split("-");
  return `${dia}/${mes}/${ano}`;
}