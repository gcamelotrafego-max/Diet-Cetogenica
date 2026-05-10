/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  ArrowRight, 
  Clock, 
  Users, 
  Award, 
  ShieldCheck, 
  ChevronDown, 
  Utensils, 
  BookOpen, 
  MessageCircle, 
  Globe, 
  Video, 
  Zap,
  Gift,
  Star,
  Leaf,
  X,
  CreditCard,
  Lock
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const colors = {
  primary: '#10B981', // Emerald 500
  secondary: '#F59E0B', // Amber 500
  accent: '#EF4444', // Red 500
  background: '#F9FAFB', // Gray 50
  text: '#111827', // Gray 900
};

const Header = () => (
  <div className="bg-amber-100 border-b border-amber-200 py-3 px-4 text-center">
    <p className="text-amber-800 font-bold text-sm md:text-base flex items-center justify-center gap-2 uppercase tracking-wide">
      ⚠️ OFERTA ESPECIAL POR TEMPO LIMITADO — ACESSO IMEDIATO
    </p>
  </div>
);

const Hero = () => (
  <section className="py-12 md:py-20 px-4 max-w-5xl mx-auto text-center" id="hero">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6 uppercase font-display">
        ELIMINE ATÉ <span className="text-emerald-600">5KG EM 7 DIAS</span>
        <br />
        COM A DIETA <span className="bg-emerald-600 text-white px-2 rounded-sm whitespace-nowrap">CETOGÊNICA</span>
      </h1>
      <p className="text-lg md:text-xl text-gray-600 mb-6 max-w-3xl mx-auto font-medium">
        O método definitivo pra queimar gordura sem passar fome, sem exercícios e sem sofrer. Cardápio completo, lista de compras e desafio de 7 dias. 
      </p>
      <div className="mb-10 flex justify-center">
        <img 
          src="https://receitas.botdevendas.click/wp-content/uploads/2026/05/ChatGPT-Image-9-de-mai.-de-2026-22_01_51-e1778374953298.png" 
          alt="Protocolo Keto Elite" 
          className="rounded-3xl shadow-2xl max-w-full h-auto md:max-w-2xl"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="mb-6 flex flex-col items-center">
        <p className="text-gray-500 line-through text-sm">De R$ 197,00 por apenas</p>
        <p className="text-5xl font-black text-emerald-600">R$ 17,00</p>
        <p className="text-gray-500 text-xs mt-1 uppercase tracking-widest font-bold">pagamento único, acesso imediato</p>
      </div>
      <div className="flex flex-col items-center justify-center gap-4">
        <a 
          href="#pricing"
          className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-5 px-10 rounded-full text-xl flex items-center justify-center gap-2 shadow-lg shadow-emerald-200 transition-all hover:scale-105 active:scale-95"
        >
          Quero emagrecer ate 5kg agora! 
          <ArrowRight className="w-6 h-6" />
        </a>
        <span className="flex items-center gap-1 text-sm font-bold text-emerald-600/60 uppercase tracking-widest">
          <ShieldCheck className="w-4 h-4" /> Compra 100% Segura
        </span>
      </div>
    </motion.div>
  </section>
);

