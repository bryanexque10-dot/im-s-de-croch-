import { useState, useEffect } from "react";
import { Module } from "../types";
import { 
  Check, 
  Clock, 
  AlertCircle, 
  BookOpen, 
  ListOrdered, 
  ShoppingBag, 
  CheckSquare, 
  Trash2, 
  Save, 
  ArrowLeft,
  ArrowRight,
  ExternalLink
} from "lucide-react";

interface VideoPlayerProps {
  module: Module;
  isCompleted: boolean;
  onToggleComplete: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  onClose: () => void;
  isDarkMode: boolean;
}

export default function VideoPlayer({ 
  module, 
  isCompleted, 
  onToggleComplete, 
  onPrev, 
  onNext,
  onClose,
  isDarkMode
}: VideoPlayerProps) {
  const [note, setNote] = useState("");
  const [savedNotes, setSavedNotes] = useState<string[]>([]);
  const [successMsg, setSuccessMsg] = useState("");

  // Load notes for current video
  useEffect(() => {
    const saved = localStorage.getItem(`croche_flix_notes_${module.id}`);
    if (saved) {
      try {
        setSavedNotes(JSON.parse(saved));
      } catch (e) {
        setSavedNotes([]);
      }
    } else {
      setSavedNotes([]);
    }
    setNote("");
  }, [module.id]);

  const handleAddNote = () => {
    if (!note.trim()) return;
    const updated = [...savedNotes, note.trim()];
    setSavedNotes(updated);
    localStorage.setItem(`croche_flix_notes_${module.id}`, JSON.stringify(updated));
    setNote("");
    setSuccessMsg("Nota adicionada!");
    setTimeout(() => setSuccessMsg(""), 2000);
  };

  const handleDeleteNote = (index: number) => {
    const updated = savedNotes.filter((_, i) => i !== index);
    setSavedNotes(updated);
    localStorage.setItem(`croche_flix_notes_${module.id}`, JSON.stringify(updated));
  };

  // Convert watch link to embed link
  const embedUrl = `https://www.youtube.com/embed/${module.youtubeId}?autoplay=1&modestbranding=1&rel=0`;

  return (
    <div className={`rounded-2xl border overflow-hidden shadow-2xl transition-all duration-300 ${
      isDarkMode 
        ? "bg-neutral-900 border-neutral-800" 
        : "bg-white border-neutral-200"
    }`}>
      {/* Visual Header */}
      <div className={`p-4 border-b flex items-center justify-between transition-colors duration-300 ${
        isDarkMode 
          ? "bg-neutral-950 border-neutral-800 text-white" 
          : "bg-neutral-100/90 border-neutral-200 text-neutral-900"
      }`}>
        <div className="flex items-center gap-3">
          <span className="text-xs uppercase bg-red-600/20 text-red-500 font-bold px-2 py-0.5 rounded border border-red-500/30">
            {module.category}
          </span>
          <span className={`text-sm hidden sm:inline flex items-center gap-1 ${
            isDarkMode ? "text-neutral-400" : "text-neutral-500"
          }`}>
            <Clock className="w-3.5 h-3.5 inline text-neutral-400" /> {module.duration}
          </span>
          <span className={`text-xs font-semibold px-2 py-0.5 rounded ${
            module.difficulty === "Fácil" ? "bg-emerald-500/10 text-emerald-500" :
            module.difficulty === "Médio" ? "bg-amber-500/10 text-amber-500" :
            "bg-rose-500/10 text-rose-500"
          }`}>
            Nível: {module.difficulty}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button 
            onClick={onPrev}
            disabled={!onPrev}
            className={`p-2 rounded disabled:opacity-30 disabled:pointer-events-none transition cursor-pointer ${
              isDarkMode 
                ? "bg-neutral-800 hover:bg-neutral-700 text-neutral-400" 
                : "bg-neutral-200 hover:bg-neutral-300 text-neutral-700"
            }`}
            title="Aula Anterior"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          
          <button 
            onClick={onNext}
            disabled={!onNext}
            className={`p-2 rounded disabled:opacity-30 disabled:pointer-events-none transition cursor-pointer ${
              isDarkMode 
                ? "bg-neutral-800 hover:bg-neutral-700 text-neutral-400" 
                : "bg-neutral-200 hover:bg-neutral-300 text-neutral-700"
            }`}
            title="Próxima Aula"
          >
            <ArrowRight className="w-4 h-4" />
          </button>

          <button 
            onClick={onClose}
            className={`ml-2 px-3 py-1.5 text-xs font-medium rounded transition cursor-pointer ${
              isDarkMode 
                ? "text-neutral-400 hover:text-white bg-neutral-800 hover:bg-neutral-700" 
                : "text-neutral-600 hover:text-neutral-900 bg-neutral-200 hover:bg-neutral-300"
            }`}
          >
            Fechar Playback
          </button>
        </div>
      </div>

      {/* Embedding core video iframe */}
      <div className={`relative aspect-video w-full bg-black border-b ${
        isDarkMode ? "border-neutral-800" : "border-neutral-200"
      }`}>
        <iframe
          src={embedUrl}
          title={module.title}
          className="absolute inset-0 w-full h-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        ></iframe>
      </div>

      {/* Info, materials and Notes Grid */}
      <div className={`p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 transition-colors duration-300 ${
        isDarkMode ? "bg-[#131213]" : "bg-neutral-50"
      }`}>
        
        {/* Info Column */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <h1 className={`text-xl md:text-2xl font-bold tracking-tight leading-snug transition-colors duration-300 ${
              isDarkMode ? "text-white" : "text-neutral-900"
            }`}>
              {module.title}
            </h1>
            <p className={`text-sm mt-3 leading-relaxed transition-colors duration-300 ${
              isDarkMode ? "text-neutral-400" : "text-neutral-600"
            }`}>
              {module.description}
            </p>
          </div>

          {/* Complete Marker Button */}
          <button
            onClick={onToggleComplete}
            className={`w-full py-3.5 px-4 rounded-xl font-bold flex items-center justify-center gap-3 transition-all duration-300 transform active:scale-95 cursor-pointer ${
              isCompleted 
                ? "bg-emerald-600/20 text-emerald-500 border border-emerald-500/40 hover:bg-emerald-600/30" 
                : "bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-600/10"
            }`}
            id={`complete-btn-${module.id}`}
          >
            {isCompleted ? (
              <>
                <Check className="w-5 h-5 text-emerald-500 stroke-[3]" />
                <span>Aula Concluída com Sucesso! (Clique para reverter)</span>
              </>
            ) : (
              <>
                <CheckSquare className="w-5 h-5" />
                <span>Marcar esta Aula como Concluída</span>
              </>
            )}
          </button>

          {/* Key Topics Covered */}
          {module.topics && module.topics.length > 0 && (
            <div className={`p-5 rounded-xl border transition-colors duration-300 ${
              isDarkMode ? "bg-neutral-900 border-neutral-800" : "bg-white border-neutral-200 text-neutral-800 shadow-sm"
            }`}>
              <h3 className={`text-sm font-semibold flex items-center gap-2 mb-3 transition-colors duration-300 ${
                isDarkMode ? "text-white/90" : "text-neutral-900"
              }`}>
                <ListOrdered className="w-4 h-4 text-red-500" />
                <span>Roteiro de Técnicas Praticadas nesta Aula</span>
              </h3>
              <ul className={`text-xs space-y-2 transition-colors duration-300 ${
                isDarkMode ? "text-neutral-300" : "text-neutral-600"
              }`}>
                {module.topics.map((t, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-red-500 font-bold">{idx + 1}.</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Notes & Materials Column */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Module Materials */}
          {module.materials && module.materials.length > 0 ? (
            <div className={`p-5 rounded-xl border transition-colors duration-300 ${
              isDarkMode ? "bg-neutral-900 border-neutral-800" : "bg-white border-neutral-200 text-neutral-800 shadow-sm"
            }`}>
              <div className="flex items-center justify-between mb-3">
                <h3 className={`text-sm font-semibold flex items-center gap-2 transition-colors duration-300 ${
                  isDarkMode ? "text-white/90" : "text-neutral-900"
                }`}>
                  <ShoppingBag className="w-4 h-4 text-amber-500" />
                  <span>Materiais Específicos para Exercício</span>
                </h3>
              </div>
              <ul className={`space-y-2 text-xs transition-colors duration-300 ${
                isDarkMode ? "text-neutral-300" : "text-neutral-600"
              }`}>
                {module.materials.map((mat, i) => (
                  <li key={i} className={`flex items-start gap-2 p-2 rounded border transition-colors duration-300 ${
                    isDarkMode ? "bg-neutral-950/40 border-neutral-800/60" : "bg-neutral-50 border-neutral-200"
                  }`}>
                    <span className="w-1.5 h-1.5 bg-neutral-400 rounded-full mt-1.5 flex-shrink-0" />
                    <span>{mat}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className={`border p-4 rounded-xl text-xs flex items-center gap-2 transition-colors duration-300 ${
              isDarkMode 
                ? "bg-neutral-900 border-neutral-800 text-neutral-400" 
                : "bg-white border-neutral-200 text-neutral-600 shadow-sm"
            }`}>
              <AlertCircle className="w-4 h-4 text-neutral-400" />
              <span>Use agulhas compatíveis e sobras de linhas padrão para praticar esta aula.</span>
            </div>
          )}

          {/* Studious Notebook area */}
          <div className={`border p-5 rounded-xl space-y-4 transition-colors duration-300 ${
            isDarkMode ? "bg-neutral-900 border-neutral-800" : "bg-white border-neutral-200 text-neutral-800 shadow-sm"
          }`}>
            <h3 className={`text-sm font-semibold flex items-center gap-2 transition-colors duration-300 ${
              isDarkMode ? "text-white/90" : "text-neutral-900"
            }`}>
              <BookOpen className="w-4 h-4 text-red-500" />
              <span>Suas Anotações Estudos</span>
            </h3>
            
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Ex. 'Fazer 6 pontos baixos no anel mágico...'"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAddNote()}
                className={`border rounded-lg px-3 py-2 text-xs flex-1 outline-none focus:border-red-500 transition-all ${
                  isDarkMode 
                    ? "bg-neutral-950 text-white border-neutral-800 placeholder:text-neutral-600" 
                    : "bg-neutral-50 text-neutral-900 border-neutral-200 placeholder:text-neutral-450"
                }`}
              />
              <button
                onClick={handleAddNote}
                className="bg-red-600 hover:bg-red-700 text-white font-medium px-3 rounded-lg text-xs flex items-center justify-center transition cursor-pointer"
                id="add-note-button"
              >
                Salvar
              </button>
            </div>

            {successMsg && (
              <span className="text-emerald-500 text-[10px] block font-medium animate-fade-in">
                {successMsg}
              </span>
            )}

            {savedNotes.length > 0 ? (
              <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                {savedNotes.map((n, i) => (
                  <div key={i} className={`flex items-start justify-between gap-2 p-2.5 rounded border text-[11px] transition-colors duration-300 ${
                    isDarkMode 
                      ? "bg-neutral-950 border-neutral-800 text-neutral-350" 
                      : "bg-neutral-50 border-neutral-200 text-neutral-700"
                  }`}>
                    <p className="break-words flex-1 leading-relaxed">{n}</p>
                    <button
                      onClick={() => handleDeleteNote(i)}
                      className="text-neutral-400 hover:text-red-500 transition self-center cursor-pointer"
                      title="Excluir anotação"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-[11px] text-neutral-400 italic">
                Nenhuma anotação adicionada para esta aula. Digite seus lembretes e pontos acima para guardar!
              </p>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
