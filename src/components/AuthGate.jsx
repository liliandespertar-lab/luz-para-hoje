"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged } from "firebase/auth";

export default function AuthGate({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [verificando, setVerificando] = useState(true);

  useEffect(() => {
    const cancelar = onAuthStateChanged(auth, (user) => {
      if (!user && pathname !== "/entrar") {
        router.push("/entrar");
      }

      if (user && pathname === "/entrar") {
        router.push("/");
      }

      setVerificando(false);
    });

    return () => cancelar();
  }, [pathname, router]);

  if (verificando) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#d8b7a0]">
        <p className="text-2xl font-bold text-white">Carregando...</p>
      </div>
    );
  }

  return children;
}