"use client";

import { motion } from "framer-motion";
import { ArrowRight, Bike, ShieldCheck, Clock } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-slate-50">
      {/* Background Patterns */}
      <div className="absolute inset-0 bg-pattern" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 rounded-l-full -mr-20 hidden lg:block" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
              </span>
              <span className="text-sm font-bold uppercase tracking-wider">Atendimento 24 Horas</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-extrabold text-gray-900 leading-tight mb-6">
              Logística Inteligente <br />
              <span className="text-primary">Rapidez que Move.</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 max-w-lg">
              Há mais de 9 anos agilizando entregas e coletas em São Paulo e Grande SP. Confiança e agilidade em cada km percorrido.
            </p>
            
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-12">
              <button className="bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center space-x-2 transition-all shadow-lg shadow-primary/25 transform hover:-translate-y-1">
                <span>Solicitar Orçamento</span>
                <ArrowRight size={20} />
              </button>
              <button className="border-2 border-gray-200 hover:border-primary text-gray-700 hover:text-primary px-8 py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center space-x-2">
                <span>Nossos Serviços</span>
              </button>
            </div>
            
            <div className="grid grid-cols-3 gap-6">
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-gray-900">9+</span>
                <span className="text-sm text-gray-500 font-medium">Anos de Mercado</span>
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-gray-900">24/7</span>
                <span className="text-sm text-gray-500 font-medium">Disponibilidade</span>
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-gray-900">100%</span>
                <span className="text-sm text-gray-500 font-medium">Segurança</span>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,102,204,0.3)] border-4 border-white/50">
              <img 
                src="/hero.png" 
                alt="Logística Coopstar Express" 
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
            </div>
            
            {/* Floating Cards */}
            <motion.div
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-12 top-1/4 bg-white/90 backdrop-blur-sm p-6 rounded-2xl shadow-xl z-20 flex items-center space-x-4 border border-blue-50"
            >
              <div className="bg-primary/10 p-3 rounded-full text-primary">
                <ShieldCheck size={24} />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900">100% Seguro</p>
                <p className="text-xs text-gray-500">Garantia total</p>
              </div>
            </motion.div>
            
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -right-6 bottom-1/4 bg-white/90 backdrop-blur-sm p-6 rounded-2xl shadow-xl z-20 flex items-center space-x-4 border border-blue-50"
            >
              <div className="bg-secondary/10 p-3 rounded-full text-secondary">
                <Clock size={24} />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900">Entrega Express</p>
                <p className="text-xs text-gray-500">Coleta em até 30min</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
