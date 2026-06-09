import "./globals.css";
import BottomMenu from "../components/BottomMenu";
import AuthGate from "@/components/AuthGate";

export const metadata = {
  title: "Luz para Hoje",
  description: "Frases, preces e mantras para iluminar o seu dia.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <AuthGate>
          <main className="min-h-screen pb-24">{children}</main>
          <BottomMenu />
        </AuthGate>
      </body>
    </html>
  );
}