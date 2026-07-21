import React, { useState } from "react";
import { Compass, Sparkles, Network, ArrowRight, UserCheck, Trophy, Target } from "lucide-react";
import { COURSES } from "../data";

const ROLES = [
  { id: "pm", name: "Project Manager / Gestor de Proyectos", icon: "UserCheck", defaultLevel: "medio" },
  { id: "da", name: "Analista de Datos / Business Analyst", icon: "Database", defaultLevel: "alto" },
  { id: "eng", name: "Ingeniero de Redes o Sistemas / Desarrollador", icon: "Code", defaultLevel: "alto" },
  { id: "mkt", name: "Especialista en Marketing o Comercial", icon: "Zap", defaultLevel: "bajo" },
  { id: "hr", name: "Gestión de Talento / Recursos Humanos", icon: "UserCheck", defaultLevel: "bajo" }
];

const TARGET_LEVELS = [
  { id: "bajo", name: "Comprensión General & Productividad (Básico)", desc: "Entender el impacto de la IA y optimizar tareas personales diarias." },
  { id: "medio", name: "Diseño & Implementación de Negocio (Intermedio)", desc: "Gestionar proyectos de datos, regular sesgos y plantear casos de uso éticos." },
  { id: "alto", name: "Desarrollo de Sistemas e Integración (Avanzado)", desc: "Escribir integraciones de APIs, crear arquitecturas RAG y conectar modelos a bases de datos." }
];

