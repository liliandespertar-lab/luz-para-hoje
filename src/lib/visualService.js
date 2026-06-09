import { db } from "./firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";

const refTema = doc(db, "configuracoes", "temaPrincipal");

export async function getTemaVisual() {
  const snapshot = await getDoc(refTema);

  if (!snapshot.exists()) {
    return {
      fundoHome: "",
      fundoPrece: "",
      fundoMantra: "",
      fundoHistorico: "",
      fundoAdmin: "",
      logo: "",
    };
  }

  return snapshot.data();
}

export async function salvarTemaVisual(dados) {
  return await setDoc(refTema, dados, { merge: true });
}