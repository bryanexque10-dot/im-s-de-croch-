export interface MaterialListItem {
  name: string;
  stores: {
    name: "Shopee" | "Amazon" | "Mercado Livre" | "Casa Criativa Aviamentos" | "Armarinhos Nodari" | "Outro";
    url: string;
  }[];
}

export interface Module {
  id: string;
  moduleId: number; // 1 to 12
  title: string;
  description: string;
  videoUrl: string;
  youtubeId: string;
  duration: string; // e.g. "15 min", "45 min"
  difficulty: "Fácil" | "Médio" | "Avançado";
  category: "Cestos & Vasos" | "Flores" | "Utensílios de Cozinha" | "Borboletas & Personagens";
  materials?: string[];
  topics?: string[];
}
