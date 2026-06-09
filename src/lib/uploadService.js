import { storage } from "./firebase";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

export async function uploadImagem(file, pasta = "mensagens") {
  if (!file) return "";

  const extensao = file.name.split(".").pop();
  const nomeArquivo = `${Date.now()}-${Math.random()
    .toString(36)
    .slice(2)}.${extensao}`;

  const caminho = `${pasta}/${nomeArquivo}`;
  const arquivoRef = ref(storage, caminho);

  await uploadBytes(arquivoRef, file);

  return await getDownloadURL(arquivoRef);
}