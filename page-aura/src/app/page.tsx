"use client";

import { motion, Variants } from "framer-motion";

// ----------------------------------------------------------------------
// ENGENHARIA DE ANIMAÇÃO DE ÍCONES (SVGs Nativos Reativos)
// ----------------------------------------------------------------------

const ServerIcon = () => (
  <motion.svg
    whileHover="animate"
    className="w-6 h-6 text-cyan-400"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
    <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
    <motion.line
      variants={{
        animate: {
          opacity: [1, 0.2, 1],
          transition: { repeat: Infinity, duration: 0.6 },
        },
      }}
      x1="6"
      y1="6"
      x2="6.01"
      y2="6"
      strokeWidth="2.5"
    />
    <motion.line
      variants={{
        animate: {
          opacity: [1, 0.2, 1],
          transition: { repeat: Infinity, duration: 0.6, delay: 0.2 },
        },
      }}
      x1="6"
      y1="18"
      x2="6.01"
      y2="18"
      strokeWidth="2.5"
    />
  </motion.svg>
);

const PipelineIcon = () => (
  <motion.svg
    whileHover="animate"
    className="w-6 h-6 text-indigo-400"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
    />
    <motion.path
      variants={{
        animate: {
          y: [0, 4, 0],
          transition: { repeat: Infinity, duration: 1.2, ease: "easeInOut" },
        },
      }}
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 4v8"
    />
  </motion.svg>
);

const ShieldIcon = () => (
  <motion.svg
    whileHover="animate"
    className="w-6 h-6 text-cyan-400"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
    />

    <motion.path
      variants={{
        animate: {
          pathLength: [0, 1],
          opacity: [0, 1],
          transition: {
            duration: 0.8,
          },
        },
      }}
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9 12l2 2 4-4"
    />
  </motion.svg>
);

const GameIcon = () => (
  <motion.svg
    whileHover="animate"
    className="w-6 h-6 text-purple-400"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <rect x="2" y="6" width="20" height="12" rx="3" />

    <motion.path
      variants={{
        animate: {
          x: [-1, 1, -1],
          transition: {
            repeat: Infinity,
            duration: 0.5,
          },
        },
      }}
      d="M6 12h4M8 10v4"
      strokeLinecap="round"
    />

    <motion.circle
      variants={{
        animate: {
          scale: [1, 1.2, 1],
          transition: {
            repeat: Infinity,
            duration: 0.8,
          },
        },
      }}
      cx="15"
      cy="12"
      r="1"
      fill="currentColor"
    />

    <motion.circle
      variants={{
        animate: {
          scale: [1, 1.2, 1],
          transition: {
            repeat: Infinity,
            duration: 0.8,
            delay: 0.1,
          },
        },
      }}
      cx="18"
      cy="12"
      r="1"
      fill="currentColor"
    />
  </motion.svg>
);

// Layout Micro-interactions
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.05 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 100, damping: 15 },
  },
};

