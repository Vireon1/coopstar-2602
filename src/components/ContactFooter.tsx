"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, MessageCircle, Send } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-primary font-bold text-lg uppercase tracking-widest mb-4">Contato & Localização</h2>
            <h3 className="text-4xl font-extrabold text-gray-900 mb-8 leading-tight">
              Pronto para Agilizar suas Entregas?
            </h3>
            
            <div className="space-y-8 mb-12">
              <div className="flex items-start space-x-4">
                <div className="bg-primary/10 p-4 rounded-2xl text-primary shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="font-bold text-gray-900">Telefones</p>
                  <p className="text-gray-600">(11) 5052-3563 / 5051-4442</p>
                  <p className="text-gray-400 text-sm">Disponível 24 horas</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-primary/10 p-4 rounded-2xl text-primary shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="font-bold text-gray-900">E-mail</p>
                  <p className="text-gray-600">coopstar_express@hotmail.com</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-primary/10 p-4 rounded-2xl text-primary shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="font-bold text-gray-900">Endereço</p>
                  <p className="text-gray-600">Av. Jurucê, 898 - Moema</p>
                  <p className="text-gray-600">São Paulo - SP, CEP 04083-000</p>
                </div>
              </div>
            </div>

            <div className="h-64 bg-slate-100 rounded-3xl overflow-hidden shadow-inner flex items-center justify-center relative">
               {/* Placeholder for Map */}
               <div className="text-gray-300 font-bold text-xl text-center">
                 <MapPin className="mx-auto mb-2" size={40} />
                 GOOGLE MAPS INTEGRATION
               </div>
               <a 
                 href="https://maps.google.com/?q=Av.+Jurucê,+898+-+Moema+-+São+Paulo+-+SP" 
                 target="_blank" 
                 className="absolute bottom-4 right-4 bg-white text-gray-900 px-4 py-2 rounded-xl text-sm font-bold shadow-lg hover:bg-gray-100 transition-all"
               >
                 Ver no Mapa
               </a>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-slate-50 p-10 lg:p-12 rounded-[2.5rem] border border-gray-100 shadow-sm"
          >
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 ml-1">Nome</label>
                  <input type="text" className="w-full bg-white border-2 border-gray-100 rounded-2xl px-6 py-4 focus:border-primary outline-none transition-all" placeholder="Seu nome completo" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 ml-1">E-mail</label>
                  <input type="email" className="w-full bg-white border-2 border-gray-100 rounded-2xl px-6 py-4 focus:border-primary outline-none transition-all" placeholder="exemplo@email.com" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 ml-1">Assunto</label>
                <select className="w-full bg-white border-2 border-gray-100 rounded-2xl px-6 py-4 focus:border-primary outline-none transition-all appearance-none">
                  <option>Orçamento Moto Frete</option>
                  <option>Delivery Corporativo</option>
                  <option>Agendamento de Coleta</option>
                  <option>Outros</option>
                </select>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 ml-1">Mensagem</label>
                <textarea className="w-full bg-white border-2 border-gray-100 rounded-2xl px-6 py-4 focus:border-primary outline-none transition-all h-32" placeholder="Como podemos ajudar?"></textarea>
              </div>
              
              <button className="w-full bg-primary hover:bg-primary-dark text-white py-5 rounded-2xl font-bold text-lg shadow-lg shadow-primary/20 flex items-center justify-center space-x-2 transition-all transform hover:-translate-y-1">
                <span>Enviar Mensagem</span>
                <Send size={20} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">C</span>
              </div>
              <span className="font-bold text-2xl tracking-tight">
                Coopstar<span className="text-primary">Express</span>
              </span>
            </div>
            <p className="text-gray-400 max-w-sm mb-8 leading-relaxed">
              Especialistas em logística urbana e entregas rápidas. Há mais de 9 anos conectando pessoas e empresas em São Paulo com agilidade e confiança.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary transition-all">
                <MessageCircle size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary transition-all">
                <Mail size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary transition-all">
                <Phone size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-6">Navegação</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-primary transition-all">Início</a></li>
              <li><a href="#about" className="hover:text-primary transition-all">Quem Somos</a></li>
              <li><a href="#services" className="hover:text-primary transition-all">Serviços</a></li>
              <li><a href="#process" className="hover:text-primary transition-all">Processo</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-6">Atendimento</h4>
            <ul className="space-y-4 text-gray-400">
              <li>Segunda a Segunda</li>
              <li>24 Horas por Dia</li>
              <li>Fale Conosco:</li>
              <li className="text-white font-bold">(11) 5052-3563</li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 space-y-4 md:space-y-0">
          <p>© 2024 Coopstar Express. Todos os direitos reservados.</p>
          <p>Desenvolvido com ❤️ para Coopstar</p>
        </div>
      </div>
    </footer>
  );
}
