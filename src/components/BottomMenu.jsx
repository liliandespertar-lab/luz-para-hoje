"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { auth } from "@/lib/firebase";
import { isAdminUser } from "@/lib/adminConfig";
import { onAuthStateChanged, signOut } from "firebase/auth";

export default function BottomMenu() {
  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    const cancelar = onAuthStateChanged(auth, (user) => {
      setUsuario(user);
    });

    return () => cancelar();
  }, []);

  const admin = isAdminUser(usuario);

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg z-50">
      <div className="max-w-md mx-auto flex justify-around items-center py-3 text-sm">
        <Link href="/">Hoje</Link>
        <Link href="/historico">Histórico</Link>
        <Link href="/prece">Prece</Link>
        <Link href="/mantra">Mantra</Link>

        {admin && <Link href="/admin">Admin</Link>}

        <button
          type="button"
          onClick={() => signOut(auth)}
          className="text-red-600 font-bold"
        >
          Sair
        </button>
      </div>
    </nav>
  );
}