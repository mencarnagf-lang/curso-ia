import React, { useState } from "react";
import { QuizQuestion, Course } from "../types";
import { QUIZZES } from "../data";
import { Trophy, CheckCircle, XCircle, ChevronRight, RefreshCw, Award, ArrowLeft, BookOpen, Sparkles } from "lucide-react";

interface QuizViewProps {
  course: Course;
  onPassQuiz: (courseId: string, score: number) => void;
  onBackToDashboard: () => void;
}

export default function QuizView({ course, onPassQuiz, onBackToDashboard }: QuizViewProps) {
  const questions: QuizQuestion[] = QUIZZES[course.id] || [];

  const [currentStep, setCurrentStep] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  // Fallback in case of empty question set
  if (questions.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-2xl border border-border-light max-w-xl mx-auto my-10">
        <Award className="h-12 w-12 text-primary mx-auto opacity-50 mb-3 animate-bounce" />
        <h3 className="text-lg font-bold text-tertiary">Evaluación en Desarrollo</h3>
        <p className="text-sm text-on-surface-variant mt-1 px-4">
          Nuestros ingenieros están ultimando las preguntas para la certificación oficial de **{course.title}**. ¡Vuelve pronto!
        </p>
        <button
          onClick={onBackToDashboard}
          className="mt-5 px-5 py-2.5 rounded-lg bg-primary hover:bg-primary-dark text-white text-xs font-bold transition-all cursor-pointer"
        >
          Volver a Mi Progreso
        </button>
      </div>
    );
  }

  const currentQuestion = questions[currentStep];

  // Answer handler
  const handleOptionSelect = (optionIdx: number) => {
    if (isAnswerSubmitted) return;
    setSelectedOption(optionIdx);
  };

  const handleSubmitAnswer = () => {
    if (selectedOption === null || isAnswerSubmitted) return;
    
    const isCorrect = selectedOption === currentQuestion.correctAnswer;
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }
    
    setIsAnswerSubmitted(true);
  };

  const handleNextStep = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswerSubmitted(false);
    } else {
      setQuizFinished(true);
    }
  };

  const handleRetryQuiz = () => {
    setCurrentStep(0);
    setSelectedOption(null);
    setIsAnswerSubmitted(false);
    setScore(0);
    setQuizFinished(false);
  };

  const finalPercentage = Math.round((score / questions.length) * 100);
  const isPassed = finalPercentage >= 66; // Score 66% (2 of 3)

  const handleFinishQuiz = () => {
    if (isPassed) {
      onPassQuiz(course.id, finalPercentage);
    } else {
      onBackToDashboard();
    }
  };

  return (
    <div id="quiz-view" className="py-10 max-w-3xl mx-auto space-y-6">
      
      {/* Quiz Top bar back control */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBackToDashboard}
          className="flex items-center space-x-1.5 text-xs font-semibold text-on-surface-variant hover:text-tertiary transition-all cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Abandonar Evaluación</span>
        </button>

        <span className="font-mono text-xs text-primary font-bold uppercase">Digital Edge Certification</span>
      </div>

      {/* Main Container */}
      {!quizFinished ? (
        <div className="bg-white rounded-2xl border border-border-light shadow-md p-6 sm:p-8 space-y-8">
          
          {/* Header step tracker */}
          <div className="space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="font-sans font-semibold text-on-surface-variant">
                Curso: <strong className="text-tertiary">{course.title}</strong>
              </span>
              <span className="font-mono font-bold text-primary">
                Pregunta {currentStep + 1} de {questions.length}
              </span>
            </div>

            {/* Micro steps progress bar */}
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden flex gap-1">
              {questions.map((_, idx) => (
                <div 
                  key={idx}
                  className={`h-full flex-1 rounded-full transition-all duration-300 ${
                    idx <= currentStep ? "bg-primary" : "bg-slate-200"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Question Text */}
          <div className="space-y-4">
            <h3 className="font-sans text-lg sm:text-xl font-bold text-tertiary leading-snug">
              {currentQuestion.question}
            </h3>
            
            {/* Options list */}
            <div className="grid grid-cols-1 gap-3.5 pt-2">
              {currentQuestion.options.map((option, idx) => {
                
                // Color states for interactive feedbacks
                let borderClass = "border-border-light hover:border-slate-300 hover:bg-bg-base/40";
                let bgClass = "bg-white";
                let textClass = "text-tertiary";
                let iconBlock = null;

                if (selectedOption === idx && !isAnswerSubmitted) {
                  // Selected option state prior submission
                  borderClass = "border-primary-dark ring-2 ring-primary/20";
                  bgClass = "bg-primary/5";
                  textClass = "text-primary-dark font-semibold";
                } else if (isAnswerSubmitted) {
                  if (idx === currentQuestion.correctAnswer) {
                    // Correct answer
                    borderClass = "border-secondary ring-2 ring-secondary/15";
                    bgClass = "bg-secondary/5";
                    textClass = "text-secondary-dark font-bold";
                    iconBlock = <CheckCircle className="h-5 w-5 text-secondary shrink-0" />;
                  } else if (selectedOption === idx) {
                    // Selected incorrect answer
                    borderClass = "border-red-500 ring-2 ring-red-100";
                    bgClass = "bg-red-50";
                    textClass = "text-red-700 font-bold";
                    iconBlock = <XCircle className="h-5 w-5 text-red-500 shrink-0" />;
                  } else {
                    // Other unselected options
                    borderClass = "border-border-light opacity-50";
                  }
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleOptionSelect(idx)}
                    disabled={isAnswerSubmitted}
                    className={`w-full text-left p-4 rounded-xl border flex items-center justify-between gap-4 text-xs transition-all ${
                      !isAnswerSubmitted ? "cursor-pointer" : "cursor-default"
                    } ${borderClass} ${bgClass} ${textClass}`}
                  >
                    <span>{option}</span>
                    {iconBlock}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Answer details/explanation panel on submit */}
          {isAnswerSubmitted && (
            <div className={`p-4 rounded-xl border leading-relaxed space-y-1.5 ${
              selectedOption === currentQuestion.correctAnswer 
                ? "bg-secondary/5 border-secondary/10" 
                : "bg-red-50/50 border-red-100"
            }`}>
              <p className="text-xs font-bold uppercase tracking-wider text-tertiary">Explicación Académica:</p>
              <p className="text-xs text-on-surface-variant">{currentQuestion.explanation}</p>
            </div>
          )}

          {/* Control Actions footer */}
          <div className="flex justify-end pt-2 border-t border-border-light/50">
            {!isAnswerSubmitted ? (
              <button
                onClick={handleSubmitAnswer}
                disabled={selectedOption === null}
                className="flex items-center justify-center space-x-1 px-5 py-3 rounded-lg bg-tertiary text-white font-bold text-xs shadow-md transition-all disabled:opacity-40 disabled:hover:bg-tertiary cursor-pointer"
              >
                <span>Validar Respuesta</span>
              </button>
            ) : (
              <button
                onClick={handleNextStep}
                className="flex items-center justify-center space-x-1.5 px-5 py-3 rounded-lg bg-primary hover:bg-primary-dark text-white font-bold text-xs shadow-md shadow-primary/15 transition-all cursor-pointer"
              >
                <span>{currentStep === questions.length - 1 ? "Ver Resultados" : "Siguiente Pregunta"}</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            )}
          </div>

        </div>
      ) : (
        /* Final Screen */
        <div className="bg-white rounded-2xl border border-border-light shadow-md p-8 text-center space-y-8 max-w-2xl mx-auto">
          
          <div className="space-y-4">
            
            {/* Success or fail visual badges */}
            <div className="flex justify-center">
              {isPassed ? (
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-secondary/10 text-secondary shadow-lg shadow-secondary/10 border-2 border-secondary/30 animate-pulse">
                  <Trophy className="h-10 w-10" />
                </div>
              ) : (
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-red-50 text-red-500 shadow-lg border-2 border-red-100">
                  <XCircle className="h-10 w-10" />
                </div>
              )}
            </div>

            {/* Feedback copy */}
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-on-surface-variant font-mono uppercase tracking-widest">EVALUACIÓN COMPLETADA</span>
              <h3 className="font-sans text-2xl font-extrabold text-tertiary">
                {isPassed ? "¡Felicitaciones! Has Aprobado" : "No has alcanzado el puntaje mínimo"}
              </h3>
              <p className="text-sm text-on-surface-variant max-w-md mx-auto leading-relaxed">
                {isPassed 
                  ? `Has completado el examen de especialización para el programa de ${course.title} de forma sobresaliente.` 
                  : "El puntaje mínimo para certificar tus habilidades es de 66% (2 respuestas correctas). ¡No te preocupes, el aprendizaje es un camino continuo!"}
              </p>
            </div>

          </div>

          {/* Score metrics bento */}
          <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
            <div className="p-4 rounded-xl bg-bg-base border border-border-light/60">
              <p className="font-mono text-3xl font-extrabold text-tertiary">{score} / {questions.length}</p>
              <p className="text-[10px] text-on-surface-variant font-bold uppercase mt-1">Aciertos</p>
            </div>
            <div className="p-4 rounded-xl bg-bg-base border border-border-light/60">
              <p className={`font-mono text-3xl font-extrabold ${isPassed ? "text-secondary" : "text-red-600"}`}>
                {finalPercentage}%
              </p>
              <p className="text-[10px] text-on-surface-variant font-bold uppercase mt-1">Nota Final</p>
            </div>
          </div>

          {/* Suggestions block on Fail */}
          {!isPassed && (
            <div className="rounded-xl bg-orange-50 border border-orange-100 p-4 max-w-md mx-auto text-left space-y-1">
              <p className="text-xs font-bold text-orange-800">💡 Recomendación del Tutor:</p>
              <p className="text-xs text-orange-700 leading-relaxed">
                Te aconsejamos repasar las lecturas y laboratorios del curso, o interactuar directamente con nuestro **Tutor Inteligente** en el chat lateral para esclarecer las dudas pendientes antes de realizar un nuevo intento.
              </p>
            </div>
          )}

          {/* Action Call buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto pt-4 border-t border-border-light/50">
            {!isPassed ? (
              <>
                <button
                  onClick={onBackToDashboard}
                  className="flex-1 flex items-center justify-center space-x-1 py-3 rounded-lg border border-border-light hover:bg-bg-base text-xs font-semibold text-tertiary transition-all cursor-pointer"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>Volver a Temas</span>
                </button>
                <button
                  onClick={handleRetryQuiz}
                  className="flex-1 flex items-center justify-center space-x-1.5 py-3 rounded-lg bg-primary hover:bg-primary-dark text-white font-bold text-xs shadow-md shadow-primary/15 transition-all cursor-pointer"
                >
                  <RefreshCw className="h-4 w-4" />
                  <span>Reintentar Examen</span>
                </button>
              </>
            ) : (
              <button
                onClick={handleFinishQuiz}
                className="w-full flex items-center justify-center space-x-1.5 py-3 rounded-lg bg-secondary hover:bg-secondary-dark text-white font-bold text-xs shadow-md shadow-secondary/20 transition-all cursor-pointer"
              >
                <Sparkles className="h-4.5 w-4.5" />
                <span>Registrar Insignia y Finalizar</span>
              </button>
            )}
          </div>

        </div>
      )}

    </div>
  );
}
