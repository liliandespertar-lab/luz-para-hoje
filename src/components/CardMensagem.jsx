export default function CardMensagem({ titulo, children }) {
  return (
    <div className="bg-white/90 rounded-3xl shadow-md p-6 border border-pink-100">
      <h2 className="text-xl font-semibold text-slate-800 mb-4">{titulo}</h2>
      <div className="text-slate-700 leading-relaxed whitespace-pre-line">
        {children}
      </div>
    </div>
  );
}