export default function PauloNetoPremiumPortfolio() {
  return (
    <main className="min-h-screen bg-[#020205] text-slate-100 font-sans antialiased selection:bg-cyan-500/30 overflow-x-hidden relative">
      {/* Luz Estática de Fundo Industrial */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] bg-gradient-to-b from-indigo-950/20 via-transparent to-transparent blur-3xl pointer-events-none" />

      {/* Grid de Linhas Finas de Fundo (Tech Aspect) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a08_1px,transparent_1px),linear-gradient(to_bottom,#0f172a08_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 py-20 relative z-10">
        {/* HERO SECTION / HEADER */}
        <header className="mb-16 flex flex-col md:flex-row justify-between items-start md:items-end gap-8 border-b border-slate-900 pb-12">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-cyan-500/5 border border-cyan-500/10 text-cyan-400 text-[11px] font-mono uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              Recife, Brasil // Engenharia de Sistemas
            </div>
            <h1 className="text-5xl md:text-6xl font-black tracking-tight text-white">
              Paulo A. M. Neto
            </h1>
            <p className="text-lg text-slate-400 max-w-2xl font-light leading-relaxed">
              Desenvolvedor especialista em arquitetura Node.js, ecossistemas
              React, governança de APIs REST e automação de infraestrutura.
            </p>
          </div>

          {/* CTAs de Conversão */}
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
            <a
              href="mailto:arquivopauloneto@hotmail.com"
              className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 text-xs font-mono tracking-wide transition-all"
            >
              arquivopauloneto@hotmail.com
            </a>
            <a
              href="https://www.linkedin.com/in/paulonetodev"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:opacity-90 text-xs font-semibold text-white transition-all shadow-lg shadow-cyan-950/50"
            >
              Acessar LinkedIn Oficial
            </a>
          </div>
        </header>

        {/* BENTO GRID PRINCIPAL */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
        >
          {/* CARD 1: POSICIONAMENTO E SUSTENTAÇÃO (Ocupa 2 colunas) */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-2 p-8 rounded-3xl bg-slate-900/20 border border-slate-900/60 backdrop-blur-md flex flex-col justify-between group hover:border-slate-800 transition-all duration-300"
          >
            <div>
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-mono tracking-widest text-cyan-400 uppercase">
                  Resumo da Carreira
                </span>
                <ServerIcon />
              </div>
              <h2 className="text-2xl font-bold text-white mt-6 tracking-tight">
                Aplicações Corporativas de Alta Disponibilidade
              </h2>
              <p className="text-slate-400 text-sm mt-4 leading-relaxed font-light">
                Mais de 7 anos construindo e sustentando softwares críticos nos
                setores de CRM e Telecom na Accenture. Atuação focada em
                engenharia backend e frontend robusta, integração de
                microsserviços legados e novos através de ecossistemas REST
                documentados via Swagger.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 mt-8">
              {[
                "Node.js",
                "React.js",
                "Vue.js",
                "Next.js",
                "Nest.js",
                "APIs REST",
                "SQL",
                "Swagger",
                "Git",
                "Release Management",
                "Metodologias Ágeis",
              ].map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] font-mono px-2.5 py-1 bg-slate-950 rounded-md border border-slate-800/80 text-slate-400"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* CARD 2: CI/CD & AUTOMATION TERMINAL */}
          <motion.div
            variants={itemVariants}
            className="p-8 rounded-3xl bg-[#050814]/40 border border-cyan-500/5 backdrop-blur-md flex flex-col justify-between group hover:border-cyan-500/10 transition-all duration-300 relative overflow-hidden"
          >
            <div>
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-mono tracking-widest text-indigo-400 uppercase">
                  DevOps Mindset
                </span>
                <PipelineIcon />
              </div>
              <h3 className="text-lg font-bold text-white mt-6">
                Automação Contínua
              </h3>
              <p className="text-slate-400 text-xs mt-2 leading-relaxed font-light">
                Desenvolvimento focado na eliminação de atritos operacionais
                através de arquiteturas modernas de deployment.
              </p>
            </div>
            <div className="space-y-3 mt-8 font-mono">
              <div className="flex justify-between items-center text-xs border-b border-slate-900/60 pb-2">
                <span className="text-slate-500">Entrega</span>
                <span className="text-cyan-400 text-[11px]">
                  CI / CD Pipelines
                </span>
              </div>
              <div className="flex justify-between items-center text-xs border-b border-slate-900/60 pb-2">
                <span className="text-slate-500">Gateway</span>
                <span className="text-slate-300 text-[11px]">
                  Google Apigee
                </span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500">Engine</span>
                <span className="text-indigo-400 text-[11px]">
                  Java Collections
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="p-8 rounded-3xl bg-slate-900/20 border border-slate-900/60 backdrop-blur-md flex flex-col justify-between"
          >
            <div className="space-y-6">
              <div>
                <span className="text-[10px] font-mono tracking-widest text-cyan-400 uppercase mb-4 block">
                  Experiência Profissional
                </span>
                <h3 className="text-xl font-bold text-white mt-1">
                  Accenture Brasil
                </h3>
                <p className="text-xs text-cyan-400 font-mono mt-0.5">
                  7 anos e 6 meses de experiência
                </p>
              </div>

              <div className="space-y-5 relative border-l border-slate-800 pl-4 ml-1">
                <div className="relative">
                  <div className="absolute -left-[21px] top-1.5 w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#00F0FF]" />
                  <h4 className="text-xs font-semibold text-white">
                    Application Development Associate
                  </h4>
                  <p className="text-[10px] font-mono text-slate-500">
                    Jun 2020 — Abr 2026
                  </p>
                </div>
                <div className="relative">
                  <div className="absolute -left-[21px] top-1.5 w-2 h-2 rounded-full bg-slate-800" />
                  <h4 className="text-xs font-semibold text-slate-400">
                    Application Development New Associate
                  </h4>
                  <p className="text-[10px] font-mono text-slate-600">
                    Nov 2018 — Jun 2020
                  </p>
                </div>
              </div>
            </div>
            <p className="text-[11px] font-light text-slate-500 mt-6 leading-relaxed">
              Atuação direta na sustentação de arquiteturas de microsserviços
              para grandes players do mercado nacional.
            </p>
          </motion.div>

          {/* CARD 4: CERTIFICAÇÕES CORPORATIVAS (Ocupa 2 colunas) */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-2 p-8 rounded-3xl bg-slate-900/20 border border-slate-900/60 backdrop-blur-md flex flex-col justify-between group hover:border-slate-800 transition-all duration-300"
          >
            <div>
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-mono tracking-widest text-cyan-400 uppercase">
                  Validações de Mercado
                </span>
                <ShieldIcon />
              </div>
              <h3 className="text-xl font-bold text-white mt-4">
                Certificações & Especializações
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-6">
                {[
                  "Google Cloud Apigee API Platform",
                  "Reinvention with Agentic AI",
                  "Scrum Foundation Professional (SFPC)",
                  "Developing Secure Mobile Apps (Tips & Tricks)",
                  "Implementando Collections e Streams com Java",
                  "Pós-Graduação: Projetos e Arquiteturas em Cloud Computing",
                ].map((cert) => (
                  <div
                    key={cert}
                    className="flex items-center gap-3 p-3 rounded-xl bg-slate-950/50 border border-slate-900 group-hover:border-slate-800/60 transition-colors"
                  >
                    <span className="w-1 h-1 rounded-full bg-indigo-500 shrink-0" />
                    <span className="text-xs text-slate-300 font-light truncate">
                      {cert}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="md:col-span-3 p-8 rounded-3xl bg-gradient-to-r from-[#050814]/30 to-slate-900/30 border border-slate-900/60"
          >
            <span className="text-[10px] font-mono tracking-widest text-cyan-400 uppercase mb-8 block">
              Formação acadêmica
            </span>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-purple-500/5 border border-purple-500/10 flex items-center justify-center shrink-0">
                  <GameIcon />
                </div>

                <div className="space-y-1">
                  <h4 className="text-base font-bold text-white">
                    Técnico: Programação de Jogos Digitais
                  </h4>

                  <p className="text-xs text-slate-400 max-w-3xl font-light leading-relaxed">
                    UNINABUCO (Técnico) - (2014 - 2015)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-purple-500/5 border border-purple-500/10 flex items-center justify-center shrink-0">
                  <GameIcon />
                </div>

                <div className="space-y-1">
                  <h4 className="text-base font-bold text-white">
                    Graduação: Programação de Jogos Digitais
                  </h4>

                  <p className="text-xs text-slate-400 max-w-3xl font-light leading-relaxed">
                    UNISÃOMIGUEL (Bacharelado) - (2015 - 2017)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-purple-500/5 border border-purple-500/10 flex items-center justify-center shrink-0">
                  <GameIcon />
                </div>

                <div className="space-y-1">
                  <h4 className="text-base font-bold text-white">
                    Pós-graduação Lato Sensu
                  </h4>

                  <p className="text-xs text-slate-400 max-w-3xl font-light leading-relaxed">
                    Projetos e Arquiteturas em Cloud Computing · (2021 - 2022)
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </main>
  );
}
