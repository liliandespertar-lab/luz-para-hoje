"use client";

import { useEffect, useState } from "react";
import { getTemaVisual } from "@/lib/visualService";

export default function FundoTela({ tela = "home", children }) {
  const [tema, setTema] = useState(null);

  useEffect(() => {
    async function carregar() {
      const dados = await getTemaVisual();
      setTema(dados);
    }

    carregar();
  }, []);

  const imagem =
    tela === "home"
      ? tema?.fundoHome
      : tela === "prece"
      ? tema?.fundoPrece
      : tela === "mantra"
      ? tema?.fundoMantra
      : tela === "historico"
      ? tema?.fundoHistorico
      : tela === "admin"
      ? tema?.fundoAdmin
      : "";

  return (
    <div
      style={{
        position: "relative",
        minHeight: "100vh",
        width: "100%",
        overflow: "hidden",
      }}
    >
      {imagem ? (
        <img
          src={imagem}
          alt="Fundo da tela"
          style={{
            position: "fixed",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            zIndex: 0,
          }}
        />
      ) : (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 0,
            background:
              "linear-gradient(135deg, #98785f 0%, #d8b7a0 50%, #8ba6b8 100%)",
          }}
        />
      )}

      <div
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.35)",
          zIndex: 1,
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          minHeight: "100vh",
          padding: "40px 20px 128px",
        }}
      >
        <div className="max-w-md mx-auto">{children}</div>
      </div>
    </div>
  );
}