export default function PathSimulatorView() {
  const [selectedRole, setSelectedRole] = useState("pm");
  const [selectedLevel, setSelectedLevel] = useState("medio");
  const [simulationResult, setSimulationResult] = useState<any | null>(null);

  const handleSimulate = () => {
    // Generate custom syllabus based on inputs
    let recommendedCourses: string[] = [];
    let focusAreas: string[] = [];
    let estimatedTime = "";
    let finalProfileBadge = "";

    const roleName = ROLES.find(r => r.id === selectedRole)?.name.split(" / ")[0] || "";

    if (selectedLevel === "bajo") {
      recommendedCourses = ["ia-productividad", "etica-gobernanza"];
      focusAreas = [
        "Prompt Engineering avanzado para redactar propuestas comerciales de valor.",
        "Automatización de reportes de red e hilos de correo corporativos.",
        "Cumplimiento ético según la AI Act europea aplicable a consultoría."
      ];
      estimatedTime = "20 horas de estudio sugeridas";
      finalProfileBadge = `Especialista en Productividad IA (${roleName})`;
    } else if (selectedLevel === "medio") {
      recommendedCourses = ["ia-productividad", "estrategia-datos", "etica-gobernanza"];
      focusAreas = [
        "Definición de Feature Stores y pipelines para retención de suscriptores (Churn).",
        "Detección y mitigación de sesgos en algoritmos de facturación.",
        "Marcos prácticos de gobernanza y privacidad de datos corporativos (RGPD)."
      ];
      estimatedTime = "38 horas de estudio sugeridas";
      finalProfileBadge = `Gestor de Proyectos de IA (${roleName})`;
    } else {
      recommendedCourses = ["estrategia-datos", "desarrollo-genai"];
      focusAreas = [
        "Construcción de bases de datos vectoriales e ingesta semántica (RAG).",
        "Declaración de esquemas JSON para llamadas a funciones (Function Calling) seguras.",
        "Integración del SDK @google/genai en servidores de producción."
      ];
      estimatedTime = "42 horas de estudio sugeridas";
      finalProfileBadge = `Ingeniero de Soluciones GenAI (${roleName})`;
    }

    const compiledCoursesList = COURSES.filter(c => recommendedCourses.includes(c.id));

    setSimulationResult({
      roleName,
      badge: finalProfileBadge,
      time: estimatedTime,
      courses: compiledCoursesList,
      focus: focusAreas
    });
  };

  return (
    <div id="path-simulator-view" className="py-10 max-w-5xl mx-auto space-y-10">
      
      {/* View Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <h2 className="font-sans text-3xl font-extrabold tracking-tight text-tertiary">
          Simulador de Ruta de Carrera en IA
        </h2>
        <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
          Traza un plan curricular personalizado para tus metas profesionales combinando los módulos oficiales de Telefónica Digital Edge.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Input Configuration card (5 Columns) */}
        <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-border-light shadow-sm space-y-6">
          
          {/* Role selection dropdown/list */}
          <div className="space-y-3">
            <label className="font-sans text-xs font-bold uppercase tracking-wider text-tertiary">1. Selecciona tu Rol de Trabajo</label>
            <div className="flex flex-col gap-2">
              {ROLES.map((role) => (
                <button
                  key={role.id}
                  onClick={() => setSelectedRole(role.id)}
                  className={`w-full text-left p-3 rounded-xl border text-xs flex items-center justify-between transition-all cursor-pointer ${
                    selectedRole === role.id
                      ? "border-primary bg-primary/5 text-primary-dark font-bold"
                      : "border-border-light hover:border-slate-300 hover:bg-bg-base/40 text-on-surface-variant"
                  }`}
                >
                  <span>{role.name}</span>
                  {selectedRole === role.id && <Sparkles className="h-4 w-4 text-primary animate-pulse" />}
                </button>
              ))}
            </div>
          </div>

          {/* Level target selection */}
          <div className="space-y-3 pt-4 border-t border-border-light/60">
            <label className="font-sans text-xs font-bold uppercase tracking-wider text-tertiary">2. Define tu Objetivo de Competencias</label>
            <div className="flex flex-col gap-2.5">
              {TARGET_LEVELS.map((level) => (
                <button
                  key={level.id}
                  onClick={() => setSelectedLevel(level.id)}
                  className={`w-full text-left p-4 rounded-xl border text-xs transition-all cursor-pointer space-y-1 ${
                    selectedLevel === level.id
                      ? "border-secondary bg-secondary/5 text-secondary-dark"
                      : "border-border-light hover:border-slate-300 hover:bg-bg-base/40 text-on-surface-variant"
                  }`}
                >
                  <p className="font-bold">{level.name}</p>
                  <p className="text-[10px] text-on-surface-variant leading-relaxed font-normal">{level.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Simulate Action Button */}
          <button
            onClick={handleSimulate}
            className="w-full flex items-center justify-center space-x-2 rounded-lg bg-secondary hover:bg-secondary-dark py-3.5 text-sm font-bold text-white shadow-lg shadow-secondary/15 transition-all cursor-pointer"
          >
            <Target className="h-4.5 w-4.5 animate-pulse" />
            <span>Generar Ruta de Aprendizaje</span>
          </button>

        </div>

        {/* Right timeline results (7 Columns) */}
        <div className="lg:col-span-7">
          {simulationResult ? (
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-border-light shadow-sm space-y-6 animate-fade-in">
              
              {/* Header profile results */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border-light/60 pb-5">
                <div className="space-y-1">
                  <span className="font-mono text-[9px] font-bold text-primary uppercase tracking-widest">PERFIL ACADÉMICO RECOMENDADO</span>
                  <h3 className="font-sans text-xl font-extrabold text-tertiary">{simulationResult.badge}</h3>
                  <p className="text-xs text-on-surface-variant">{simulationResult.time}</p>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow-50 text-yellow-600 border border-yellow-100 shrink-0">
                  <Trophy className="h-6 w-6" />
                </div>
              </div>

              {/* Timeline curve */}
              <div className="space-y-6">
                <h4 className="font-sans text-xs font-bold uppercase tracking-wider text-tertiary">Plan de Estudios Sugerido</h4>
                
                <div className="relative border-l-2 border-primary/20 pl-6 space-y-8 ml-2">
                  {simulationResult.courses.map((course: any, idx: number) => (
                    <div key={course.id} className="relative">
                      {/* Circle dot marker */}
                      <span className="absolute -left-[31px] top-1.5 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-white border-2 border-primary shadow-sm">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                      </span>

                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <span className="font-mono text-[9px] bg-slate-100 text-on-surface-variant font-bold px-1.5 py-0.5 rounded">
                            PASO {idx + 1}
                          </span>
                          <span className="text-xs text-on-surface-variant font-mono">{course.duration}</span>
                        </div>
                        <h5 className="font-sans text-sm font-bold text-tertiary">{course.title}</h5>
                        <p className="text-xs text-on-surface-variant leading-relaxed max-w-md">{course.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Focus competencies lists */}
              <div className="pt-5 border-t border-border-light/60 space-y-3">
                <h4 className="font-sans text-xs font-bold uppercase tracking-wider text-tertiary">Habilidades Clave que Desarrollarás</h4>
                <ul className="space-y-2 text-xs text-on-surface-variant leading-relaxed">
                  {simulationResult.focus.map((item: string, idx: number) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <span className="text-secondary font-bold select-none mt-0.5">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          ) : (
            <div className="text-center py-16 bg-white rounded-2xl border border-border-light flex flex-col items-center justify-center p-6 min-h-[400px]">
              <Compass className="h-16 w-16 text-on-surface-variant opacity-30 mb-4 animate-spin-slow" />
              <h3 className="text-lg font-bold text-tertiary">Personaliza tu Trayectoria</h3>
              <p className="text-xs text-on-surface-variant mt-2 max-w-sm leading-relaxed mx-auto">
                Selecciona tu rol operativo e indica qué nivel de competencia deseas adquirir para generar una malla curricular a tu medida.
              </p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
