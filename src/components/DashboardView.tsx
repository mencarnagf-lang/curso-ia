import React, { useState } from "react";
import { Course, StudentState } from "../types";
import { COURSES } from "../data";
import { BookOpen, Award, Flame, Clock, CheckCircle2, ChevronRight, Play, FileCheck, HelpCircle } from "lucide-react";

interface DashboardViewProps {
  student: StudentState;
  onSelectCourse: (course: Course) => void;
  onToggleLesson: (lessonId: string) => void;
  onTakeQuiz: (courseId: string) => void;
}

export default function DashboardView({ student, onSelectCourse, onToggleLesson, onTakeQuiz }: DashboardViewProps) {
  const [selectedCertificateCourse, setSelectedCertificateCourse] = useState<Course | null>(null);

  // Get enrolled courses structures
  const enrolledCoursesList = COURSES.filter(course => student.enrolledCourses.includes(course.id));

  // Count metrics
  const totalLessonsInEnrolled = enrolledCoursesList.reduce((acc, course) => acc + course.lessons.length, 0);
  const completedLessonsInEnrolledCount = enrolledCoursesList.reduce((acc, course) => {
    const courseLessonIds = course.lessons.map(l => l.id);
    const completedInThisCourse = courseLessonIds.filter(id => student.completedLessons.includes(id));
    return acc + completedInThisCourse.length;
  }, 0);

  const overallProgress = totalLessonsInEnrolled > 0 
    ? Math.round((completedLessonsInEnrolledCount / totalLessonsInEnrolled) * 100) 
    : 0;

  // Format today's date for certificate
  const currentDateFormatted = new Date().toLocaleDateString("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  return (
    <div id="dashboard-view" className="space-y-10 py-10 max-w-6xl mx-auto">
      
      {/* Overview stats board */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Enrolled Card */}
        <div className="bg-white p-5 rounded-xl border border-border-light shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-primary/10 rounded-lg text-primary">
            <BookOpen className="h-6 w-6" />
          </div>
          <div>
            <p className="text-2xl font-mono font-bold text-tertiary">{student.enrolledCourses.length}</p>
            <p className="text-xs font-sans text-on-surface-variant font-medium">Cursos Inscritos</p>
          </div>
        </div>

        {/* Progress Card */}
        <div className="bg-white p-5 rounded-xl border border-border-light shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-secondary/10 rounded-lg text-secondary">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div>
            <p className="text-2xl font-mono font-bold text-tertiary">{overallProgress}%</p>
            <p className="text-xs font-sans text-on-surface-variant font-medium">Progreso Global</p>
          </div>
        </div>

        {/* Learning streak Card */}
        <div className="bg-white p-5 rounded-xl border border-border-light shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-orange-50 rounded-lg text-orange-600 border border-orange-100">
            <Flame className="h-6 w-6 fill-orange-500 text-orange-500" />
          </div>
          <div>
            <p className="text-2xl font-mono font-bold text-tertiary">{student.streakDays} días</p>
            <p className="text-xs font-sans text-on-surface-variant font-medium">Racha Activa</p>
          </div>
        </div>

        {/* Hours Card */}
        <div className="bg-white p-5 rounded-xl border border-border-light shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-purple-50 rounded-lg text-purple-600 border border-purple-100">
            <Clock className="h-6 w-6" />
          </div>
          <div>
            <p className="text-2xl font-mono font-bold text-tertiary">{student.hoursCompleted} horas</p>
            <p className="text-xs font-sans text-on-surface-variant font-medium">Tiempo de Estudio</p>
          </div>
        </div>

      </div>

      {/* Main Body */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: List of Enrolled Courses & Detailed Lesson Tracks */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-sans text-xl font-bold text-tertiary">Mis Cursos Activos</h3>
            <span className="font-mono text-xs text-on-surface-variant uppercase font-semibold">Tonal Layers & Soft Shadows</span>
          </div>

          {enrolledCoursesList.length > 0 ? (
            enrolledCoursesList.map((course) => {
              const courseLessons = course.lessons;
              const courseLessonIds = courseLessons.map(l => l.id);
              const completedInThisCourse = courseLessonIds.filter(id => student.completedLessons.includes(id));
              const progressPercentage = courseLessons.length > 0
                ? Math.round((completedInThisCourse.length / courseLessons.length) * 100)
                : 0;

              const isCertified = student.quizzesPassed[course.id] !== undefined;

              return (
                <div 
                  key={course.id}
                  className="bg-white rounded-2xl border border-border-light shadow-sm overflow-hidden p-6 space-y-6"
                >
                  {/* Course info top row */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h4 className="font-sans text-lg font-bold text-tertiary hover:text-primary transition-colors cursor-pointer" onClick={() => onSelectCourse(course)}>
                        {course.title}
                      </h4>
                      <p className="text-xs text-on-surface-variant mt-0.5">{course.duration} totales • {course.difficulty}</p>
                    </div>

                    <div className="flex items-center space-x-2.5">
                      {isCertified ? (
                        <button
                          onClick={() => setSelectedCertificateCourse(course)}
                          className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary-dark font-semibold text-xs transition-all cursor-pointer"
                        >
                          <Award className="h-4 w-4" />
                          <span>Ver Certificado</span>
                        </button>
                      ) : (
                        <button
                          onClick={() => onTakeQuiz(course.id)}
                          className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-secondary hover:bg-secondary-dark text-white font-bold text-xs shadow-sm shadow-secondary/15 transition-all cursor-pointer"
                        >
                          <HelpCircle className="h-4 w-4" />
                          <span>Tomar Examen</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Dynamic Progress Bar (Thick horizontal secondary green) */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-semibold text-on-surface-variant">Progreso del programa:</span>
                      <span className="font-mono text-xs font-bold text-secondary">{progressPercentage}% Completado</span>
                    </div>
                    <div className="w-full bg-slate-100 h-3.5 rounded-full overflow-hidden">
                      <div 
                        className="bg-secondary h-full rounded-full transition-all duration-500 ease-out" 
                        style={{ width: `${progressPercentage}%` }}
                      />
                    </div>
                  </div>

                  {/* Lessons checklist toggle */}
                  <div className="space-y-3">
                    <h5 className="font-sans text-xs font-bold uppercase tracking-wider text-tertiary">Lista de Lecciones</h5>
                    <div className="divide-y divide-border-light/40 border border-border-light/60 rounded-xl overflow-hidden">
                      {courseLessons.map((lesson) => {
                        const isLessonCompleted = student.completedLessons.includes(lesson.id);

                        return (
                          <div 
                            key={lesson.id}
                            className={`flex items-center justify-between p-3 transition-colors ${
                              isLessonCompleted ? "bg-bg-base/30" : "hover:bg-bg-base/20"
                            }`}
                          >
                            <div className="flex items-center space-x-3">
                              {/* Custom Styled Checkbox */}
                              <input
                                type="checkbox"
                                checked={isLessonCompleted}
                                onChange={() => onToggleLesson(lesson.id)}
                                className="h-4.5 w-4.5 rounded border-gray-300 text-secondary focus:ring-secondary cursor-pointer"
                              />
                              <span 
                                className={`text-xs font-sans cursor-pointer transition-all ${
                                  isLessonCompleted ? "line-through text-on-surface-variant/70" : "font-medium text-tertiary"
                                }`}
                                onClick={() => onSelectCourse(course)}
                              >
                                {lesson.title}
                              </span>
                            </div>

                            <div className="flex items-center space-x-2">
                              <span className="font-mono text-[10px] bg-slate-100 text-on-surface-variant px-1.5 py-0.5 rounded uppercase font-semibold">
                                {lesson.type}
                              </span>
                              <span className="font-mono text-[10px] text-on-surface-variant">{lesson.duration}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                </div>
              );
            })
          ) : (
            <div className="text-center py-12 bg-white rounded-2xl border border-border-light">
              <BookOpen className="h-12 w-12 text-on-surface-variant mx-auto opacity-40 mb-3" />
              <h4 className="text-lg font-bold text-tertiary">No estás inscrito en ningún curso aún</h4>
              <p className="text-sm text-on-surface-variant mt-1">Explora nuestro catálogo para comenzar tu entrenamiento.</p>
            </div>
          )}
        </div>

        {/* Right Column: Career Achievements & Off-White Sidebar */}
        <div className="space-y-6">
          <h3 className="font-sans text-xl font-bold text-tertiary">Mis Habilidades</h3>

          <div className="bg-white rounded-2xl p-6 border border-border-light shadow-sm space-y-6">
            
            {/* Certifications Count */}
            <div className="space-y-2">
              <span className="font-sans text-xs font-bold uppercase tracking-wider text-on-surface-variant">Insignias Obtenidas</span>
              <div className="flex items-center space-x-2">
                <div className="flex h-10 w-10 items-center justify-center rounded bg-yellow-50 text-yellow-600 border border-yellow-100">
                  <Award className="h-5.5 w-5.5" />
                </div>
                <div>
                  <h4 className="font-sans text-sm font-bold text-tertiary">
                    {Object.keys(student.quizzesPassed).length} de {COURSES.length} Certificados
                  </h4>
                  <p className="text-[10px] text-on-surface-variant">Aprobados con nota de 66% o superior.</p>
                </div>
              </div>
            </div>

            {/* List of Skills */}
            <div className="space-y-3 pt-4 border-t border-border-light">
              <span className="font-sans text-xs font-bold uppercase tracking-wider text-on-surface-variant">Habilidades Adquiridas</span>
              
              {student.certifiedSkills.length > 0 ? (
                <div className="flex flex-wrap gap-1.5">
                  {student.certifiedSkills.map((skill) => (
                    <span 
                      key={skill}
                      className="inline-flex items-center rounded bg-green-50 text-green-700 border border-green-100 px-2 py-1 text-xs font-bold"
                    >
                      ✓ {skill}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-on-surface-variant italic leading-relaxed">
                  Completa lecciones y aprueba exámenes para desbloquear y registrar habilidades en tu perfil institucional.
                </p>
              )}
            </div>

            {/* Platform rules advisory */}
            <div className="rounded-xl bg-primary/5 border border-primary/15 p-4 space-y-2">
              <h5 className="font-sans text-xs font-bold text-primary-dark">¿Cómo certificarse?</h5>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Cada programa tiene un examen técnico de 3 preguntas de opción múltiple. Una vez aprobado, el sistema genera automáticamente tu certificado criptográfico firmado por el comité educativo de Telefónica.
              </p>
            </div>

          </div>
        </div>

      </div>

      {/* Certificate Viewer Modal */}
      {selectedCertificateCourse && (
        <div id="certificate-modal" className="fixed inset-0 z-50 flex items-center justify-center bg-tertiary/70 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-3xl rounded-2xl bg-[#fdfcfa] border-[8px] border-tertiary p-8 shadow-2xl space-y-8 overflow-hidden">
            
            {/* Visual borders */}
            <div className="absolute inset-2 border border-amber-800/10 rounded-lg pointer-events-none" />
            <div className="absolute -top-12 -right-12 h-44 w-44 rounded-full bg-primary-dark/5 blur-2xl" />
            <div className="absolute -bottom-12 -left-12 h-44 w-44 rounded-full bg-secondary/5 blur-2xl" />

            <div className="text-center space-y-6">
              
              {/* Logo seal */}
              <div className="flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-tertiary text-primary shadow-lg border-2 border-amber-600/30">
                  <Award className="h-8 w-8 text-amber-500" />
                </div>
              </div>

              {/* Title group */}
              <div className="space-y-1">
                <p className="font-mono text-xs font-bold tracking-widest text-amber-600 uppercase">ACADEMIA DE CAPACITACIÓN CORPORATIVA</p>
                <h3 className="font-sans text-3xl font-extrabold text-tertiary">TELEFÓNICA DIGITAL EDGE</h3>
                <div className="h-0.5 w-24 bg-amber-500/30 mx-auto mt-2" />
              </div>

              <div className="space-y-4">
                <p className="font-serif italic text-sm text-on-surface-variant">Este certificado oficial acredita que el colaborador</p>
                <h4 className="font-sans text-2xl font-extrabold text-slate-800 uppercase tracking-wide">COLABORADOR MOVISTAR</h4>
                <p className="font-serif italic text-sm text-on-surface-variant">ha culminado con distinción académica sobresaliente la especialización en:</p>
                <h5 className="font-sans text-xl font-bold text-primary-dark">{selectedCertificateCourse.title}</h5>
              </div>

              <p className="font-sans text-xs text-on-surface-variant max-w-lg mx-auto leading-relaxed">
                Habiendo completado el temario formativo estructurado de {selectedCertificateCourse.duration} y aprobado la evaluación oficial con un puntaje de {student.quizzesPassed[selectedCertificateCourse.id] || 100}%.
              </p>

              {/* Certificate Signatures */}
              <div className="grid grid-cols-2 gap-8 pt-6 border-t border-border-light max-w-xl mx-auto">
                <div className="text-center">
                  <div className="h-10 border-b border-border-light flex items-end justify-center">
                    <span className="font-serif italic text-xs text-sky-700">Chen Wei</span>
                  </div>
                  <p className="font-sans text-[10px] font-bold text-tertiary uppercase mt-1">Chen Wei</p>
                  <p className="text-[9px] text-on-surface-variant">Director de Estrategia AI</p>
                </div>
                
                <div className="text-center">
                  <div className="h-10 border-b border-border-light flex items-end justify-center">
                    <span className="font-serif italic text-xs text-sky-700">Marcus Vance</span>
                  </div>
                  <p className="font-sans text-[10px] font-bold text-tertiary uppercase mt-1">Marcus Vance</p>
                  <p className="text-[9px] text-on-surface-variant">VP Transformación Digital</p>
                </div>
              </div>

              {/* Footer */}
              <div className="flex justify-between items-center text-[10px] text-on-surface-variant pt-2">
                <span>Fecha: {currentDateFormatted}</span>
                <span className="font-mono text-slate-400">ID: CERT-EDGE-{selectedCertificateCourse.id.toUpperCase()}</span>
              </div>

            </div>

            {/* Close action */}
            <button
              onClick={() => setSelectedCertificateCourse(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              ✕
            </button>

          </div>
        </div>
      )}

    </div>
  );
}
