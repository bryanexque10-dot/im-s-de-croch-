import { useState, useEffect, useRef } from "react";
import { courseModules } from "./data";
import { Module } from "./types";
import Header from "./components/Header";
import VideoPlayer from "./components/VideoPlayer";
import MaterialList from "./components/MaterialList";
import FAQSection from "./components/FAQSection";
import { 
  Play, 
  Check, 
  CheckCircle2, 
  Search, 
  Filter, 
  Sparkles, 
  Clock, 
  BookOpen, 
  Flame, 
  ExternalLink,
  ChevronDown
} from "lucide-react";

export default function App() {
  const [completedModules, setCompletedModules] = useState<string[]>([]);
  const [activeModule, setActiveModule] = useState<Module | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("Todos");
  const [hideCompleted, setHideCompleted] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem("croche_flix_theme");
    return saved ? saved === "dark" : true;
  });

  const toggleTheme = () => {
    setIsDarkMode((prev) => {
      const next = !prev;
      localStorage.setItem("croche_flix_theme", next ? "dark" : "light");
      return next;
    });
  };

  const playerRef = useRef<HTMLDivElement>(null);
  const materialsRef = useRef<HTMLDivElement>(null);

  // Load completed modules from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("croche_flix_completed");
    if (saved) {
      try {
        setCompletedModules(JSON.parse(saved));
      } catch (e) {
        setCompletedModules([]);
      }
    }
  }, []);

  const handleToggleComplete = (id: string) => {
    let updated: string[];
    if (completedModules.includes(id)) {
      updated = completedModules.filter((item) => item !== id);
    } else {
      updated = [...completedModules, id];
    }
    setCompletedModules(updated);
    localStorage.setItem("croche_flix_completed", JSON.stringify(updated));
  };

  const handlePlayVideo = (module: Module) => {
    setActiveModule(module);
    setTimeout(() => {
      playerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  const categories = ["Todos", "Cestos & Vasos", "Flores", "Utensílios de Cozinha", "Borboletas & Personagens"];

  const filteredModules = courseModules.filter((m) => {
    const matchesSearch = 
      m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === "Todos" || m.category === selectedCategory;
    const matchesHideCompleted = !hideCompleted || !completedModules.includes(m.id);

    return matchesSearch && matchesCategory && matchesHideCompleted;
  });

  const handleNextVideo = () => {
    if (!activeModule) return;
    const currentIndex = courseModules.findIndex((m) => m.id === activeModule.id);
    if (currentIndex !== -1 && currentIndex < courseModules.length - 1) {
      setActiveModule(courseModules[currentIndex + 1]);
    }
  };

  const handlePrevVideo = () => {
    if (!activeModule) return;
    const currentIndex = courseModules.findIndex((m) => m.id === activeModule.id);
    if (currentIndex > 0) {
      setActiveModule(courseModules[currentIndex - 1]);
    }
  };

  // Hero Spotlight references Module 1 or current watched 
  const heroModule = courseModules[0];

  const scrollToMaterials = () => {
    materialsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className={`min-h-screen font-sans antialiased selection:bg-red-600 selection:text-white pb-24 transition-colors duration-300 ${
      isDarkMode 
        ? "bg-[#0d0c0d] text-white" 
        : "bg-neutral-50 text-neutral-900"
    }`}>
      
      {/* Header bar */}
      <Header 
        completedCount={completedModules.length} 
        totalCount={courseModules.length}
        openShopping={scrollToMaterials}
        showShoppingOnly={false}
        isDarkMode={isDarkMode}
        toggleTheme={toggleTheme}
      />

      {/* Main Learning Hub Grid */}
      <div className="container mx-auto px-4 md:px-8 mt-8 space-y-12">
        
        {/* Dynamic Video Player anchor */}
        {activeModule && (
          <div ref={playerRef} className="scroll-mt-24 pt-2">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-red-500 font-bold font-mono text-xs uppercase tracking-widest block flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-red-600 animate-ping"></span>
                <span>Assistindo Agora: {activeModule.title}</span>
              </span>
              <button 
                onClick={() => setActiveModule(null)}
                className={`text-xs transition underline cursor-pointer ${
                  isDarkMode ? "text-neutral-450 hover:text-white" : "text-neutral-500 hover:text-neutral-900"
                }`}
              >
                Esconder Player
              </button>
            </div>
            <VideoPlayer
              module={activeModule}
              isCompleted={completedModules.includes(activeModule.id)}
              onToggleComplete={() => handleToggleComplete(activeModule.id)}
              isDarkMode={isDarkMode}
              onPrev={
                courseModules.findIndex((m) => m.id === activeModule.id) > 0 
                  ? handlePrevVideo 
                  : undefined
              }
              onNext={
                courseModules.findIndex((m) => m.id === activeModule.id) < courseModules.length - 1 
                  ? handleNextVideo 
                  : undefined
              }
              onClose={() => setActiveModule(null)}
            />
          </div>
        )}
        {/* Video Grid Section */}
        <div className="space-y-6">
          <div className={`flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b transition-colors duration-300 ${
            isDarkMode ? "border-neutral-800" : "border-neutral-200"
          }`}>
            <div>
              <h2 className={`text-xl md:text-2xl font-black tracking-tight flex items-center gap-2 transition-colors duration-300 ${
                isDarkMode ? "text-white" : "text-neutral-900"
              }`}>
                <span className="w-1.5 h-6 bg-red-600 rounded"></span>
                <span>Módulos do Curso</span>
              </h2>
              <p className={`text-xs mt-1 transition-colors duration-300 ${isDarkMode ? "text-neutral-400" : "text-neutral-500"}`}>
                Selecione as aulas abaixo para reproduzir no player interativo e controlar seu progresso.
              </p>
            </div>

            {/* Filter controls */}
            <div className="flex flex-wrap items-center gap-3">
              {/* Hide completed checkbox toggle */}
              <label className={`flex items-center gap-2 text-xs border px-3.5 py-2.5 rounded-xl cursor-pointer transition-all ${
                isDarkMode 
                  ? "bg-neutral-900 border-neutral-800 text-neutral-300 hover:bg-neutral-800" 
                  : "bg-white border-neutral-200 text-neutral-700 hover:bg-neutral-100 shadow-sm"
              }`}>
                <input 
                  type="checkbox" 
                  checked={hideCompleted}
                  onChange={(e) => setHideCompleted(e.target.checked)}
                  className="rounded border-neutral-700 text-red-600 focus:ring-red-500 bg-neutral-950 w-4 h-4 accent-red-600"
                />
                <span>Esconder Aulas Concluídas</span>
              </label>

              {/* Simple Search bar */}
              <div className="relative">
                <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-neutral-500" />
                <input
                  type="text"
                  placeholder="Pesquisar aulas..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`text-xs rounded-xl pl-9 pr-4 py-2.5 outline-none focus:border-red-500 w-48 transition-all ${
                    isDarkMode 
                      ? "bg-neutral-900 text-white placeholder-neutral-500 border border-neutral-800" 
                      : "bg-white text-neutral-900 placeholder-neutral-400 border border-neutral-250 shadow-sm"
                  }`}
                />
              </div>
            </div>
          </div>

          {/* Tab Categories Filters */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-semibold rounded-lg shrink-0 transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-red-600 text-white shadow-md shadow-red-600/10"
                    : isDarkMode
                      ? "bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white border border-neutral-800/80"
                      : "bg-white hover:bg-neutral-50 text-neutral-600 hover:text-neutral-900 border border-neutral-200 shadow-sm"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid Modules display */}
          {filteredModules.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredModules.map((m) => {
                const isCompleted = completedModules.includes(m.id);
                const isActive = activeModule?.id === m.id;
                
                return (
                  <div 
                    key={m.id}
                    className={`group rounded-xl border transition-all duration-300 overflow-hidden flex flex-col justify-between ${
                      isActive 
                        ? "border-red-500 shadow-lg shadow-red-500/10 bg-red-500/[0.02]" 
                        : isDarkMode
                          ? "bg-neutral-900/60 border-neutral-800/80 hover:border-neutral-700 hover:bg-neutral-900 text-white"
                          : "bg-white border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50/50 shadow-sm text-neutral-800"
                    }`}
                    id={`module-card-${m.id}`}
                  >
                    
                    {/* YouTube Cover Image Container */}
                    <div className="relative aspect-video w-full bg-black overflow-hidden group-hover:opacity-90 transition">
                      <img 
                        src={`https://img.youtube.com/vi/${m.youtubeId}/hqdefault.jpg`} 
                        alt={m.title}
                        className="w-full h-full object-cover transform duration-500 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      
                      {/* Play buttons overlays */}
                      <button 
                        onClick={() => handlePlayVideo(m)}
                        className="absolute inset-0 bg-neutral-950/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300 cursor-pointer"
                        title="Assistir Aula"
                      >
                        <div className="bg-red-600 text-white p-3 rounded-full shadow-lg transform scale-90 group-hover:scale-100 transition-all duration-300">
                          <Play className="w-5 h-5 fill-white stroke-none ml-0.5" />
                        </div>
                      </button>
                    </div>

                    {/* Meta and description */}
                    <div className="p-4 space-y-4 flex-1 flex flex-col justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between mb-1.5 flex-wrap gap-1">
                          <span className="text-[9px] uppercase bg-red-100/50 dark:bg-neutral-800 text-red-600 dark:text-red-400 font-bold px-1.5 py-0.5 rounded">
                            {m.category}
                          </span>
                          <span className={`text-[9px] font-semibold flex items-center gap-1 ${
                            isDarkMode ? "text-neutral-400" : "text-neutral-500"
                          }`}>
                            <Clock className="w-2.5 h-2.5 text-red-500" /> {m.duration}
                          </span>
                        </div>
                        <h3 className={`text-sm font-bold tracking-tight leading-tight line-clamp-1 transition-colors duration-300 ${
                          isDarkMode 
                            ? "text-neutral-100 group-hover:text-white" 
                            : "text-neutral-800 group-hover:text-red-600"
                        }`}>
                          {m.title}
                        </h3>
                        <p className={`text-xs leading-relaxed line-clamp-2 transition-colors duration-300 ${
                          isDarkMode ? "text-neutral-400" : "text-neutral-500"
                        }`}>
                          {m.description}
                        </p>
                      </div>

                      <div className={`flex items-center justify-between pt-3 border-t gap-2 ${
                        isDarkMode ? "border-neutral-805" : "border-neutral-200"
                      }`}>
                        {/* Task completed fast mark */}
                        <button
                          onClick={() => handleToggleComplete(m.id)}
                          className={`flex items-center gap-1 text-[11px] font-semibold transition cursor-pointer ${
                            isCompleted 
                              ? "text-emerald-500 hover:text-emerald-650" 
                              : "text-neutral-500 hover:text-neutral-700"
                          }`}
                          id={`quick-complete-${m.id}`}
                          title={isCompleted ? "Remover conclusão" : "Marcar como concluído"}
                        >
                          <CheckCircle2 className={`w-4 h-4 ${isCompleted ? "fill-emerald-500/10 text-emerald-550" : "text-neutral-400"}`} />
                          <span>{isCompleted ? "Concluído!" : "Concluir?"}</span>
                        </button>

                        <button
                          onClick={() => handlePlayVideo(m)}
                          className={`text-xs px-3.5 py-1.5 rounded-lg font-bold flex items-center gap-1 transition-all cursor-pointer ${
                            isDarkMode 
                              ? "bg-neutral-800 text-neutral-200 hover:bg-red-650 hover:text-white" 
                              : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200 hover:text-neutral-900 border border-neutral-200"
                          }`}
                        >
                          <span>Assistir</span>
                          <span className="text-[8px] opacity-75">▶</span>
                        </button>
                      </div>

                    </div>

                  </div>
                );
              })}
            </div>
          ) : (
            <div className={`text-center p-16 rounded-2xl border max-w-lg mx-auto ${
              isDarkMode 
                ? "bg-neutral-900/45 border-neutral-800/60 text-neutral-400" 
                : "bg-white border-neutral-200 text-neutral-600 shadow-sm"
            }`}>
              <p className="text-sm">Nenhum módulo encontrado com estes parâmetros de busca.</p>
              <button 
                onClick={() => { setSearchQuery(""); setSelectedCategory("Todos"); setHideCompleted(false); }}
                className="mt-3 text-xs text-red-500 hover:underline font-semibold cursor-pointer"
              >
                Limpar todos os filtros personalizados
              </button>
            </div>
          )}
        </div>

        {/* Shopping Section Container */}
        <div ref={materialsRef} className="scroll-mt-24">
          <MaterialList isDarkMode={isDarkMode} />
        </div>

        {/* FAQ helper guides section */}
        <FAQSection isDarkMode={isDarkMode} />

      </div>

    </div>
  );
}