const Benefits = () => {
  const benefits = [
    { title: "Queima de Gordura Acelerada", desc: "Entre no estado de cetose onde seu corpo usa gordura como combustível principal.", icon: Zap },
    { title: "Mais Resposição Hormonal", desc: "Regule seus hormônios naturalmente através da alimentação estratégica.", icon: Award },
    { title: "Energia o Dia Todo", desc: "Diga adeus ao cansaço crônico e tenha foco total nas suas atividades.", icon: Clock },
    { title: "Controle da Compulsão", desc: "Reduza drasticamente a vontade de comer doces e carboidratos.", icon: Utensils },
  ];

  return (
    <section className="py-16 bg-white border-t border-gray-100">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12 uppercase tracking-tight font-display">
          ✅ Benefícios <span className="text-emerald-600">Para Você</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((b, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-4">
                <b.icon className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{b.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{b.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Results = () => (
  <section className="py-20 bg-emerald-900 text-white overflow-hidden">
    <div className="max-w-6xl mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-black uppercase font-display mb-4">
          RESULTADOS <span className="text-emerald-400">REAIS</span> DE MULHERES <span className="text-emerald-400">REAIS</span>
        </h2>
        <p className="text-emerald-100/60 max-w-2xl mx-auto">
          Veja com seus próprios olhos o que acontece em apenas 7 dias de protocolo rigoroso.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          { name: "Ana P.", lost: "-4.2kg", time: "7 dias", desc: "A barriga desinchou muito e eu voltei a ter ânimo para brincar com meus filhos.", image: "https://receitas.botdevendas.click/wp-content/uploads/2026/05/images-6.jpeg" },
          { name: "Carla M.", lost: "-5.0kg", time: "7 dias", desc: "Nunca achei que perderia 5kg tão rápido. A lista de compras facilitou tudo.", image: "https://receitas.botdevendas.click/wp-content/uploads/2026/05/images-5.jpeg" },
          { name: "Sônia T.", lost: "-3.8kg", time: "7 dias", desc: "Aos 52 anos, o metabolismo é lento, mas o protocolo funcionou como mágica.", image: "https://receitas.botdevendas.click/wp-content/uploads/2026/05/images-4.jpeg" }
        ].map((res, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white/5 border border-white/10 rounded-3xl p-6 relative flex flex-col"
          >
            <div className="absolute -top-4 -right-4 bg-emerald-500 text-white font-black px-4 py-2 rounded-xl text-lg shadow-lg z-20">
              {res.lost}
            </div>
            
            <div className="relative mb-6 rounded-2xl overflow-hidden aspect-square">
              <img 
                src={res.image} 
                alt={res.name} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="mb-4 flex gap-1">
              {[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
            </div>
            <p className="text-base font-medium mb-6 leading-relaxed flex-grow">"{res.desc}"</p>
            <div className="flex items-center gap-3 pt-6 border-t border-white/10">
              <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center font-bold text-emerald-400">
                {res.name[0]}
              </div>
              <div>
                <p className="font-bold text-white leading-none">{res.name}</p>
                <p className="text-emerald-400 text-xs mt-1 uppercase font-bold tracking-widest">{res.time}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Indispensable = () => {
  const images = [
    "https://tododiaenergia.com.br/wp-content/uploads/2025/10/Queijo-coalho-com-oregano-e-tomate-cereja.png",
    "https://tododiaenergia.com.br/wp-content/uploads/2025/10/Picadinho-de-frango-e-repolho-ao-curry-com-salada-verde.png",
    "https://tododiaenergia.com.br/wp-content/uploads/2025/10/Salada-de-atum-com-pao-de-sementes-e-salada-verde.png",
    "https://tododiaenergia.com.br/wp-content/uploads/2025/10/Bolinho-de-frango-com-abobora-e-salada-verde.png",
    "https://tododiaenergia.com.br/wp-content/uploads/2025/10/Pimentao-recheado-com-carne-moida-e-salada-verde.png",
    "https://tododiaenergia.com.br/wp-content/uploads/2025/10/Bife-acebolado-co-ratatouille-e-salada-verde.png",
    "https://tododiaenergia.com.br/wp-content/uploads/2025/10/Salmao-com-couve-flor-assada-e-salada-verde.png",
    "https://tododiaenergia.com.br/wp-content/uploads/2025/10/Ratatouille.png"
  ];

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 mb-12">
        <h2 className="text-3xl md:text-4xl font-black text-gray-900 uppercase font-display text-center leading-tight">
          O QUE TORNA ESSE LIVRO <span className="text-emerald-600">INDISPENSÁVEL</span> NA SUA ROTINA <span className="text-emerald-600">EMAGRECIMENTO?</span>
        </h2>
      </div>
      
      <div className="relative">
        {/* Infinite Auto-scrolling Carousel */}
        <div className="flex overflow-hidden">
          <motion.div 
            className="flex gap-4 px-4"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 40,
                ease: "linear",
              },
            }}
          >
            {[...images, ...images].map((src, i) => (
              <div 
                key={i} 
                className="shrink-0 w-[280px] md:w-[350px] aspect-square rounded-3xl overflow-hidden shadow-lg border border-gray-100"
              >
                <img 
                  src={src} 
                  alt={`Receita ${i + 1}`} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </motion.div>
        </div>
        
        {/* Recipe Highlights Box - Updated for Keto Consistency */}
        <div className="max-w-3xl mx-auto bg-emerald-50 rounded-[40px] p-8 md:p-12 border border-emerald-100 shadow-sm mt-20 mb-8 mx-4 md:mx-auto">
          <p className="text-emerald-900 font-medium text-lg md:text-xl leading-relaxed mb-8">
            Se você acha que dieta cetogênica é limitada ou sem graça... você está perdendo o segredo para <span className="font-bold underline decoration-emerald-300">emagrecer comendo o que ama!</span>
          </p>
          
          <div className="space-y-4 mb-10">
            <p className="font-black text-gray-900 uppercase tracking-tight text-sm">QUEM JÁ GARANTIU NOSSO E-BOOK APRENDEU A FAZER:</p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                "Mousses de chocolate amargo ultra cremosos",
                "Pães de amêndoas que não quebram a cetose",
                "Brigadeiro Keto (com gorduras boas)",
                "Shakes energéticos que saciam por horas"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-gray-700">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-sm font-bold">{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-gray-500 text-sm italic mt-4">… e tudo isso com ingredientes reais, fáceis e sem complicações</p>
          </div>

          <div className="flex justify-center">
            <a 
              href="#pricing"
              className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white font-black py-5 px-10 rounded-2xl text-xl flex items-center justify-center gap-2 shadow-lg shadow-emerald-100 transition-all hover:scale-105 active:scale-95 uppercase tracking-tight"
            >
              Quero emagrecer ate 5kg agora!
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

const IncludedItems = () => {
  const items = [
    { title: "Protocolo Cetogênico de 7 Dias", desc: "O passo a passo detalhado para o que comer.", icon: BookOpen },
    { title: "Lista de Compras Ultra-Organizada", desc: "Saiba exatamente o que comprar sem desperdício.", icon: CheckCircle2 },
    { title: "Receitas Rápidas e Deliciosas", desc: "Pratos prontos em menos de 15 minutos.", icon: Utensils },
    { title: "Cardápio para Quem Mora no Exterior", desc: "Adaptado com ingredientes universais.", icon: Globe },
    { title: "Guia para Menopausa e +40", desc: "Cuidados específicos para esta fase da vida.", icon: Zap },
  ];

  return (
    <section className="py-20 bg-gray-900 text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 blur-3xl rounded-full -mr-32 -mt-32"></div>
      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black mb-4 uppercase font-display">O que você vai <span className="text-emerald-400 font-serif italic lowercase tracking-tight">receber</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Tudo que você precisa para uma transformação completa, sem adivinhações.</p>
          <div className="mt-8 flex justify-center">
            <img 
              src="https://receitas.botdevendas.click/wp-content/uploads/2026/05/ChatGPT-Image-8-de-mai.-de-2026-11_35_56.png" 
              alt="Entregáveis do Protocolo" 
              className="rounded-2xl shadow-xl max-w-full h-auto md:max-w-xl border border-white/10"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="flex gap-4 p-5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
            >
              <div className="shrink-0 w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                <item.icon className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <h4 className="font-bold text-emerald-50">{item.title}</h4>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Bonuses = () => (
  <section className="py-20 bg-emerald-50">
    <div className="max-w-5xl mx-auto px-4">
      <div className="text-center mb-12">
        <span className="inline-block px-4 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold uppercase tracking-widest mb-4">
          Presentes para você
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 uppercase font-display">
          🎁 BÔNUS EXCLUSIVOS <span className="text-emerald-600 underline decoration-2 underline-offset-4">INCLUÍDOS</span>
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-center max-w-3xl mx-auto">
        {[
          { title: "Guia Anti-Inflamatório 🌿", price: "R$ 97" },
          { title: "Receitas Doces Keto 🍫", price: "R$ 47" }
        ].map((bonus, i) => (
          <div key={i} className="bg-white p-8 rounded-3xl border border-emerald-100 shadow-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-3 bg-red-500 text-white text-[10px] font-black transform rotate-12 translate-x-2 -translate-y-1"> GRÁTIS </div>
            <h3 className="text-lg font-black text-gray-900 mb-2">{bonus.title}</h3>
            <p className="text-gray-400 text-sm line-through">De {bonus.price}</p>
            <p className="text-emerald-600 font-bold">Por R$ 0,00</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Pricing = ({ onSelectBasic }: { onSelectBasic: () => void }) => {
  return (
    <section className="py-24 px-4 bg-white" id="pricing">
      <div className="max-w-4xl mx-auto text-center mb-16">
        <h2 className="text-4xl font-black text-gray-900 uppercase leading-none mb-4 font-display">ESCOLHA SEU PLANO</h2>
        <p className="text-gray-500">Oferta válida por tempo limitado ou até esgotarem as vagas do grupo.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {/* Basic Plan */}
        <div className="bg-gray-50 p-8 rounded-[40px] border-2 border-gray-100 relative shadow-sm hover:border-emerald-200 transition-colors">
          <h3 className="text-2xl font-black mb-2 uppercase text-gray-800">Oferta Básica</h3>
          <p className="text-gray-500 text-sm mb-6">Comece sua jornada hoje mesmo.</p>
          <div className="mb-8">
            <p className="text-gray-400 line-through text-sm">De R$ 197,00</p>
            <p className="text-4xl font-black text-gray-900">R$ 17,00</p>
            <p className="text-gray-500 text-xs">ou 3x de R$ 5,95</p>
          </div>
          <ul className="space-y-4 mb-10 text-left">
            <li className="flex items-start gap-3 text-sm font-medium">
              <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" /> 
              <span>Protocolo Cetogênico Express (7 dias para entrar em cetose e perder de 3 a 5kg).</span>
            </li>
            <li className="flex items-start gap-3 text-sm font-medium">
              <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" /> 
              <span>Suporte + Garantia</span>
            </li>
            <li className="flex items-start gap-3 text-sm font-medium">
              <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" /> 
              <span>Acesso vitalício</span>
            </li>
            <li className="flex items-start gap-3 text-sm font-medium">
              <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" /> 
              <span>Entrega imediata</span>
            </li>
          </ul>
          <button 
            onClick={onSelectBasic}
            className="w-full py-4 bg-gray-900 text-white font-bold rounded-2xl hover:bg-black transition-colors uppercase tracking-tight cursor-pointer"
          >
            Selecionar Plano
          </button>
        </div>

        {/* Pro Plan */}
        <div className="bg-emerald-600 p-8 rounded-[40px] border-4 border-emerald-400 relative shadow-2xl shadow-emerald-200 transform md:scale-105">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-amber-400 text-black px-6 py-2 rounded-full font-black text-xs uppercase tracking-widest shadow-lg">
            MAIS VENDIDO 🔥
          </div>
          <h3 className="text-2xl font-black mb-2 uppercase text-white">Pacote Completo</h3>
          <p className="text-emerald-100 text-sm mb-6">Transformação total e acompanhamento.</p>
          <div className="mb-8">
            <p className="text-emerald-200/50 line-through text-sm">De R$ 497,00</p>
            <p className="text-4xl font-black text-white">R$ 37,00</p>
            <p className="text-emerald-100 text-xs">ou 5x de R$ 7,99</p>
          </div>
          <ul className="space-y-4 mb-10 text-left">
            {[
              "Protocolo Cetogênico Express",
              "Lista Inteligente de Compras",
              "Receitas Rápidas e Deliciosas (prontas em até 20 min, aprovadas pela família).",
              "Cardápio para Quem Mora no Exterior",
              "Guia para Menopausa e +40",
              "Guia Anti-Inflamatório",
              "Receitas Doces Keto",
              "Suporte + Garantia",
              "Acesso vitalício",
              "Entrega imediata"
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-sm font-medium text-white">
                <CheckCircle2 className="w-5 h-5 text-amber-300 fill-amber-300/10 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a 
            href="https://camelfy.com.br/checkout?p=234cf579cd3716aea68b9c4e4af0817d"
            className="block text-center w-full py-4 bg-white text-emerald-600 font-black rounded-2xl hover:bg-emerald-50 transition-colors uppercase tracking-tight shadow-md"
          >
            QUERO O PACOTE COMPLETO
          </a>
        </div>
      </div>
    </section>
  );
};

const Guarantee = () => (
  <section className="py-20 bg-gray-50 text-center px-4">
    <div className="max-w-3xl mx-auto p-12 bg-white rounded-3xl border border-gray-200 shadow-sm">
      <div className="mb-6 flex justify-center">
        <div className="relative">
          <ShieldCheck className="w-24 h-24 text-emerald-600" />
          <div className="absolute inset-0 flex items-center justify-center font-black text-emerald-600 mt-2 text-xl">
            7
          </div>
        </div>
      </div>
      <h2 className="text-2xl font-black text-gray-900 uppercase mb-4 font-display">GARANTIA INCONDICIONAL DE 7 DIAS</h2>
      <p className="text-gray-600 leading-relaxed mb-6">
        Se por qualquer motivo você não ficar 100% satisfeita com o conteúdo, se achar que não é para você ou se não ver resultados nos primeiros 7 dias, basta nos enviar um e-mail e <strong>devolvemos todo o seu dinheiro</strong>. Sem perguntas, sem burocracia.
      </p>
      <div className="flex items-center justify-center gap-6 py-6 border-t border-gray-100 mt-8">
        <div className="flex flex-col items-center gap-1 opacity-60">
          <ShieldCheck className="w-8 h-8 text- emerald-600" />
          <span className="text-[10px] font-bold uppercase">Compra Segura</span>
        </div>
        <div className="flex flex-col items-center gap-1 opacity-60">
          <CreditCard className="w-8 h-8 text-gray-600" />
          <span className="text-[10px] font-bold uppercase">Cartão de Crédito</span>
        </div>
        <div className="flex flex-col items-center gap-1 opacity-60">
          <Zap className="w-8 h-8 text-emerald-500" />
          <span className="text-[10px] font-bold uppercase">Pix Imediato</span>
        </div>
      </div>
    </div>
  </section>
);

const Testimonials = () => {
  const reviews = [
    { name: "Mariana Silva", text: "Perdi 4.5kg na primeira semana! Eu não acreditava que seria tão rápido. O guia de compras ajudou muito.", rating: 5 },
    { name: "Luciana Costa", text: "Tenho 45 anos e achava que meu metabolismo estava parado. O protocolo mudou minha vida e disposição.", rating: 5 },
    { name: "Renata Oliveira", text: "As receitas são deliciosas, nem parece que estou de dieta. O grupo do zap é maravilhoso!", rating: 5 },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 uppercase font-display">O QUE ESTÃO <span className="text-emerald-600">FALANDO</span></h2>
          <div className="flex justify-center gap-1 mt-4">
            {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />)}
          </div>
          <p className="text-gray-500 mt-2">Média 4.9/5 estrelas baseada em +1200 alunas</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <div key={i} className="p-8 rounded-2xl bg-gray-50 border border-gray-100 flex flex-col justify-between">
              <div>
                <p className="text-gray-700 italic mb-6">"{r.text}"</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-200 flex items-center justify-center font-bold text-emerald-700">
                  {r.name[0]}
                </div>
                <span className="font-bold text-gray-900">{r.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const questions = [
    { q: "Preciso cozinhar muito?", a: "Não! O protocolo foi pensado para mulheres reais com rotinas corridas. Temos opções de refeições super rápidas e práticas que ficam prontas em minutos." },
    { q: "Tenho mais de 50 anos / estou na menopausa. Funciona?", a: "Sim! Inclusive a dieta cetogênica é uma das melhores estratégias para regular os hormônios e combater o metabolismo lento comum após os 40 e 50 anos." },
    { q: "E se eu não tiver tempo para o grupo?", a: "O material é 100% individual e você pode seguir no seu próprio ritmo. O grupo é um bônus para quem gosta de troca de experiências, mas não é obrigatório para ter resultados." },
    { q: "Os ingredientes são caros?", a: "Pelo contrário! Você vai economizar ao parar de comprar produtos industrializados e ultraprocessados. Focamos em comida de verdade que você encontra em qualquer supermercado." },
    { q: "E depois dos 7 dias?", a: "Você terá o conhecimento necessário para manter um estilo de vida saudável. O protocolo serve como um 'reset' metabólico, mas as receitas e princípios podem ser usados para sempre." },
    { q: "Contra indicações da Missão?", a: "O protocolo não é recomendado para gestantes, lactantes ou pessoas com doenças renais graves sem acompanhamento médico. Se tiver alguma condição de saúde pré-existente, consulte seu médico." },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-black text-gray-900 uppercase font-display text-center mb-12">Perguntas <span className="text-emerald-600">frequentes</span></h2>
        <div className="space-y-4">
          {questions.map((item, i) => (
            <div key={i} className="border-b border-gray-100">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full py-4 flex items-center justify-between text-left hover:text-emerald-600 transition-colors group"
              >
                <span className="font-bold text-gray-900 group-hover:text-emerald-600 transition-colors">{item.q}</span>
                <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${openIndex === i ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="pb-6 text-gray-600 leading-relaxed">
                      {item.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="py-12 bg-gray-900 text-gray-500 text-center px-4 border-t border-white/5">
    <div className="max-w-4xl mx-auto">
      <div className="flex flex-col items-center gap-2 mb-8">
        <Leaf className="w-8 h-8 text-emerald-500" />
        <h3 className="text-white font-black uppercase font-display tracking-tight text-xl italic">Dieta Cetogenica</h3>
      </div>
      <div className="flex flex-wrap justify-center gap-6 text-xs font-medium uppercase tracking-widest mb-8">
        <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
        <a href="#" className="hover:text-white transition-colors">Políticas de Privacidade</a>
        <a href="#" className="hover:text-white transition-colors">Contato</a>
      </div>
      <p className="text-xs">© 2026 Keto Elite. Todos os direitos reservados.</p>
    </div>
  </footer>
);

const SalesNotification = () => {
  const [visible, setVisible] = useState(false);
  const [data, setData] = useState({ name: '', city: '', time: '' });

  const notifications = [
    { name: "Ricardo", city: "Porto Alegre", time: "19 minutos" },
    { name: "Mariana", city: "São Paulo", time: "5 minutos" },
    { name: "Juliana", city: "Rio de Janeiro", time: "12 minutos" },
    { name: "Fernanda", city: "Curitiba", time: "8 minutos" },
    { name: "Carla", city: "Belo Horizonte", time: "25 minutos" },
  ];

  useEffect(() => {
    const showRandom = () => {
      const random = notifications[Math.floor(Math.random() * notifications.length)];
      setData(random);
      setVisible(true);
      setTimeout(() => setVisible(false), 5000);
    };

    const timer = setInterval(showRandom, 15000);
    setTimeout(showRandom, 3000); // Initial delay

    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -100, opacity: 0 }}
          className="fixed bottom-6 left-6 z-[60] bg-white p-4 rounded-2xl shadow-2xl border border-emerald-50 flex items-center gap-4 max-w-[280px]"
        >
          <div className="shrink-0 w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6 text-emerald-600" />
          </div>
          <div>
            <p className="text-sm font-black text-gray-900 leading-none mb-1">{data.name}</p>
            <p className="text-xs text-gray-500 leading-none mb-1">{data.city}</p>
            <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-tight">Acabou de comprar o e-book!</p>
            <p className="text-[10px] text-gray-400 mt-1">{data.time}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const UpsellPopup = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
        >
          <motion.div 
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="bg-white w-full max-w-lg rounded-[40px] overflow-hidden shadow-2xl flex flex-col relative"
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 text-gray-400 hover:text-gray-900 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="bg-amber-400 p-6 text-center">
              <p className="text-black font-black uppercase text-lg tracking-tight">
                ESPERE! TEMOS UMA OFERTA MELHOR PARA VOCÊ!
              </p>
            </div>

            <div className="p-10 text-center">
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Só hoje por apenas <span className="text-emerald-600 font-black">R$ 27,00</span>, você leva o <span className="text-gray-900 font-black">PACOTE COMPLETO</span> com todas as receitas exclusivas e bônus especiais.
              </p>

              <div className="space-y-4">
                <a 
                  href="https://camelfy.com.br/checkout?p=e86aca76078ee41790d51df593d5ee22"
                  className="block w-full py-5 bg-emerald-600 text-white font-black rounded-2xl text-xl shadow-xl shadow-emerald-200 hover:bg-emerald-700 transition-all hover:scale-105 active:scale-95 uppercase tracking-tight"
                >
                  SIM, QUERO O COMPLETO
                </a>
                <a 
                  href="https://camelfy.com.br/checkout?p=ccd4384c9c1b8d560cc8bffd50fef21e"
                  className="block w-full py-4 text-gray-400 font-bold hover:text-gray-600 transition-colors text-sm uppercase tracking-widest"
                >
                  NÃO, QUERO APENAS O BÁSICO
                </a>
              </div>

              <div className="mt-8 flex items-center justify-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                <Lock className="w-3 h-3" /> 🔒 COMPRA 100% SEGURA E GARANTIDA
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [isUpsellOpen, setIsUpsellOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#F9FAFB] font-sans selection:bg-emerald-200 selection:text-emerald-900">
      <Header />
      
      {/* Sticky Bottom CTA for Mobile */}
      <AnimatePresence>
        {scrolled && (
          <motion.div 
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-0 left-0 right-0 p-4 z-50 md:hidden flex justify-center"
          >
            <a 
              href="#pricing"
              className="w-full bg-emerald-600 text-white font-black py-4 rounded-xl shadow-2xl flex items-center justify-center gap-2 active:scale-95 transition-transform"
            >
              Quero emagrecer ate 5kg agora! 
              <ArrowRight className="w-5 h-5" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <SalesNotification />
      <UpsellPopup isOpen={isUpsellOpen} onClose={() => setIsUpsellOpen(false)} />

      <main>
        <Hero />
        <Benefits />
        <Results />
        <Testimonials />
        <Indispensable />
        <IncludedItems />
        <Bonuses />
        <Pricing onSelectBasic={() => setIsUpsellOpen(true)} />
        <Guarantee />
        <FAQ />
      </main>

      <Footer />
    </div>
  );
}
