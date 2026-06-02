import { useState } from "react";
import { MaterialListItem } from "../types";
import { shoppingMaterials } from "../data";
import { ShoppingBag, Search, ExternalLink, Filter, Sparkles, AlertCircle } from "lucide-react";

interface MaterialListProps {
  isDarkMode: boolean;
}

export default function MaterialList({ isDarkMode }: MaterialListProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<"todos" | "linhas" | "agulhas" | "acessorios">("todos");

  // Get stores styling color schemes
  const getStoreBadgeClass = (storeName: string) => {
    switch (storeName) {
      case "Shopee":
        return "bg-orange-500/10 hover:bg-orange-500/20 text-orange-500 hover:text-orange-600 border border-orange-500/20";
      case "Amazon":
        return "bg-yellow-500/10 hover:bg-yellow-500/20 text-yellow-600 hover:text-yellow-700 border border-yellow-500/20";
      case "Mercado Livre":
        return "bg-blue-500/10 hover:bg-blue-500/20 text-blue-500 hover:text-blue-600 border border-blue-500/20";
      case "Casa Criativa Aviamentos":
        return "bg-pink-500/10 hover:bg-pink-500/20 text-pink-500 hover:text-pink-600 border border-pink-500/20";
      case "Armarinhos Nodari":
        return "bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 hover:text-emerald-700 border border-emerald-500/20";
      default:
        return "bg-neutral-850 hover:bg-neutral-700 text-neutral-300 border border-neutral-700";
    }
  };

  const getStoreLogoText = (storeName: string) => {
    switch (storeName) {
      case "Shopee":
        return "🛒 Shopee";
      case "Amazon":
        return "📦 Amazon";
      case "Mercado Livre":
        return "⭐ Mercado Livre";
      case "Casa Criativa Aviamentos":
        return "🌸 Casa Criativa";
      case "Armarinhos Nodari":
        return "🧵 Nodari";
      default:
        return "🔗 Ir para Vendedor";
    }
  };

  const filteredItems = shoppingMaterials.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (categoryFilter === "todos") return matchesSearch;
    if (categoryFilter === "linhas") {
      return matchesSearch && (item.name.toLowerCase().includes("linha") || item.name.toLowerCase().includes("fio"));
    }
    if (categoryFilter === "agulhas") {
      return matchesSearch && item.name.toLowerCase().includes("agulha");
    }
    if (categoryFilter === "acessorios") {
      return matchesSearch && !item.name.toLowerCase().includes("linha") && !item.name.toLowerCase().includes("fio") && !item.name.toLowerCase().includes("agulha");
    }
    return matchesSearch;
  });

  return (
    <div className={`border rounded-2xl p-6 space-y-6 transition-all duration-305 ${
      isDarkMode ? "bg-neutral-900 border-neutral-800" : "bg-white border-neutral-200 text-neutral-800 shadow-sm"
    }`}>
      
      {/* Intro Header */}
      <div className={`flex flex-col md:flex-row items-center justify-between gap-4 pb-4 border-b ${
        isDarkMode ? "border-neutral-800" : "border-neutral-200"
      }`}>
        <div>
          <h2 className={`text-lg md:text-xl font-bold flex items-center gap-2 transition-colors duration-300 ${
            isDarkMode ? "text-white" : "text-neutral-900"
          }`}>
            <ShoppingBag className="w-5 h-5 text-red-500" />
            <span>Guia Consolidado de Compra de Materiais</span>
          </h2>
          <p className={`text-xs mt-1 transition-colors duration-300 ${
            isDarkMode ? "text-neutral-400" : "text-neutral-500"
          }`}>
            Encontre as melhores linhas, agulhas e imãs confiáveis com link direto de vendedores no Brasil.
          </p>
        </div>
        
        <div className="flex items-center gap-1.5 self-stretch md:self-auto bg-amber-500/10 border border-amber-500/30 text-amber-500 px-3 py-1.5 rounded-lg text-[11px] font-semibold">
          <Sparkles className="w-4 h-4 animate-bounce text-amber-500" />
          <span>Compare preços e economize!</span>
        </div>
      </div>

      {/* Control Filters */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-neutral-500" />
          <input
            type="text"
            placeholder="Pesquisar material (ex. Anne, agulha, imã)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={`w-full text-xs rounded-xl pl-9 pr-4 py-2.5 outline-none focus:border-red-500 transition-all ${
              isDarkMode 
                ? "bg-neutral-950 text-white border-neutral-800 placeholder:text-neutral-600" 
                : "bg-neutral-50 text-neutral-900 border-neutral-200 placeholder:text-neutral-400"
            }`}
          />
        </div>

        {/* Categories Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto py-1 scrollbar-none flex-shrink-0">
          {(["todos", "linhas", "agulhas", "acessorios"] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize whitespace-nowrap transition-all cursor-pointer ${
                categoryFilter === cat
                  ? "bg-red-600 text-white shadow-md shadow-red-650/20"
                  : isDarkMode 
                    ? "bg-neutral-800 hover:bg-neutral-700 text-neutral-400 hover:text-white"
                    : "bg-neutral-100 hover:bg-neutral-200 text-neutral-600 hover:text-neutral-900 border border-neutral-250"
              }`}
            >
              {cat === "acessorios" ? "Acessórios & Imãs" : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Materials List Grid */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredItems.map((item, idx) => (
            <div 
              key={idx} 
              className={`border p-4 rounded-xl flex flex-col justify-between transition-all duration-300 ${
                isDarkMode 
                  ? "bg-neutral-950 border-neutral-800/80 hover:border-neutral-700" 
                  : "bg-neutral-50 border-neutral-200 hover:border-neutral-300"
              }`}
            >
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-red-500 uppercase tracking-wide">
                  {item.name.toLowerCase().includes("linha") || item.name.toLowerCase().includes("fio") ? "Linhas / Novelo" :
                   item.name.toLowerCase().includes("agulha") ? "Agulha de Crochê" : "Acessório & Ferragens"}
                </span>
                <h3 className={`text-xs md:text-sm font-semibold tracking-tight transition-colors duration-300 ${
                  isDarkMode ? "text-white" : "text-neutral-800"
                }`}>
                  {item.name}
                </h3>
              </div>

              {/* Stores Buttons */}
              <div className={`mt-4 pt-3 border-t flex flex-wrap gap-2 ${
                isDarkMode ? "border-neutral-900" : "border-neutral-200"
              }`}>
                {item.stores.map((store, sIdx) => (
                  <a
                    key={sIdx}
                    href={store.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded text-[11px] font-semibold transition duration-200 ${getStoreBadgeClass(store.name)}`}
                    id={`btn-store-${idx}-${sIdx}`}
                  >
                    <span>{getStoreLogoText(store.name)}</span>
                    <ExternalLink className="w-3 h-3 opacity-70" />
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className={`p-12 text-center rounded-xl border ${
          isDarkMode 
            ? "bg-neutral-950/40 border-neutral-800/50 text-neutral-500" 
            : "bg-neutral-50 border-neutral-200 text-neutral-600"
        }`}>
          <p className="text-sm italic">Nenhum insumo encontrado correspondente aos seus filtros.</p>
          <button 
            onClick={() => { setSearchTerm(""); setCategoryFilter("todos"); }}
            className="mt-3 text-xs font-semibold text-red-500 hover:underline cursor-pointer"
          >
            Limpar filtros e buscar tudo
          </button>
        </div>
      )}

      {/* Important Notice */}
      <div className={`p-4 rounded-xl border flex items-start gap-3 transition-colors duration-300 ${
        isDarkMode 
          ? "bg-neutral-950 border-neutral-800/60" 
          : "bg-neutral-55 border-neutral-250"
      }`}>
        <AlertCircle className="w-5 h-5 text-neutral-400 flex-shrink-0 mt-0.5" />
        <div className={`text-xs space-y-1 transition-colors duration-300 ${
          isDarkMode ? "text-neutral-400" : "text-neutral-600"
        }`}>
          <p className={`font-semibold ${isDarkMode ? "text-neutral-350" : "text-neutral-900"}`}>⚠️ Recomendação de Compra</p>
          <p>
            Para iniciantes, sugerimos iniciar com a <strong className={isDarkMode ? "text-neutral-300" : "text-neutral-800"}>Agulha 2,5mm</strong> e o <strong className={isDarkMode ? "text-neutral-300" : "text-neutral-800"}>Fio Amigurumi</strong> (mais grosso e fácil de visualizar os pontos). Os imãs de neodímio são extremamente recomendados para garantir que suas decorações grudem firmemente sem escorregar na geladeira!
          </p>
        </div>
      </div>

    </div>
  );
}
