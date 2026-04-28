"use client";

import { motion } from "framer-motion";
import { Bike, Truck, Building2, MapPin, ClipboardList, Briefcase } from "lucide-react";

const services = [
  {
    title: "Moto Frete",
    description: "Entregas rápidas de documentos e pequenos volumes, incluindo serviços bancários, cartórios e aeroportos.",
    icon: Bike,
    color: "bg-blue-500",
  },
  {
    title: "Serviços Delivery",
    description: "Soluções para farmácias, pizzarias, restaurantes e autopeças com o melhor custo-benefício.",
    icon: Truck,
    color: "bg-cyan-500",
  },
  {
    title: "Fora da Capital",
    description: "Atendimento especializado e tabela diferenciada para entregas em regiões metropolitanas e interior.",
    icon: MapPin,
    color: "bg-indigo-500",
  },
  {
    title: "Serviços em Empresas",
    description: "Implantação de equipe dedicada dentro da sua empresa para gestão total de encomendas leves.",
    icon: Building2,
    color: "bg-slate-700",
  },
  {
    title: "Agendamento de Coleta",
    description: "Organize sua rotina com coletas programadas e hora marcada para maior previsibilidade.",
    icon: ClipboardList,
    color: "bg-emerald-500",
  },
  {
    title: "Bancários e Cartórios",
    description: "Tratamento seguro e confidencial para documentos sensíveis e burocracias de escritório.",
    icon: Briefcase,
    color: "bg-amber-500",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-bold text-lg uppercase tracking-widest mb-4">Nossos Serviços</h2>
          <h3 className="text-4xl font-extrabold text-gray-900 mb-6">
            Soluções Logísticas Sob Medida para Você.
          </h3>
          <p className="text-lg text-gray-600">
            Oferecemos uma gama completa de serviços para garantir que sua encomenda chegue ao destino com rapidez e segurança.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all group"
            >
              <div className={`w-14 h-14 ${service.color} rounded-2xl flex items-center justify-center text-white mb-8 group-hover:scale-110 transition-transform shadow-lg`}>
                <service.icon size={28} />
              </div>
              <h4 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h4>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
              
              <div className="mt-8 pt-8 border-t border-gray-50 flex items-center text-primary font-bold text-sm cursor-pointer hover:underline">
                <span>Saiba mais</span>
                <div className="ml-2 w-5 h-5 rounded-full border-2 border-primary flex items-center justify-center">
                  <div className="w-1 h-1 bg-primary rounded-full" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
