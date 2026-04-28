"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  const highlights = [
    "Mais de 9 anos de atuação no mercado.",
    "Atendimento 24 horas, de segunda a segunda.",
    "Equipe especializada e treinada.",
    "Agendamento com hora marcada.",
    "Foco total na segurança da sua encomenda.",
    "Atendimento em SP Capital e Grande SP.",
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="h-64 bg-slate-100 rounded-3xl overflow-hidden shadow-inner flex items-center justify-center">
                   <div className="text-gray-300 font-bold text-4xl">FOTO</div>
                </div>
                <div className="h-48 bg-primary rounded-3xl p-8 text-white flex flex-col justify-end">
                  <p className="text-4xl font-bold mb-2">24h</p>
                  <p className="font-medium opacity-80 uppercase tracking-wider text-sm">Disponibilidade</p>
                </div>
              </div>
              <div className="space-y-4 pt-12">
                <div className="h-48 bg-secondary rounded-3xl p-8 text-white flex flex-col justify-end">
                  <p className="text-4xl font-bold mb-2">SP</p>
                  <p className="font-medium opacity-80 uppercase tracking-wider text-sm">Cobertura Total</p>
                </div>
                <div className="h-64 bg-slate-100 rounded-3xl overflow-hidden shadow-inner flex items-center justify-center">
                   <div className="text-gray-300 font-bold text-4xl">FOTO</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-primary font-bold text-lg uppercase tracking-widest mb-4">Quem Somos</h2>
            <h3 className="text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
              Especialistas em Entregas Rápidas e Coletas Eficientes.
            </h3>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              A Coopstar Express é uma empresa especializada no serviço de entregas e coletas e já vem atuando há mais de nove anos no mercado. Oferecemos ótimos serviços e desempenhamos uma função importante para nossos clientes: agilizar os mais diversos serviços, tornando-nos uma empresa de destaque neste segmento.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {highlights.map((item, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <CheckCircle2 className="text-primary mt-1 shrink-0" size={20} />
                  <span className="text-gray-700 font-medium">{item}</span>
                </div>
              ))}
            </div>

            <button className="bg-gray-900 hover:bg-black text-white px-8 py-4 rounded-xl font-bold transition-all flex items-center space-x-2 group">
              <span>Saiba mais sobre nós</span>
              <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center group-hover:translate-x-1 transition-transform">
                 <CheckCircle2 size={12} className="text-white" />
              </div>
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
