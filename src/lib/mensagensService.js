import { db } from "./firebase";
import {
  collection,
  addDoc,
  query,
  where,
  getDocs,
  orderBy,
  limit,
  doc,
  getDoc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";

export async function salvarMensagem(dados) {
  return await addDoc(collection(db, "mensagens"), {
    ...dados,
    ativo: true,
    criadoEm: new Date(),
  });
}

export async function atualizarMensagem(id, dados) {
  const ref = doc(db, "mensagens", id);
  return await updateDoc(ref, dados);
}

export async function excluirMensagem(id) {
  const ref = doc(db, "mensagens", id);
  return await deleteDoc(ref);
}

export async function getMensagemDoDia(dataHoje) {
  const q = query(
    collection(db, "mensagens"),
    where("data", "==", dataHoje),
    where("ativo", "==", true),
    limit(1)
  );

  const snapshot = await getDocs(q);
  if (snapshot.empty) return null;

  return { id: snapshot.docs[0].id, ...snapshot.docs[0].data() };
}

export async function getUltimaMensagem() {
  const q = query(
    collection(db, "mensagens"),
    where("ativo", "==", true),
    orderBy("data", "desc"),
    limit(1)
  );

  const snapshot = await getDocs(q);
  if (snapshot.empty) return null;

  return { id: snapshot.docs[0].id, ...snapshot.docs[0].data() };
}

export async function getHistoricoMensagens() {
  const q = query(
    collection(db, "mensagens"),
    where("ativo", "==", true),
    orderBy("data", "desc")
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((docItem) => ({
    id: docItem.id,
    ...docItem.data(),
  }));
}

export async function getMensagemPorId(id) {
  const ref = doc(db, "mensagens", id);
  const snapshot = await getDoc(ref);

  if (!snapshot.exists()) return null;

  return { id: snapshot.id, ...snapshot.data() };
}