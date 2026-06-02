import { useState } from "react";
import { BookOpen, ChevronDown, ChevronUp, Sparkles, HelpCircle } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQSectionProps {
  isDarkMode: boolean;
}

export default function FAQSection({ isDarkMode }: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      question: "Qual é o melhor imã para artesanatos de geladeira de crochê?",
      answer: "Recomendamos fortemente os Imãs de Neodímio de 6mm x 2mm ou 8mm x 2mm. Eles são infinitamente mais fortes que os imãs pretos flexíveis convencionais, impedindo que o peso do crochê (ou caixinhas com flores e botões) escorregue e caia da geladeira."
    },
    {
      question: "Qual cola usar para fixar o imã no crochê sem soltar?",
      answer: "Use cola universal de alta fixação para artesanato como a Pegamil, ou cola de silicone líquida/quente aplicada com pressão. Dica de ouro: aplique uma boa gota de cola no imã, empurre-o contra a fibra do crochê para criar penetração no fio e aguarde secar 24 horas antes de fixá-lo em superfícies metálicas."
    },
    {
      question: "Como posso deixar minhas cestinhas e panelas de crochê durinhas?",
      answer: "Você pode fazer uma mistura de partes iguais de Cola Branca PVA Extra com Água e pincelar na peça finalizada, moldando-a e deixando secar ao sol sobre um plástico. Outra opção profissional é usar termolina leitosa ou endurecedores de tecido específicos para manter o formato tridimensional estável."
    },
    {
      question: "Com que preço médio posso comercializar meus imãs de crochê?",
      answer: "Como são produtos rápidos que utilizam sobras de fios (baixo custo de insumo), a margem de lucro é fantástica! Flores simples e borboletas costumam ser vendidas por R$ 8 a R$ 15. Já as cestinhas complexas com arame e rosas, ou as panelas de pressão, variam de R$ 20 a R$ 35 cada ou em kits com 3 unidades com desconto."
    },
    {
      question: "O crochê do imã pode ser lavado caso suje com óleo de cozinha?",
      answer: "Sim! Se usar linhas 100% algodão como Anne ou Amigurumi, pode-se lavar à mão com sabão neutro e secar à sombra. No entanto, evite deixar o imã (especialmente se for de ferro comum) muito tempo submerso para evitar oxidação da liga metálica e manchas amarelas no crochê."
    }
  ];

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className={`border rounded-2xl p-6 space-y-5 transition-all duration-300 ${
      isDarkMode ? "bg-neutral-900 border-neutral-800" : "bg-white border-neutral-200 text-neutral-800 shadow-sm"
    }`}>
      
      <div className={`flex items-center gap-2 pb-3 border-b ${
        isDarkMode ? "border-neutral-800" : "border-neutral-200"
      }`}>
        <HelpCircle className="w-5 h-5 text-red-500" />
        <h2 className={`text-base md:text-lg font-bold transition-colors duration-300 ${isDarkMode ? "text-white" : "text-neutral-900"}`}>
          Dicas de Sucesso e Dúvidas Frequentes
        </h2>
      </div>

      <div className="space-y-3">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div 
              key={idx}
              className={`border rounded-xl overflow-hidden transition-all duration-200 ${
                isDarkMode 
                  ? "bg-neutral-950 border-neutral-800/65" 
                  : "bg-neutral-50 border-neutral-200"
              }`}
            >
              <button
                onClick={() => handleToggle(idx)}
                className={`w-full text-left px-4 py-3.5 flex items-center justify-between text-xs md:text-sm font-semibold transition cursor-pointer ${
                  isDarkMode 
                    ? "text-neutral-200 hover:text-white" 
                    : "text-neutral-700 hover:text-neutral-900"
                }`}
              >
                <span>{faq.question}</span>
                {isOpen ? (
                  <ChevronUp className="w-4 h-4 text-red-500 flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-neutral-500 flex-shrink-0" />
                )}
              </button>
              
              {isOpen && (
                <div className={`px-4 pb-4 text-xs leading-relaxed pt-3 border-t ${
                  isDarkMode 
                    ? "text-neutral-400 border-neutral-900/40" 
                    : "text-neutral-600 border-neutral-200"
                }`}>
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Action plan for sales */}
      <div className={`border p-4 rounded-xl flex items-start gap-3 transition-colors duration-300 bg-gradient-to-r ${
        isDarkMode 
          ? "from-red-600/10 to-amber-500/15 border-red-500/20" 
          : "from-red-50/70 to-amber-50/70 border-red-200"
      }`}>
        <Sparkles className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
        <div className="text-xs space-y-1">
          <p className="font-bold text-amber-600">💡 Ideia de Empreendedorismo de Sucesso</p>
          <p className={isDarkMode ? "text-neutral-300" : "text-neutral-700"}>
            Monte kits temáticos! Kits de cozinha com <strong className={isDarkMode ? "text-white" : "text-neutral-900"}>frigideira + panela de pressão</strong> ou kits de jardim com <strong className={isDarkMode ? "text-white" : "text-neutral-900"}>borboleta + vaso de flores</strong> em embalagens transparentes delicadas com fita de cetim são excelentes presentes de Natal e Dia das Mães, impulsionando suas vendas!
          </p>
        </div>
      </div>

    </div>
  );
}
