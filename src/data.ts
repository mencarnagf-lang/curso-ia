import { Course, Instructor, QuizQuestion } from "./types";

export const INSTRUCTORS: Instructor[] = [
  {
    id: "inst-1",
    name: "Chen Wei",
    role: "Director de Estrategia AI & Principal Instructor",
    bio: "Ex-Director de AI en Telefónica Asia. Pionero en la implementación de modelos fundacionales de lenguaje y automatización de flujos de valor en telecomunicaciones globales.",
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "inst-2",
    name: "Elena Gómez",
    role: "Deep Learning Research Lead",
    bio: "Doctora en Inteligencia Artificial por la UPM. Especialista en arquitecturas de redes neuronales, procesamiento de lenguaje natural y entrenamiento de LLMs para el sector hispanohablante.",
    imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "inst-3",
    name: "Marcus Vance",
    role: "VP de Transformación Digital & Gobernanza",
    bio: "Líder de iniciativas masivas de capacitación y upskilling dentro del ecosistema Telefónica. Cuenta con más de 20 años guiando comités de ética y despliegue tecnológico a nivel global.",
    imageUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=800"
  }
];

export const COURSES: Course[] = [
  {
    id: "ia-productividad",
    title: "IA Generativa para la Productividad",
    description: "Optimiza flujos de trabajo diarios mediante el uso estratégico de modelos de lenguaje (LLMs), automatización inteligente y técnicas avanzadas de prompt engineering.",
    iconName: "Zap",
    duration: "12 horas",
    difficulty: "Principiante",
    skills: ["Prompt Engineering", "Optimización de Tareas", "Modelos de Lenguaje", "Automatización"],
    syllabusDownloadUrl: "#",
    lessons: [
      {
        id: "ia-prod-1",
        title: "1. Introducción a los Modelos Fundacionales en la Empresa",
        duration: "3h",
        type: "lectura",
        content: `### Bienvenido al Módulo 1: Introducción a los LLMs
        
En esta lección analizaremos el impacto de la Inteligencia Artificial Generativa en el ecosistema empresarial. Los modelos de lenguaje modernos (como Gemini 3.5) no son simples buscadores; son motores de razonamiento capaces de entender, estructurar e interpolar información textual de alta complejidad.

#### Conceptos Clave
1. **Redes Transformer**: La arquitectura de red neuronal introducida en 2017 que permitió la atención selectiva a distintas partes de un texto, logrando un salto cuántico en procesamiento de lenguaje natural.
2. **Context Window**: El número de tokens (palabras o fragmentos) que el modelo puede "recordar" a la vez. Modelos avanzados admiten millones de tokens, permitiendo cargar libros, repositorios de código o grabaciones enteras.
3. **Emergent Capabilities**: Habilidades que aparecen en los modelos a medida que se aumenta la escala de cómputo y entrenamiento, tales como la traducción sofisticada y el razonamiento lógico elemental.`
      },
      {
        id: "ia-prod-2",
        title: "2. Prompt Engineering Avanzado y Patrones de Diseño",
        duration: "3h",
        type: "practica",
        content: `### Técnicas Avanzadas de Prompt Engineering

Para obtener un rendimiento corporativo de los LLMs, el prompting informal no es suficiente. Debemos estructurar las instrucciones de manera precisa.

#### Patrones Esenciales:
*   **Role-Play Pattern**: Darle al modelo un rol especializado e instrucciones sobre cómo actuar.
    *   *Ejemplo*: "Actúa como un analista de ciberseguridad senior de Telefónica..."
*   **Few-Shot Prompting**: Dar ejemplos de entrada/salida antes de pedir la respuesta final. Esto reduce drásticamente la alucinación.
*   **Chain of Thought (CoT)**: Pedirle al modelo que explique su razonamiento paso a paso antes de entregar el resultado final. Esto aumenta exponencialmente la precisión matemática y lógica.

#### Ejercicio Práctico:
Diseña una plantilla de prompt que reciba un reporte técnico de red y lo resuma en tres formatos: técnico, de negocio, y una alerta crítica de una sola línea.`
      },
      {
        id: "ia-prod-3",
        title: "3. Automatización de Flujos de Redacción y Análisis",
        duration: "4h",
        type: "practica",
        content: `### Integración de LLMs en Flujos Diarios de Trabajo

Aprenderemos a conectar las capacidades de la IA generativa con herramientas comunes mediante API y automatización de procesos.

#### Flujos Comunes Automatizados:
1.  **Clasificación de Ticket de Soporte**: El modelo analiza el sentimiento del cliente e identifica el tipo de avería para derivar el ticket al departamento técnico adecuado de inmediato.
2.  **Redacción de Propuestas Comerciales**: Generación de cartas de presentación para clientes corporativos de Telefónica basándose en un catálogo de servicios y la transcripción de la llamada inicial.
3.  **Auditoría de Documentación**: Revisar contratos de proveedores para identificar cláusulas de no conformidad automáticas usando técnicas RAG.`
      },
      {
        id: "ia-prod-4",
        title: "4. Examen y Certificación de Habilidades",
        duration: "2h",
        type: "evaluacion",
        content: `### Evaluación Final de IA Generativa para la Productividad

Esta evaluación pondrá a prueba tu capacidad para estructurar instrucciones de alto impacto y diseñar flujos automatizados de valor en tu entorno corporativo.

*   **Preguntas**: 3 de opción múltiple estructuradas por nuestro comité.
*   **Aprobación**: 66% de aciertos mínimos.
*   **Recompensa**: Certificado digital firmado de Telefónica Digital Edge, listo para compartir en LinkedIn.`
      }
    ]
  },
  {
    id: "estrategia-datos",
    title: "Estrategia de Datos y Machine Learning",
    description: "Aprende a transformar grandes volúmenes de información en decisiones estratégicas. Cubre modelos predictivos de negocio, pipelines y métricas de rendimiento corporativo.",
    iconName: "Database",
    duration: "18 horas",
    difficulty: "Intermedio",
    skills: ["Modelos Predictivos", "Calidad de Datos", "Análisis Estadístico", "Pipeline de ML"],
    syllabusDownloadUrl: "#",
    lessons: [
      {
        id: "data-ml-1",
        title: "1. Del Silo al Algoritmo: Arquitectura Moderna de Datos",
        duration: "5h",
        type: "lectura",
        content: `### Arquitectura de Datos Corporativos

Un modelo predictivo es tan bueno como los datos que consume. Analizaremos cómo se diseña una infraestructura moderna capaz de alimentar pipelines de Machine Learning.

#### Componentes Clave:
*   **Data Lake vs. Data Warehouse**: El Data Lake almacena datos crudos y semiestructurados, ideal para entrenamiento profundo. El Data Warehouse contiene datos estructurados e indexados, perfectos para BI clásico.
*   **ETL (Extract, Transform, Load)**: El proceso de limpieza, normalización e ingesta de datos para evitar que valores nulos o inconsistentes saboteen los algoritmos de predicción Churn (abandono de clientes).
*   **Feature Store**: Un repositorio centralizado para almacenar características ya calculadas, evitando que múltiples equipos de científicos de datos calculen la misma variable por separado.`
      },
      {
        id: "data-ml-2",
        title: "2. Fundamentos de Modelos Predictivos en Telecomunicaciones",
        duration: "5h",
        type: "practica",
        content: `### Modelado Predictivo y Detección de Patrones

En el sector de telecomunicaciones, el Machine Learning permite anticipar fallos físicos en centrales e identificar clientes con riesgo de Churn antes de que ocurra.

#### Algoritmos que Estudiarás:
1.  **Regresión Logística**: Excelente para clasificación binaria simple (¿Cancelará su contrato? Sí o No).
2.  **Bosques Aleatorios (Random Forests)**: Conjunto de árboles de decisión que mejora la estabilidad y generalización en datos estructurados de facturación.
3.  **Modelos de Series Temporales (ARIMA/Prophet)**: Utilizados para predecir picos de carga de tráfico en antenas 5G según festivos, clima y hora del día.`
      },
      {
        id: "data-ml-3",
        title: "3. Métricas de Negocio vs. Métricas Técnicas",
        duration: "5h",
        type: "lectura",
        content: `### Traduciendo la Precisión de ML a Valor Económico

Uno de los mayores errores en proyectos de datos es no conectar los algoritmos con el retorno financiero de la empresa.

#### Métricas de Evaluación Clave:
*   **Precision vs. Recall**:
    *   *Precision*: De todos los clientes identificados con riesgo de abandono, ¿cuántos realmente lo iban a hacer? (Evita gastar presupuesto en ofertas innecesarias).
    *   *Recall*: Del total de clientes que realmente iban a abandonar, ¿a cuántos logramos detectar antes de que se fueran? (Mide el impacto de retención).
*   **F1-Score**: El promedio armónico entre precisión y recall. Muy útil en datasets desbalanceados (donde solo el 1% de los clientes cancela cada mes).
*   **ROI de la Predicción**: Cómo evaluar económicamente si el costo de desplegar la infraestructura de cómputo es menor que el ahorro en la retención de clientes.`
      },
      {
        id: "data-ml-4",
        title: "4. Examen Final del Curso de Datos y ML",
        duration: "3h",
        type: "evaluacion",
        content: `### Evaluación Estratégica de Machine Learning

Prueba tus capacidades de selección de modelos, evaluación de métricas de precisión y planteamiento de arquitecturas de datos para el ecosistema corporativo.

*   **Metodología**: Selección de alternativas con justificación analítica.
*   **Beneficio**: Validación de capacidades y obtención de la Insignia Digital de Científico de Datos Estratégico.`
      }
    ]
  },
  {
    id: "etica-gobernanza",
    title: "Ética y Gobernanza de la IA",
    description: "Domina los marcos regulatorios europeos e internacionales, auditoría de sesgos algorítmicos y gobernanza de datos para un despliegue ético y seguro en corporaciones.",
    iconName: "Shield",
    duration: "8 horas",
    difficulty: "Ejecutivo",
    skills: ["Marcos Regulatorios", "Mitigación de Sesgos", "Gobernanza de Datos", "Auditoría de Modelos"],
    syllabusDownloadUrl: "#",
    lessons: [
      {
        id: "et-gov-1",
        title: "1. El Reglamento Europeo de la IA (AI Act)",
        duration: "2h",
        type: "lectura",
        content: `### Introducción a la Regulación de la IA en la Unión Europea

La Unión Europea lidera el mundo en regulación tecnológica con el **EU AI Act**, el primer marco jurídico exhaustivo del planeta sobre Inteligencia Artificial.

#### El Enfoque Basado en Riesgo:
1.  **Riesgo Inadmisible**: Sistemas que manipulan el comportamiento humano, sistemas de puntuación social administrados por gobiernos o biometría en tiempo real en espacios públicos (generalmente Prohibidos).
2.  **Riesgo Alto**: Inteligencia Artificial utilizada en infraestructuras críticas, educación, empleo (cribado de currículums), salud u orden público. Estos requieren auditorías estrictas, trazabilidad total de datos y supervisión humana.
3.  **Riesgo Limitado/Mínimo**: Bots conversacionales (deben indicar explícitamente que son una IA) o filtros de spam en el correo.`
      },
      {
        id: "et-gov-2",
        title: "2. Sesgos en Algoritmos y Equidad Corporativa",
        duration: "2h",
        type: "practica",
        content: `### Detección y Mitigación de Sesgos en Datos

Los modelos de Inteligencia Artificial aprenden de datos históricos. Si los datos del pasado reflejan sesgos o discriminación de género, raza o nivel socioeconómico, el algoritmo automatizará y amplificará estas desigualdades.

#### Tipos de Sesgo:
*   **Sesgo de Representación**: Ciertos grupos demográficos están subrepresentados en el dataset de entrenamiento.
*   **Sesgo de Selección**: Los datos se capturan de forma que favorece sistemáticamente a un segmento sobre otro.

#### Técnicas de Mitigación:
1.  **Pre-procesamiento**: Rebalancear y limpiar los datos de entrenamiento antes de ingresarlos al algoritmo.
2.  **In-procesamiento**: Añadir penalizaciones matemáticas de equidad ("fairness constraints") durante la fase de optimización del modelo.
3.  **Post-procesamiento**: Calibrar las predicciones finales para asegurar una tasa de aprobación igualitaria entre grupos protegidos.`
      },
      {
        id: "et-gov-3",
        title: "3. Políticas de Privacidad y Propiedad Intelectual",
        duration: "2h",
        type: "lectura",
        content: `### Cumplimiento Legal y Derechos de Autor en GenAI

El uso de contenido de internet para entrenar modelos y la generación de nuevos materiales abren debates complejos sobre propiedad intelectual.

#### Aspectos Clave para el Directivo:
*   **Protección de Datos (RGPD)**: Los usuarios corporativos de Telefónica jamás deben ingresar datos personales sensibles o información privada de clientes en LLMs públicos. Toda interacción debe estar protegida por acuerdos empresariales de confidencialidad de datos.
*   **Derecho de Cita y Licencias**: El auge de demandas de autores de contenido exige que los LLMs modernos utilicen mecanismos de atribución precisos y respeten los archivos robots.txt.
*   **Seguridad de Propiedad Intelectual**: Qué garantías ofrecen los proveedores de nubes (como Google Cloud Vertex AI) de que tus prompts y documentos privados no se utilizarán para entrenar futuros modelos públicos.`
      },
      {
        id: "et-gov-4",
        title: "4. Examen de Certificación Directiva en Ética",
        duration: "2h",
        type: "evaluacion",
        content: `### Evaluación Ejecutiva de Ética de la IA

Valida tu comprensión de las implicaciones legales del EU AI Act, la auditoría corporativa de sesgos y los protocolos de resguardo de privacidad de datos.

*   **Objetivo**: Asegurar que los líderes corporativos guíen proyectos tecnológicos alineados con los valores éticos de la compañía.`
      }
    ]
  },
  {
    id: "desarrollo-genai",
    title: "Desarrollo de Aplicaciones con GenAI",
    description: "Construye aplicaciones robustas con patrones avanzados RAG, Function Calling, bases de datos vectoriales y orquestación con la API de Gemini.",
    iconName: "Code",
    duration: "24 horas",
    difficulty: "Avanzado",
    skills: ["Arquitecturas RAG", "Function Calling", "Orquestadores", "Bases de Datos Vectoriales"],
    syllabusDownloadUrl: "#",
    lessons: [
      {
        id: "dev-gen-1",
        title: "1. Integración de la API de Gemini en Servidores Node.js",
        duration: "6h",
        type: "practica",
        content: `### El SDK de Google GenAI en el Servidor

Para construir aplicaciones seguras, nunca debemos exponer nuestras llaves API en el navegador. En esta lección aprenderemos a implementar servicios backend con el SDK moderno \`@google/genai\`.

#### Patrón de Inicialización:
\`\`\`typescript
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: { 'User-Agent': 'aistudio-build' }
  }
});
\`\`\`

#### Generación de Texto Estructurado
Configurando \`responseSchema\` y \`responseMimeType: "application/json"\`, forzamos al modelo a responder siguiendo un tipado exacto, ideal para alimentar procesos subsiguientes de software sin fallos de parseo.`
      },
      {
        id: "dev-gen-2",
        title: "2. RAG: Búsqueda Semántica con Embeddings Vectoriales",
        duration: "6h",
        type: "practica",
        content: `### Arquitecturas RAG (Retrieval-Augmented Generation)

Los LLMs tienen límites de conocimiento estático y pueden alucinar. Para resolver esto, implementamos arquitecturas **RAG**, alimentando al prompt con fragmentos relevantes de bases de datos internas en tiempo de ejecución.

#### Flujo de un Pipeline RAG:
1.  **Ingesta de Documentos**: Cortar archivos PDF o Word corporativos en fragmentos pequeños (chunks).
2.  **Embeddings Vectoriales**: Pasar cada fragmento por un modelo de embeddings (como \`gemini-embedding-2-preview\`) para convertir texto en vectores matemáticos que representan su significado semántico.
3.  **Base de Datos Vectorial**: Almacenar vectores en motores como Pinecone, Chroma o PostgreSQL pgvector.
4.  **Consulta**: Cuando el usuario hace una pregunta, buscamos en la BD los fragmentos con mayor similitud de coseno, los adjuntamos al prompt como "Contexto" y le pedimos a Gemini que responda basándose únicamente en ellos.`
      },
      {
        id: "dev-gen-3",
        title: "3. Function Calling: Conectando Modelos a Sistemas Externos",
        duration: "6h",
        type: "practica",
        content: `### Function Calling y Agentes Inteligentes

El verdadero potencial de los modelos de IA se desata cuando les permitimos interactuar con APIs externas, bases de datos o sistemas heredados mediante **Function Calling**.

#### Mecánica de Ejecución:
1.  **Declaración de Funciones**: Le pasamos al modelo una lista de funciones disponibles con sus nombres, descripciones y tipos de parámetros esperados (usando un esquema JSON).
2.  **Decisión del Modelo**: El modelo analiza la pregunta del usuario. Si necesita consultar un saldo, agendar una cita o activar una tarjeta SIM de Telefónica, devuelve un objeto \`FunctionCall\` indicando qué función llamar y con qué argumentos.
3.  **Ejecución en Backend**: Tu servidor ejecuta el código real de la API externa y devuelve el resultado al modelo.
4.  **Respuesta Final**: El modelo asimila el resultado y redacta una respuesta coherente para el usuario.`
      },
      {
        id: "dev-gen-4",
        title: "4. Examen de Desarrollo de Aplicaciones Avanzadas",
        duration: "6h",
        type: "evaluacion",
        content: `### Evaluación Avanzada de Desarrollo GenAI

Demuestra tu dominio técnico diseñando esquemas de bases de datos vectoriales, escribiendo declarativas de Function Calling y planteando flujos RAG resilientes.

*   **Puntuación Mínima**: 70/100 para recibir la certificación oficial de Desarrollador de Soluciones GenAI de Telefónica Digital Edge.`
      }
    ]
  }
];

