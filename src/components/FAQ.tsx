"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "Quais regiões vocês atendem?",
    answer: "Atendemos toda a capital de São Paulo e Grande São Paulo (ABCD, Guarulhos, Osasco, etc.). Para outras regiões, consulte nossa tabela diferenciada.",
  },
  {
    question: "Vocês funcionam aos finais de semana?",
    answer: "Sim! Funcionamos 24 horas por dia, de segunda a segunda, incluindo feriados.",
  },
  {
    question: "Como posso solicitar um orçamento?",
    answer: "Você pode solicitar via telefone (11 5052-3563), WhatsApp ou através do formulário de contato em nosso site.",
  },
  {
    question: "Vocês fazem agendamento com hora marcada?",
    answer: "Com certeza. Temos uma equipe dedicada para serviços programados, garantindo que o portador esteja no local exatamente no horário solicitado.",
  },
  {
    question: "Quais as formas de pagamento?",
    answer: "Aceitamos faturamento mensal para empresas (sujeito a cadastro), PIX e cartões de crédito/débito.",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-primary font-bold text-lg uppercase tracking-widest mb-4">Dúvidas Frequentes</h2>
          <h3 className="text-4xl font-extrabold text-gray-900 mb-6">
            Tudo o que Você Precisa Saber.
          </h3>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
              <button
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <span className="text-lg font-bold text-gray-900">{faq.question}</span>
                <div className={`p-2 rounded-full ${activeIndex === index ? "bg-primary text-white" : "bg-gray-100 text-gray-500"} transition-colors`}>
                  {activeIndex === index ? <Minus size={20} /> : <Plus size={20} />}
                </div>
              </button>
              
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-8 pb-6 text-gray-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
