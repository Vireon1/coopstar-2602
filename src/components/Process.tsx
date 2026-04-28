"use client";

import { motion } from "framer-motion";
import { MessageSquare, PackageSearch, Rocket } from "lucide-react";

const steps = [
  {
    title: "1. Solicitação",
    description: "Entre em contato via telefone ou WhatsApp e informe os dados da coleta e entrega.",
    icon: MessageSquare,
  },
  {
    title: "2. Coleta Imediata",
    description: "Nossa equipe envia o portador mais próximo para retirar sua encomenda em minutos.",
    icon: PackageSearch,
  },
  {
    title: "3. Entrega Rápida",
    description: "Acompanhamento do trajeto e entrega confirmada com segurança e agilidade.",
    icon: Rocket,
  },
];

export default function Process() {
  return (
    <section id="process" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-primary font-bold text-lg uppercase tracking-widest mb-4">Como Funciona</h2>
          <h3 className="text-4xl font-extrabold text-gray-900 mb-6">
            Processo Simples, Rápido e Transparente.
          </h3>
        </div>

        <div className="relative">
          {/* Connector Line */}
          <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-100 -translate-y-1/2 hidden lg:block" />
          
          <div className="grid lg:grid-cols-3 gap-12 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-24 h-24 bg-white border-4 border-primary rounded-full flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-xl">
                  <step.icon size={40} />
                </div>
                <h4 className="text-2xl font-bold text-gray-900 mb-4">{step.title}</h4>
                <p className="text-gray-600 max-w-xs leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