export const QUIZZES: { [courseId: string]: QuizQuestion[] } = {
  "ia-productividad": [
    {
      id: "q-prod-1",
      question: "¿Cuál es el principal beneficio de aplicar la técnica 'Chain of Thought' (CoT) en un prompt corporativo?",
      options: [
        "Permitir que el modelo responda un 50% más rápido, reduciendo costos de tokens.",
        "Obligar al modelo a razonar paso a paso, aumentando la precisión y reduciendo alucinaciones en problemas lógicos complejos.",
        "Garantizar que el modelo traduzca simultáneamente a más de 10 idiomas.",
        "Cambiar el formato de salida automáticamente a código fuente de Python."
      ],
      correctAnswer: 1,
      explanation: "Chain of Thought impulsa al modelo a desglosar su razonamiento secuencialmente, lo cual está demostrado matemáticamente que eleva la exactitud en tareas lógicas o de resolución de problemas."
    },
    {
      id: "q-prod-2",
      question: "Si queremos que un modelo de lenguaje redacte emails de reclutamiento imitando de manera idéntica la voz institucional, ¿qué técnica de prompting es la más idónea?",
      options: [
        "Prompting de rol (Role-Play) combinado con Few-Shot Prompting (incluyendo ejemplos reales de correos redactados con ese tono).",
        "Aumentar el parámetro de temperatura al valor máximo disponible (por ejemplo, 2.0).",
        "Ingresar una consulta corta y vaga para que el modelo tenga total libertad creativa.",
        "Utilizar un modelo puramente de Embeddings para predecir la próxima palabra del email."
      ],
      correctAnswer: 0,
      explanation: "Darle un rol específico (Role-Play) junto a ejemplos prácticos de emails anteriores (Few-Shot) es la combinación perfecta para guiar al modelo hacia el tono y estilo exactos de la institución."
    },
    {
      id: "q-prod-3",
      question: "En el contexto de APIs corporativas de IA, ¿cuál es una práctica fundamental de seguridad con respecto a las API Keys?",
      options: [
        "Incorporarlas en el código frontend de React para agilizar los tiempos de carga del navegador.",
        "Almacenarlas y utilizarlas estrictamente en el backend (servidor), exponiendo solo endpoints代理 (proxy) seguros para el cliente.",
        "Compartirlas públicamente en archivos `.env.example` en repositorios públicos de GitHub.",
        "Deshabilitar las llaves de seguridad por completo y usar llamadas sin autenticación."
      ],
      correctAnswer: 1,
      explanation: "Mantener las llaves en el servidor es la regla de oro de la seguridad corporativa, ya que evita que atacantes o competidores las intercepten e incrementen costos de manera fraudulenta."
    }
  ],
  "estrategia-datos": [
    {
      id: "q-data-1",
      question: "En un proyecto para retener clientes (Churndetector), ¿qué significa una métrica de 'Recall' cercana al 95%?",
      options: [
        "Que casi todos los clientes detectados como propensos a irse realmente iban a cancelar.",
        "Que el modelo es extremadamente económico de entrenar y requiere pocos recursos.",
        "Que el modelo ha logrado detectar correctamente al 95% de todos los clientes que efectivamente cancelaron su suscripción.",
        "Que el modelo está alucinando en un 95% de los casos."
      ],
      correctAnswer: 2,
      explanation: "Recall (Sensibilidad) mide la capacidad del modelo para encontrar todos los casos relevantes reales. Un 95% de Recall significa que identificamos de manera proactiva a la gran mayoría de clientes con intenciones de abandonar."
    },
    {
      id: "q-data-2",
      question: "¿Cuál es la función principal de una base de datos Feature Store en la arquitectura moderna de Machine Learning?",
      options: [
        "Almacenar imágenes publicitarias para las campañas de marketing automatizadas.",
        "Guardar código SQL en texto plano para los científicos de datos junior.",
        "Servir como repositorio centralizado para almacenar variables ya calculadas, facilitando la reutilización y consistencia de características entre modelos de entrenamiento e inferencia en tiempo real.",
        "Sustituir por completo a los data lakes clásicos."
      ],
      correctAnswer: 2,
      explanation: "Las Feature Stores resuelven el problema de la redundancia y desajuste (skew) entre entrenamiento y servicio en producción, centralizando variables calculadas para que todos los modelos usen las mismas métricas estandarizadas."
    },
    {
      id: "q-data-3",
      question: "¿Qué tipo de datos almacena comúnmente un Data Lake de Telefónica?",
      options: [
        "Únicamente tablas relacionales con transacciones validadas de facturación del mes en curso.",
        "Datos crudos de todo tipo (estructurados, semiestructurados y no estructurados, como logs de llamadas, grabaciones y metadatos de red) en su formato original.",
        "Copias de seguridad impresas físicamente para auditorías externas de seguridad.",
        "Código fuente exclusivo de servidores Apache."
      ],
      correctAnswer: 1,
      explanation: "Los Data Lakes están diseñados para albergar grandes cantidades de datos masivos y crudos de múltiples formatos para que los científicos de datos los procesen según las necesidades del algoritmo."
    }
  ],
  "etica-gobernanza": [
    {
      id: "q-et-1",
      question: "Bajo el Reglamento de IA de la Unión Europea (EU AI Act), ¿qué nivel de riesgo se le asignaría a una IA para cribar y puntuar automáticamente currículums de candidatos de trabajo?",
      options: [
        "Riesgo Inadmisible (Prohibición absoluta).",
        "Riesgo Alto (Requiere auditoría estricta, trazabilidad total de datos y supervisión humana).",
        "Riesgo Mínimo o Nulo.",
        "No está regulado en absoluto por la ley."
      ],
      correctAnswer: 1,
      explanation: "El EU AI Act clasifica explícitamente los sistemas de IA utilizados en la gestión de personal (contratación y evaluación) como de Riesgo Alto debido a su impacto directo en el sustento de vida y derechos de las personas."
    },
    {
      id: "q-et-2",
      question: "¿Qué técnica de mitigación de sesgo actúa modificando los pesos matemáticos del modelo de Machine Learning durante su entrenamiento?",
      options: [
        "Pre-procesamiento de datos.",
        "In-procesamiento (Adición de restricciones de equidad en la optimización).",
        "Post-procesamiento de predicciones.",
        "Borrado manual de registros aleatorios después del despliegue en producción."
      ],
      correctAnswer: 1,
      explanation: "Las técnicas de in-procesamiento introducen restricciones directamente en la función de pérdida u optimizador del modelo durante el entrenamiento para evitar que se desarrollen correlaciones injustas basadas en variables protegidas."
    }
  ],
  "desarrollo-genai": [
    {
      id: "q-dev-1",
      question: "¿Cómo funciona una arquitectura de tipo RAG (Retrieval-Augmented Generation)?",
      options: [
        "Entrenando un modelo de lenguaje de 100 mil millones de parámetros desde cero usando servidores locales.",
        "Recuperando fragmentos relevantes de información semántica de una fuente de datos externa en tiempo real, inyectándolos en el prompt del modelo y solicitándole que responda basándose en ellos.",
        "Reduciendo la temperatura del modelo a exactamente -1.0 para forzar respuestas numéricas.",
        "Generando imágenes sintéticas de apoyo para ilustrar las respuestas escritas."
      ],
      correctAnswer: 1,
      explanation: "RAG amplía la capacidad del modelo inyectándole contexto dinámico, verídico y actualizado recuperado en tiempo de ejecución de bases de datos vectoriales u otros almacenes, erradicando alucinaciones estáticas."
    },
    {
      id: "q-dev-2",
      question: "En una llamada a la API de Gemini, ¿qué propiedad de la configuración del modelo garantiza que la salida sea estructurada en JSON y pueda ser parseada directamente por un programa?",
      options: [
        "Utilizar un prompt sumamente amigable e informal.",
        "Configurar `responseMimeType: 'application/json'` e idealmente definir un esquema fuertemente tipado en `responseSchema`.",
        "Aumentar la cantidad de tokens a un valor infinito.",
        "Activar el modo de streaming y concatenar los caracteres manualmente de 1 en 1."
      ],
      correctAnswer: 1,
      explanation: "Definir un responseSchema estructurado con responseMimeType JSON obliga al motor de Gemini a moldear su salida semántica exactamente bajo el contrato definido en el tipado de la llamada, eliminando errores de conversión."
    }
  ]
};
