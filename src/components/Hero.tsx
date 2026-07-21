import React from "react";
import { ChevronRight, GraduationCap, Sparkles, Trophy, ShieldAlert, LineChart } from "lucide-react";

interface HeroProps {
  onExploreCourses: () => void;
  onSimulatePath: () => void;
}

export default function Hero({ onExploreCourses, onSimulatePath }: HeroProps) {
  return (
    <section id="hero-section" className="relative overflow-hidden py-16 sm:py-24 bg-gradient-to-b from-tertiary to-[#071a27] text-white">
      {/* Immersive portal background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[300px] w-[300px] rounded-full bg-secondary/10 blur-[100px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:32px_32px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Tech tag */}
            <div className="inline-flex items-center space-x-2 rounded-full bg-primary/15 border border-primary/20 px-3 py-1 text-xs font-semibold text-primary">
              <Sparkles className="h-3.5 w-3.5 animate-pulse" />
              <span>Plataforma Oficial de Capacitación AI</span>
            </div>

            {/* Display Heading */}
            <h1 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
              Lidera la era de la <br />
              <span className="text-primary">Inteligencia Artificial</span>
            </h1>

            {/* Subtext */}
            <p className="font-sans text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed">
              Desarrolla habilidades clave en modelos generativos, estrategia de datos, ética y orquestación avanzada en Telefónica. Aprende de mentores de clase mundial y certifícate.
            </p>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <button
                id="hero-explore-btn"
                onClick={onExploreCourses}
                className="flex items-center justify-center space-x-2 rounded-lg bg-secondary hover:bg-secondary-dark px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-secondary/20 transition-all cursor-pointer transform hover:-translate-y-0.5"
              >
                <GraduationCap className="h-5 w-5" />
                <span>Explorar Cursos</span>
                <ChevronRight className="h-4 w-4" />
              </button>
              
              <button
                id="hero-simulate-btn"
                onClick={onSimulatePath}
                className="flex items-center justify-center space-x-2 rounded-lg bg-transparent hover:bg-white/5 border border-slate-600 hover:border-slate-400 px-6 py-3.5 text-sm font-medium text-slate-200 transition-all cursor-pointer"
              >
                <span>Simular Ruta de Carrera</span>
              </button>
            </div>

          </div>

          {/* Hero Right Visual Column */}
          <div className="mt-12 lg:mt-0 lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none rounded-2xl bg-white/5 p-6 border border-white/10 backdrop-blur-md shadow-2xl">
              
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
                <span className="font-mono text-xs text-primary font-bold">TELEFÓNICA DIGITAL_EDGE // HUB</span>
                <div className="flex space-x-1">
                  <div className="h-2 w-2 rounded-full bg-red-500" />
                  <div className="h-2 w-2 rounded-full bg-yellow-500" />
                  <div className="h-2 w-2 rounded-full bg-green-500" />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-start space-x-3 p-3 rounded-lg bg-white/5 border border-white/5 hover:bg-white/10 transition-all">
                  <div className="flex h-8 w-8 items-center justify-center rounded bg-primary/20 text-primary">
                    <Trophy className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">Insignias Verificables</h3>
                    <p className="text-xs text-slate-400 mt-0.5">Desbloquea credenciales digitales oficiales listas para LinkedIn.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 p-3 rounded-lg bg-white/5 border border-white/5 hover:bg-white/10 transition-all">
                  <div className="flex h-8 w-8 items-center justify-center rounded bg-secondary/20 text-secondary">
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">Tutoría Activa por Gemini</h3>
                    <p className="text-xs text-slate-400 mt-0.5">Asistencia de IA las 24 horas del día para explicar código, arquitectura y conceptos.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 p-3 rounded-lg bg-white/5 border border-white/5 hover:bg-white/10 transition-all">
                  <div className="flex h-8 w-8 items-center justify-center rounded bg-yellow-500/20 text-yellow-500">
                    <ShieldAlert className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">Gobernanza y Casos Reales</h3>
                    <p className="text-xs text-slate-400 mt-0.5">Estudia marcos regulatorios éticos (EU AI Act) aplicados a telecomunicaciones.</p>
                  </div>
                </div>
              </div>

              {/* Mini visual metrics */}
              <div className="grid grid-cols-2 gap-3 mt-5 pt-4 border-t border-white/10">
                <div className="text-center p-2 rounded bg-white/5">
                  <p className="font-mono text-xl font-bold text-primary">100%</p>
                  <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Online y Flexible</p>
                </div>
                <div className="text-center p-2 rounded bg-white/5">
                  <p className="font-mono text-xl font-bold text-secondary">62h</p>
                  <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Syllabus de Alta Calidad</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
