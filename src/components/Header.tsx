import { Flame, CheckCircle2, Sparkles, Sun, Moon } from "lucide-react";

interface HeaderProps {
  completedCount: number;
  totalCount: number;
  openShopping: () => void;
  showShoppingOnly: boolean;
  isDarkMode: boolean;
  toggleTheme: () => void;
}

export default function Header({ 
  completedCount, 
  totalCount, 
  openShopping, 
  showShoppingOnly,
  isDarkMode,
  toggleTheme
}: HeaderProps) {
  const percent = Math.round((completedCount / totalCount) * 100);

  return (
    <header className={`sticky top-0 z-50 backdrop-blur-md border-b px-4 md:px-8 py-4 flex flex-col md:flex-row items-center justify-between gap-4 transition-colors duration-300 ${
      isDarkMode 
        ? "bg-[#0d0c0d]/90 border-neutral-800 text-white" 
        : "bg-white/90 border-neutral-200 text-neutral-900 shadow-sm"
    }`}>
      <div className="flex items-center gap-3">
        {/* Logo styled like Netflix with a handcrafted, cozy twist */}
        <div className="flex items-baseline gap-1">
          <span className="text-2xl md:text-3xl font-black tracking-tighter text-red-600 font-sans">
            IMÃS DE <span className={`transition-colors duration-300 ${isDarkMode ? "text-white" : "text-neutral-800"}`}>CROCHÊ</span>
          </span>
          <span className={`font-mono text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded border transition-colors duration-300 ${
            isDarkMode 
              ? "bg-red-600/20 text-red-500 border-red-500/30" 
              : "bg-red-50 text-red-600 border-red-200"
          }`}>
            Curso de Crochê
          </span>
        </div>
      </div>

      {/* Progress & Quick Stats bar */}
      <div className="flex items-center gap-4 w-full md:w-auto justify-end">
        <div className="hidden sm:flex flex-col text-right">
          <div className="flex items-center justify-end gap-1.5 text-xs text-neutral-400">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
            <span className={isDarkMode ? "text-neutral-400" : "text-neutral-600"}>
              Seu Progresso: <strong className={isDarkMode ? "text-white" : "text-neutral-900"}>{completedCount}/{totalCount} Aulas</strong>
            </span>
            <span className="text-neutral-600">|</span>
            <span className="text-emerald-500 font-semibold">{percent}% Concluído</span>
          </div>
          <div className={`w-48 h-1.5 rounded-full mt-1.5 overflow-hidden ${isDarkMode ? "bg-neutral-800" : "bg-neutral-200"}`}>
            <div 
              className="bg-gradient-to-r from-red-600 to-emerald-500 h-full transition-all duration-500 ease-out"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>

        {/* Theme Toggle Button */}
        <button
          onClick={toggleTheme}
          className={`p-2.5 rounded-lg border transition-all duration-300 flex items-center justify-center cursor-pointer ${
            isDarkMode 
              ? "bg-neutral-900 hover:bg-neutral-800 border-neutral-850 text-amber-400 hover:text-amber-300" 
              : "bg-neutral-100 hover:bg-neutral-200 border-neutral-300 text-amber-500 hover:text-amber-600 shadow-sm"
          }`}
          title={isDarkMode ? "Mudar para Modo Claro (Branco)" : "Mudar para Modo Escuro"}
          id="btn-theme-toggle"
        >
          {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        {/* Action Button */}
        <button
          onClick={openShopping}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300 cursor-pointer ${
            showShoppingOnly
              ? "bg-red-600 text-white shadow-lg shadow-red-600/20 hover:bg-red-700"
              : isDarkMode
                ? "bg-neutral-900 hover:bg-neutral-800 text-neutral-200 hover:text-white border border-neutral-800"
                : "bg-neutral-100 hover:bg-neutral-200 text-neutral-800 hover:text-neutral-900 border border-neutral-300 shadow-sm"
          }`}
          id="btn-shopping-toggle"
        >
          <Flame className="w-4 h-4 text-amber-500 animate-pulse" />
          <span>Comprar Materiais</span>
          <span className={`border px-1 py-0.5 text-[10px] rounded transition-colors duration-300 ${
            isDarkMode 
              ? "bg-[#0d0c0d] border-neutral-800 text-neutral-400" 
              : "bg-white border-neutral-200 text-neutral-500"
          }`}>
            Com Desconto
          </span>
        </button>
      </div>
    </header>
  );
}
