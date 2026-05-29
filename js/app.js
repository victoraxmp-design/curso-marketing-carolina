// ============================================
// CURSO MARKETING CAROLINA - APP ENGINE
// Sistema E-Learning Premium de Marketing Digital con IA
// ============================================

// ============================================
// CONFIGURACIÓN Y CONSTANTES
// ============================================
const CONFIG = {
  courseName: 'Curso Marketing Carolina',
  version: '1.0.0',
  totalLessons: 23,
  totalLevels: 5,
  xpPerLesson: 50,
  xpPerExercise: 100,
  xpPerQuiz: 50,
  xpPerQuizPerfect: 25,
  xpPerMilestone: 250,
  xpStreak7: 100,
  xpStreak30: 500,
  quizPassRate: 80,
  currency: 'COP',
  adBudgetDaily: 20000,
  adBudgetMinDays: 14,
};

const BADGES = [
  { id: 'first_post', name: 'Primer Impulso', icon: '🚀', desc: 'Publicar primer contenido con IA', rarity: 'common' },
  { id: 'buyer_persona', name: 'Cliente Ideal', icon: '🎯', desc: 'Documentar buyer persona validado', rarity: 'common' },
  { id: 'visual_creator', name: 'Creador Visual', icon: '🎨', desc: 'Crear 5 piezas en Canva AI', rarity: 'common' },
  { id: 'reel_master', name: 'Reel Master', icon: '🎬', desc: 'Publicar primer video con CapCut', rarity: 'common' },
  { id: 'data_driven', name: 'Data Driven', icon: '📊', desc: 'Conectar GA4 + Looker Studio', rarity: 'rare' },
  { id: 'smart_investor', name: 'Inversor Inteligente', icon: '💰', desc: 'Lanzar primera campaña Meta Ads', rarity: 'rare' },
  { id: 'scientist', name: 'Científico', icon: '🧪', desc: 'Completar A/B test con 3 variantes', rarity: 'rare' },
  { id: 'automator', name: 'Automatizador', icon: '📧', desc: 'Activar 3 flujos de email', rarity: 'rare' },
  { id: 'indexed', name: 'Indexado', icon: '🔍', desc: 'Corregir errores en Search Console', rarity: 'rare' },
  { id: 'command_center', name: 'Command Center', icon: '🎛️', desc: 'Dashboard de 4 pilares funcionando', rarity: 'epic' },
  { id: 'neural_strategist', name: 'Estratega Neural', icon: '🧠', desc: 'Completar plan de 90 días con CRM', rarity: 'epic' },
  { id: 'pareto_master', name: 'Pareto Master', icon: '⚡', desc: 'Certificación final del curso', rarity: 'legendary' }
];

const SKILLS = [
  { id: 'prompting', name: 'Prompt Engineering', icon: '💬' },
  { id: 'design', name: 'Diseño Visual IA', icon: '🎨' },
  { id: 'video', name: 'Edición de Video', icon: '🎬' },
  { id: 'analytics', name: 'Analítica Web', icon: '📈' },
  { id: 'ads', name: 'Meta Ads', icon: '💰' },
  { id: 'email', name: 'Email Marketing', icon: '📧' },
  { id: 'seo', name: 'SEO Técnico', icon: '🔍' },
  { id: 'dashboards', name: 'Dashboards', icon: '🎛️' },
  { id: 'crm', name: 'CRM + IA', icon: '🤖' },
  { id: 'strategy', name: 'Estrategia 90D', icon: '📋' }
];

// ============================================
// DATOS DEL CURSO - NIVELES Y LECCIONES
// ============================================
const COURSE_DATA = {
  levels: [
    {
      id: 1,
      name: 'Explorador',
      subtitle: 'Fundamentos y Ecosistema',
      icon: '🔍',
      description: 'Mapea tu ecosistema IA, define tu cliente ideal y establece los 4 pilares.',
      lessons: [
        {
          id: '1.1',
          title: 'El Principio Pareto y tu Ecosistema IA',
          duration: '20 min',
          difficulty: 'Principiante',
          tools: ['ChatGPT', 'Notion', 'Google Sheets'],
          objective: 'Mapear las herramientas IA y entender su rol en el sistema sin acumular apps innecesarias.',
          content: `
            <h2>El Error del Principiante</h2>
            <p>El error más común del principiante es <strong>acumular herramientas sin saber para qué sirve cada una</strong>. Antes de tocar un solo anuncio o publicar un solo post, necesitas tener claro el ecosistema. El Principio de Pareto aplica perfectamente aquí: <strong>el 80% de tus resultados provendrá del 20% de acciones correctas</strong>.</p>

            <div class="info-box">
              <div class="info-box-title">💡 Principio de Pareto en Marketing Digital</div>
              <p>El 80% de tus resultados vendrá del 20% de acciones: <strong>crear contenido con IA, entender tus métricas reales, y pagar por alcance de forma inteligente</strong>. Todo lo demás es optimización.</p>
            </div>

            <h2>Tu Ecosistema de Marketing con IA</h2>
            <p>No necesitas 20 herramientas. Necesitas <strong>5 herramientas conectadas</strong> que cubran todo el ciclo:</p>

            <table class="data-table">
              <thead>
                <tr><th>Herramienta</th><th>Función en tu Proyecto</th><th>Alternativa Premium</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>ChatGPT / Gemini</strong></td><td>Investigación de cliente, copies, guiones, emails</td><td>Copy.ai, Jasper</td></tr>
                <tr><td><strong>Canva AI</strong></td><td>Diseño de piezas visuales y videos cortos</td><td>Figma, Remove.bg</td></tr>
                <tr><td><strong>CapCut</strong></td><td>Edición de Reels/TikToks con subtítulos automáticos</td><td>Filmora</td></tr>
                <tr><td><strong>Metricool / Buffer</strong></td><td>Programación y analítica de redes en un solo lugar</td><td>Hootsuite, Later</td></tr>
                <tr><td><strong>Notion / Google Sheets</strong></td><td>Orquestación y documentación del sistema</td><td>Airtable</td></tr>
              </tbody>
            </table>

            <h2>Herramientas Adicionales del Ecosistema Profesional</h2>
            <p>Según avances, integrarás estas herramientas especializadas:</p>
            <ul>
              <li><strong>Google Trends:</strong> Detectar tendencias de búsqueda en tiempo real para crear contenido oportuno.</li>
              <li><strong>AnswerThePublic:</strong> Descubrir exactamente qué preguntas hace tu audiencia en Google.</li>
              <li><strong>Hotjar:</strong> Mapas de calor y grabaciones de sesiones para entender cómo navegan en tu web.</li>
              <li><strong>Semrush:</strong> Investigación de keywords, análisis de competencia y auditoría SEO completa.</li>
              <li><strong>Google Tag Manager:</strong> Gestión avanzada de píxeles y eventos sin tocar código.</li>
              <li><strong>Zapier / Make:</strong> Automatización de flujos entre aplicaciones (ej: nuevo lead → CRM → email).</li>
              <li><strong>ManyChat:</strong> Chatbots automatizados para Instagram y Facebook Messenger.</li>
            </ul>

            <div class="info-box warning">
              <div class="info-box-title">⚠️ Advertencia: Alucinaciones de IA</div>
              <p>ChatGPT puede inventar estadísticas como <em>"el 73% de los usuarios latinoamericanos..."</em>. <strong>Nunca uses números generados por IA en publicaciones públicas sin verificarlos</strong>. Úsalos solo como hipótesis de trabajo. En cada lección de este curso te recordaremos cómo verificar datos.</p>
            </div>

            <h2>Analogía: La Cocina Profesional</h2>
            <p>Imagina que vas a abrir un restaurante. No compras 20 cuchillos diferentes el primer día. Compras <strong>3 cuchillos de calidad</strong>: uno para cortar carne, uno para vegetales, uno para pan. Luego, cuando el restaurante crece, agregas herramientas especializadas. Tu marketing digital funciona igual: <strong>domina las 5 herramientas base antes de expandirte</strong>.</p>

            <h2>Flujo de Trabajo Ideal</h2>
            <ol>
              <li><strong>Investigación:</strong> ChatGPT + Google Trends + AnswerThePublic</li>
              <li><strong>Copy:</strong> ChatGPT / Copy.ai con tu buyer persona</li>
              <li><strong>Diseño:</strong> Canva AI (Magic Design + Text to Image)</li>
              <li><strong>Video:</strong> CapCut (Auto Captions + efectos)</li>
              <li><strong>Programación:</strong> Metricool / Buffer</li>
              <li><strong>Métricas:</strong> GA4 + Looker Studio</li>
              <li><strong>Automatización:</strong> Zapier + Mailchimp</li>
            </ol>
          `,
          exercise: {
            title: 'Ejercicio: Mapea tu Ecosistema IA',
            steps: [
              'Abre Notion o Google Sheets y crea una tabla con 3 columnas: Herramienta | Función | ¿La uso realmente?',
              'Lista todas las herramientas de marketing que tienes instaladas o contratadas actualmente.',
              'Elimina las que no usas en los últimos 30 días.',
              'Asigna una función específica a cada una de las 5 herramientas base del curso.',
              'Documenta tu flujo: ¿Qué herramienta usas en cada etapa (Investigación → Copy → Diseño → Programación → Métricas)?'
            ]
          },
          checklist: [
            'Tengo máximo 5 herramientas principales definidas',
            'Sé qué produce cada herramienta en mi flujo',
            'Eliminé herramientas redundantes o sin uso',
            'Documenté mi flujo de trabajo en Notion/Sheets',
            'Verifiqué que ninguna estadística de IA esté sin confirmar'
          ],
          quiz: [
            {
              question: '¿Cuál es el error más común del principiante en marketing digital con IA?',
              options: [
                'No tener presupuesto para ads',
                'Acumular herramientas sin saber para qué sirve cada una',
                'No tener cuenta de Instagram',
                'No contratar un community manager'
              ],
              correct: 1
            },
            {
              question: 'Según el Principio de Pareto, ¿qué representa el 20% de acciones que genera el 80% de resultados?',
              options: [
                'Postear 20 veces al día',
                'Crear contenido con IA, entender métricas reales, pagar por alcance inteligente',
                'Usar 20 herramientas diferentes',
                'Contratar 20 influencers'
              ],
              correct: 1
            },
            {
              question: '¿Para qué sirve principalmente AnswerThePublic?',
              options: [
                'Diseñar logos',
                'Descubrir qué preguntas hace tu audiencia en Google',
                'Editar videos',
                'Enviar emails masivos'
              ],
              correct: 1
            }
          ],
          result: 'Documento "Mi Ecosistema IA v1" en Notion o Google Sheets con máximo 5 herramientas definidas y su flujo de trabajo.',
          skill: 'prompting',
          xp: 50
        },
        {
          id: '1.2',
          title: 'Tu Cliente Ideal con IA (Buyer Persona)',
          duration: '25 min',
          difficulty: 'Principiante',
          tools: ['ChatGPT', 'Notion', 'HubSpot Template'],
          objective: 'Crear un perfil de cliente ideal de 500-800 palabras con precisión mayor que empresas con años en el mercado.',
          content: `
            <h2>El Detective de Mercado</h2>
            <p>ChatGPT puede actuar como un <strong>investigador de mercado especializado en emprendimientos latinoamericanos</strong>. Con el prompt correcto, genera un documento que describe a tu comprador con más precisión que la mayoría de empresas con años en el mercado.</p>

            <h2>Prompt Estructurado para tu Buyer Persona</h2>
            <div class="prompt-block">
              <code>Actúa como investigador de mercado especializado en emprendimientos latinoamericanos. Mi proyecto se llama [Nombre] y [describe tu producto/servicio en 2 líneas]. Mi público objetivo tiene entre [rango de edad], vive en [país/ciudad], y su problema principal es [problema]. Crea un perfil detallado de mi cliente ideal que incluya: datos demográficos, motivaciones profundas, miedos y frustraciones, qué busca en Google antes de comprar, qué palabras usa para describir su problema, y en qué redes sociales pasa más tiempo.</code>
            </div>

            <h2>Lo que Obtendrás</h2>
            <p>Un documento de <strong>500-800 palabras</strong> que incluye:</p>
            <ul>
              <li><strong>Demografía:</strong> Edad, ubicación, ingresos, ocupación</li>
              <li><strong>Psicografía:</strong> Valores, intereses, estilo de vida</li>
              <li><strong>Motivaciones profundas:</strong> Por qué realmente compraría</li>
              <li><strong>Miedos y frustraciones:</strong> Qué le impide decidirse</li>
              <li><strong>Búsquedas en Google:</strong> Keywords exactas que usa</li>
              <li><strong>Lenguaje:</strong> Cómo describe su problema con sus propias palabras</li>
              <li><strong>Redes sociales:</strong> Dónde pasa tiempo y qué contenido consume</li>
            </ul>

            <div class="info-box error">
              <div class="info-box-title">🚨 Sistema de Verificación: Nivel 1</div>
              <p><strong>Verificación de datos numéricos:</strong> Cualquier porcentaje, cifra o estadística generada por IA debe ser verificada en fuentes primarias: informes de Statista, HubSpot State of Marketing, IAB Latin America, o publicaciones académicas. Si no encuentras la fuente en 5 minutos de búsqueda, elimina el dato.</p>
              <p style="margin-top:0.5rem"><strong>Verificación de citas:</strong> Antes de publicar cualquier frase atribuida a una persona real, busca la cita exacta en Google. Si no aparece en fuentes confiables, la IA probablemente la inventó.</p>
            </div>

            <h2>Analogía: El Arquitecto y el Plan</h2>
            <p>Construir un negocio sin buyer persona es como construir una casa sin planos. Puedes tener los mejores materiales (herramientas IA), pero si no sabes para quién construyes, <strong>la casa no tendrá puertas donde el cliente las necesita</strong>. El buyer persona es el plano arquitectónico de tu estrategia de marketing.</p>

            <h2>Recursos Adicionales</h2>
            <ul>
              <li><strong>Video:</strong> "Cómo crear tu buyer persona con ChatGPT" — Romuald Fons (YouTube)</li>
              <li><strong>Plantilla:</strong> Buyer Persona Template de HubSpot (disponible en español)</li>
              <li><strong>Herramienta:</strong> Google Trends para validar intereses demográficos reales</li>
            </ul>
          `,
          exercise: {
            title: 'Ejercicio: Crea tu Cliente Ideal v1',
            steps: [
              'Abre ChatGPT y ejecuta el prompt estructurado con los datos reales de tu proyecto.',
              'Lee el resultado completo y marca en amarillo cualquier dato numérico o estadística.',
              'Verifica cada dato marcado en Google. Si no encuentras fuente en 5 minutos, elimínalo.',
              'Guarda el resultado en un documento llamado "Mi Cliente Ideal v1" en Notion o Google Docs.',
              'Lee el documento en voz alta. Si suena como un robot, pídele a ChatGPT que lo reescriba con más empatía y lenguaje humano.'
            ]
          },
          checklist: [
            'El documento tiene entre 500-800 palabras',
            'Incluye demografía, motivaciones, miedos y frustraciones',
            'Contiene búsquedas en Google y palabras clave',
            'Identifica redes sociales principales',
            'No contiene estadísticas sin verificar',
            'Suena humano, no como un robot'
          ],
          quiz: [
            {
              question: '¿Qué son las "alucinaciones" en IA y por qué son peligrosas en marketing?',
              options: [
                'Errores de diseño en Canva',
                'Información falsa presentada con total confianza por la IA',
                'Problemas técnicos del servidor',
                'Videos que no se cargan correctamente'
              ],
              correct: 1
            },
            {
              question: '¿Cuánto tiempo debes dedicar a verificar una estadística generada por IA?',
              options: [
                '30 minutos',
                '5 minutos máximo',
                'No es necesario verificar',
                '1 hora completa'
              ],
              correct: 1
            },
            {
              question: '¿Cuál es la longitud ideal del documento de buyer persona?',
              options: [
                '200-300 palabras',
                '500-800 palabras',
                '1500-2000 palabras',
                '50-100 palabras'
              ],
              correct: 1
            }
          ],
          result: 'Documento "Mi Cliente Ideal v1" de 500-800 palabras, verificado y sin alucinaciones, guardado en Notion.',
          skill: 'prompting',
          xp: 50
        },
        {
          id: '1.3',
          title: 'Los 4 Pilares del Marketing Digital con IA',
          duration: '20 min',
          difficulty: 'Principiante',
          tools: ['ChatGPT', 'Notion', 'Google Sheets'],
          objective: 'Entender y documentar los 4 pilares que sostendrán todo el sistema de marketing.',
          content: `
            <h2>La Mesa de 4 Patas</h2>
            <p>Todo sistema de marketing digital sostenible se construye sobre <strong>4 pilares fundamentales</strong>. Si uno falla, la mesa se cae. No puedes hacer ads sin contenido, ni email sin tráfico. Todo lo demás —herramientas avanzadas, automatizaciones complejas, estrategias de remarketing— es <strong>optimización</strong> que viene después.</p>

            <h2>Pilar 1: Contenido con IA</h2>
            <p><strong>Qué es:</strong> El sistema de creación, diseño y distribución de contenido que atrae y educa a tu audiencia.</p>
            <p><strong>Herramientas:</strong> ChatGPT (copies), Canva AI (diseño), CapCut (video), Metricool/Buffer (programación).</p>
            <p><strong>Métrica de control:</strong> Engagement rate >4% para cuentas pequeñas.</p>

            <h2>Pilar 2: SEO con IA</h2>
            <p><strong>Qué es:</strong> Atraer tráfico orgánico sostenido desde Google sin pagar por clic.</p>
            <p><strong>Herramientas:</strong> ChatGPT (títulos/meta), Google Search Console, PageSpeed Insights, Semrush (avanzado).</p>
            <p><strong>Resultado esperado:</strong> Tráfico orgánico sostenido a partir del mes 3-4.</p>

            <h2>Pilar 3: Meta Ads con IA</h2>
            <p><strong>Qué es:</strong> Pagar por alcance de forma inteligente usando Advantage+ Audience y creatividades validadas.</p>
            <p><strong>Herramientas:</strong> Meta Ads Manager, Meta Pixel, Canva AI (creatividades).</p>
            <p><strong>Presupuesto mínimo:</strong> $${CONFIG.adBudgetDaily.toLocaleString("es-CO")} COP/día por ${CONFIG.adBudgetMinDays} días.</p>

            <h2>Pilar 4: Email Marketing Automatizado</h2>
            <p><strong>Qué es:</strong> Convertir visitantes en leads y leads en clientes con secuencias automatizadas.</p>
            <p><strong>Flujo mínimo viable:</strong> Bienvenida → Valor → Oferta (3 emails, 5 días).</p>
            <p><strong>Métricas objetivo:</strong> Tasa de apertura >25%, tasa de clic >3%.</p>

            <div class="info-box">
              <div class="info-box-title">📊 Presupuesto en Pesos Colombianos</div>
              <p>Para aprender en Meta Ads con datos útiles, el presupuesto mínimo real es <strong>$${CONFIG.adBudgetDaily.toLocaleString("es-CO")} COP/día por ${CONFIG.adBudgetMinDays} días</strong> (total: $${(CONFIG.adBudgetDaily * CONFIG.adBudgetMinDays).toLocaleString("es-CO")} COP). Esto permite que el algoritmo complete su fase de aprendizaje con aproximadamente 50 eventos de optimización.</p>
            </div>

            <h2>Analogía: Las 4 Patas de la Mesa</h2>
            <p>Imagina que tu negocio es una mesa de comedor. Si le quitas una pata (por ejemplo, no haces contenido), la mesa no se cae inmediatamente, pero <strong>todo lo que pongas encima se inclina y eventualmente cae</strong>. Si le quitas dos patas, la mesa colapsa. Los 4 pilares deben estar presentes, aunque no todos necesitan la misma atención al mismo tiempo.</p>

            <h2>Priorización según tu Etapa</h2>
            <table class="data-table">
              <thead>
                <tr><th>Si estás en...</th><th>Prioriza estos pilares</th><th>Ignora por ahora</th></tr>
              </thead>
              <tbody>
                <tr><td>Mes 1-2 (Sin audiencia)</td><td>Contenido + SEO básico</td><td>Ads avanzados</td></tr>
                <tr><td>Mes 3-4 (500+ seguidores)</td><td>Contenido + Meta Ads</td><td>Email complejo</td></tr>
                <tr><td>Mes 5-6 (Tráfico estable)</td><td>Email + Optimización SEO</td><td>Nuevas redes</td></tr>
                <tr><td>Mes 7+ (Sistema funcionando)</td><td>Los 4 pilares + Automatización</td><td>Nada</td></tr>
              </tbody>
            </table>
          `,
          exercise: {
            title: 'Ejercicio: Dibuja tus 4 Pilares',
            steps: [
              'Abre Notion o una hoja de papel.',
              'Dibuja una mesa con 4 patas. En cada pata escribe uno de los pilares.',
              'En la superficie de la mesa escribe el nombre de tu proyecto.',
              'Evalúa cada pata del 1 al 10 según tu situación actual.',
              'La pata con menor puntaje es tu prioridad de acción esta semana.'
            ]
          },
          checklist: [
            'Identifiqué los 4 pilares del marketing digital',
            'Asigné prioridad según mi etapa actual',
            'Tengo herramienta asignada a cada pilar',
            'Conozco el presupuesto mínimo en COP para Meta Ads',
            'Sé qué pilar me falta y es mi prioridad'
          ],
          quiz: [
            {
              question: '¿Cuál es el presupuesto mínimo recomendado para aprender en Meta Ads en Pesos Colombianos?',
              options: [
                '$5,000 COP/día por 7 días',
                '$20,000 COP/día por 14 días',
                '$100,000 COP/día por 30 días',
                '$1,000 COP/día por 3 días'
              ],
              correct: 1
            },
            {
              question: '¿Qué pilar debería priorizar si estás en mes 1-2 sin audiencia?',
              options: [
                'Meta Ads avanzados',
                'Contenido + SEO básico',
                'Email marketing complejo',
                'Influencer marketing'
              ],
              correct: 1
            },
            {
              question: '¿Cuál es el flujo mínimo viable de email marketing?',
              options: [
                'Bienvenida → Valor → Oferta',
                'Oferta → Bienvenida → Valor',
                'Valor → Oferta → Bienvenida',
                'Solo un email de bienvenida'
              ],
              correct: 0
            }
          ],
          result: 'Diagrama visual "Los 4 Pilares de [Tu Proyecto]" con priorización clara y herramientas asignadas.',
          skill: 'strategy',
          xp: 50
        },
        {
          id: '1.4',
          title: 'Flujo de Trabajo Semanal con IA',
          duration: '15 min',
          difficulty: 'Principiante',
          tools: ['Notion', 'Google Sheets', 'Metricool', 'ChatGPT'],
          objective: 'Construir un sistema operativo semanal replicable que orqueste todas las herramientas.',
          content: `
            <h2>La Orquesta Digital</h2>
            <p>Tener herramientas es como tener instrumentos. Pero sin un director de orquesta que los coordine, <strong>lo único que produces es ruido</strong>. Tu flujo de trabajo semanal es ese director: define qué se hace, cuándo y con qué herramienta.</p>

            <h2>El Flujo Semanal Estándar</h2>
            <table class="data-table">
              <thead>
                <tr><th>Día</th><th>Acción</th><th>Herramienta</th><th>Tiempo</th></tr>
              </thead>
              <tbody>
                <tr><td>Lunes</td><td>Investigación de tendencias y keywords</td><td>ChatGPT + Google Trends + AnswerThePublic</td><td>45 min</td></tr>
                <tr><td>Martes</td><td>Generación de copies y guiones</td><td>ChatGPT / Copy.ai</td><td>60 min</td></tr>
                <tr><td>Miércoles</td><td>Diseño de piezas visuales</td><td>Canva AI + Remove.bg</td><td>90 min</td></tr>
                <tr><td>Jueves</td><td>Edición de videos y reels</td><td>CapCut / Filmora</td><td>90 min</td></tr>
                <tr><td>Viernes</td><td>Programación de la semana</td><td>Metricool / Buffer / Later</td><td>30 min</td></tr>
                <tr><td>Sábado</td><td>Análisis de métricas</td><td>GA4 + Looker Studio + ChatGPT</td><td>45 min</td></tr>
                <tr><td>Domingo</td><td>Planificación y ajustes</td><td>Notion / Google Sheets</td><td>30 min</td></tr>
              </tbody>
            </table>

            <h2>Plantilla de Orquestación</h2>
            <p>Crea una tabla simple con estas columnas:</p>
            <ul>
              <li><strong>Fecha:</strong> Día de publicación</li>
              <li><strong>Tipo de contenido:</strong> Carousel, Reel, Estático, Story</li>
              <li><strong>Copy:</strong> Texto del post (generado con IA)</li>
              <li><strong>Diseño:</strong> Link al archivo en Canva</li>
              <li><strong>Estado:</strong> Idea → En diseño → Programado → Publicado</li>
              <li><strong>Métricas:</strong> Likes, comentarios, guardados, alcance (llenar después de publicar)</li>
            </ul>

            <div class="info-box warning">
              <div class="info-box-title">⚠️ Sistema de Verificación: Nivel 2</div>
              <p><strong>Verificación de afirmaciones sobre tu propio negocio:</strong> ChatGPT puede inventar características de tu producto que suenan coherentes pero no son reales. Siempre revisa que las descripciones generadas por IA coincidan con lo que realmente ofreces. <strong>Tú eres el experto de tu negocio; la IA es tu asistente, no tu jefe.</strong></p>
            </div>

            <h2>Analogía: El Restaurante de Lunes a Domingo</h2>
            <p>Un restaurante exitoso no improvisa cada día. El lunes compra ingredientes, el martes prepara salsas, el miércoles adelanta cortes, el jueves prueba platos nuevos, el viernes abre al público, el sábado atiende, el domingo limpia y planifica. <strong>Tu marketing digital es un restaurante</strong>: necesita rutinas, no inspiración esporádica.</p>

            <h2>Automatización con Zapier</h2>
            <p>Para nivel avanzado, conecta tus herramientas con Zapier o Make:</p>
            <ul>
              <li>Nuevo lead en Meta Ads → Añadir a Mailchimp → Enviar email de bienvenida</li>
              <li>Nueva publicación en Instagram → Guardar métrica en Google Sheets</li>
              <li>Nuevo suscriptor en web → Notificación en Slack/Discord</li>
            </ul>
          `,
          exercise: {
            title: 'Ejercicio: Configura tu Flujo Semanal',
            steps: [
              'Abre Notion o Google Sheets.',
              'Crea una tabla con las columnas: Fecha / Tipo / Copy / Estado / Métricas.',
              'Llena la primera semana con 7 contenidos (usa los copies que generaste en la lección 2.1).',
              'Conecta tu cuenta de Instagram/Facebook a Metricool o Buffer.',
              'Programa los 7 contenidos para la próxima semana.',
              'Documenta en tu calendario: "Viernes = Análisis de métricas" y "Domingo = Planificación".'
            ]
          },
          checklist: [
            'Tengo tabla con 6 columnas definidas',
            'Está conectada a Metricool o Buffer',
            'Tengo contenido para 7 días programado',
            'Asigné día específico para análisis de métricas',
            'Asigné día específico para planificación',
            'Verifiqué que los copies describen mi producto real'
          ],
          quiz: [
            {
              question: '¿Qué día de la semana se recomienda para el análisis de métricas?',
              options: [
                'Lunes',
                'Miércoles',
                'Viernes',
                'Domingo'
              ],
              correct: 2
            },
            {
              question: '¿Cuál es la herramienta principal para programación de redes sociales mencionada?',
              options: [
                'Hootsuite',
                'Metricool',
                'Later',
                'Todas las anteriores son válidas'
              ],
              correct: 3
            },
            {
              question: '¿Qué es Zapier en el contexto del flujo de trabajo?',
              options: [
                'Una red social',
                'Una herramienta de automatización entre aplicaciones',
                'Un editor de video',
                'Una plataforma de email marketing'
              ],
              correct: 1
            }
          ],
          result: 'Flujo semanal operativo con primera semana programada en Metricool/Buffer y tabla de orquestación en Notion/Sheets.',
          skill: 'strategy',
          xp: 50
        }
      ]
    },
    {
      id: 2,
      name: 'Creador',
      subtitle: 'Contenido y Métricas',
      icon: '🎨',
      description: 'Produce contenido visual profesional, entiende métricas reales y construye un sistema de publicación semanal.',
      lessons: [
        {
          id: '2.1',
          title: 'Estrategia de Contenidos con IA Generativa',
          duration: '25 min',
          difficulty: 'Principiante',
          tools: ['ChatGPT', 'Copy.ai', 'Google Trends', 'AnswerThePublic'],
          objective: 'Generar calendario de contenido y copies que conecten con el cliente ideal.',
          content: `
            <h2>El Fin del Bloqueo Creativo</h2>
            <p>ChatGPT no reemplaza tu voz humana, pero <strong>elimina el bloqueo creativo</strong>. Con el buyer persona documentado, puedes generar ideas, hooks, CTAs y estructuras de post en minutos, no en horas.</p>

            <h2>Prompt para Generación de Ideas</h2>
            <div class="prompt-block">
              <code>Basándote en este buyer persona [pega tu documento], genera 20 ideas de contenido para Instagram que resuelvan sus problemas principales. Para cada idea, incluye: 1) Hook inicial (frase de apertura que detenga el scroll), 2) Estructura del post, 3) CTA (llamada a la acción), 4) Formato recomendado (carrusel, reel, estático).</code>
            </div>

            <h2>Prompt para Copies Completos</h2>
            <div class="prompt-block">
              <code>Escribe 5 posts completos para Instagram sobre [tema]. Estilo: conversacional, empático, sin jargon técnico. Incluye: Hook de 3 segundos, problema agitado, solución presentada, prueba social o dato, CTA claro. Longitud: 150-200 palabras por post.</code>
            </div>

            <h2>Los 5 Formatos que Funcionan en 2024</h2>
            <table class="data-table">
              <thead>
                <tr><th>Formato</th><th>Cuándo usarlo</th><th>Herramienta</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Carrusel educativo</strong></td><td>Explicar procesos paso a paso</td><td>Canva AI</td></tr>
                <tr><td><strong>Reel con hook visual</strong></td><td>Captar atención en 3 segundos</td><td>CapCut</td></tr>
                <tr><td><strong>Estático con tip</strong></td><td>Compartir valor rápido</td><td>Canva AI</td></tr>
                <tr><td><strong>Story interactiva</strong></td><td>Encuestas, preguntas, retroalimentación</td><td>Instagram nativo</td></tr>
                <tr><td><strong>Video largo (IGTV/YT)</strong></td><td>Contenido profundo, tutoriales</td><td>CapCut / Filmora</td></tr>
              </tbody>
            </table>

            <h2>Investigación de Contenido con Herramientas</h2>
            <p><strong>Google Trends:</strong> Identifica qué temas están creciendo en búsqueda en tu país. Si "marketing con IA" está en tendencia ascendente, crea contenido sobre eso esta semana.</p>
            <p><strong>AnswerThePublic:</strong> Escribe tu keyword principal y descubre las 100+ preguntas reales que la gente hace. Cada pregunta es un potencial post o carrusel.</p>

            <div class="info-box warning">
              <div class="info-box-title">⚠️ Sistema de Verificación: Nivel 3</div>
              <p><strong>Verificación de afirmaciones sobre tu propio negocio:</strong> Si pides a ChatGPT que escriba sobre tu producto, revisa que no invente características, precios o beneficios que no existen. <strong>La IA tiende a "adornar" para sonar convincente.</strong> Tu credibilidad depende de la precisión.</p>
            </div>

            <h2>Analogía: El Chef y el Menú</h2>
            <p>Un chef no cocina lo que se le ocurre en el momento. Diseña un menú basado en: qué ingredientes tiene (sus herramientas), qué le gusta a sus clientes (el buyer persona), y qué está de temporada (tendencias). <strong>Tu contenido es tu menú semanal</strong>: planificado, no improvisado.</p>
          `,
          exercise: {
            title: 'Ejercicio: Genera tu Calendario de Contenido',
            steps: [
              'Abre ChatGPT y pégale tu buyer persona.',
              'Ejecuta el prompt de 20 ideas de contenido.',
              'Selecciona las 5 mejores ideas (las que más resuenen con tu cliente ideal).',
              'Ejecuta el prompt de copies completos para esas 5 ideas.',
              'Verifica que los copies no inventen características de tu producto.',
              'Guarda todo en un documento llamado "Calendario Semana 1".'
            ]
          },
          checklist: [
            'Generé 20 ideas de contenido con IA',
            'Seleccioné 5 ideas alineadas con mi buyer persona',
            'Tengo 5 copies completos con hook, problema, solución y CTA',
            'Verifiqué que no haya afirmaciones inventadas sobre mi producto',
            'Asigné formato a cada post (carrusel, reel, estático)'
          ],
          quiz: [
            {
              question: '¿Qué es un "hook" en copywriting?',
              options: [
                'Una herramienta de pesca',
                'La frase de apertura que detiene el scroll',
                'Un tipo de anuncio en Facebook',
                'Una métrica de engagement'
              ],
              correct: 1
            },
            {
              question: '¿Cuál herramienta te permite descubrir qué preguntas hace tu audiencia en Google?',
              options: [
                'Canva',
                'AnswerThePublic',
                'CapCut',
                'Mailchimp'
              ],
              correct: 1
            },
            {
              question: '¿Cuál es la longitud ideal de un copy para Instagram según la lección?',
              options: [
                '50-100 palabras',
                '150-200 palabras',
                '500-800 palabras',
                '1000+ palabras'
              ],
              correct: 1
            }
          ],
          result: '5 copies completos listos para diseñar, alineados con buyer persona y verificados.',
          skill: 'prompting',
          xp: 50
        },
        {
          id: '2.2',
          title: 'Diseño Visual Profesional con Canva AI',
          duration: '30 min',
          difficulty: 'Principiante',
          tools: ['Canva AI', 'Remove.bg', 'Figma (opcional)'],
          objective: 'Crear piezas visuales profesionales sin necesidad de diseñador.',
          content: `
            <h2>Tu Estudio de Diseño en el Navegador</h2>
            <p>Canva AI eliminó la barrera del diseño profesional. No necesitas saber de colorimetría, tipografía ni composición. <strong>Necesitas saber describir lo que quieres</strong> y dejar que la IA proponga.</p>

            <h2>Las 3 Funciones Mágicas de Canva AI</h2>
            <ul>
              <li><strong>Magic Design:</strong> Describes lo que necesitas y Canva genera una propuesta completa con layouts, imágenes y texto.</li>
              <li><strong>Text to Image:</strong> Generas ilustraciones personalizadas para tus posts que nadie más tiene.</li>
              <li><strong>Magic Write:</strong> Genera copies directamente dentro del diseño, ahorrándote el copy-paste.</li>
            </ul>

            <h2>Prompt para Canva AI (Magic Design)</h2>
            <div class="prompt-block">
              <code>Diseño para post de Instagram. Estilo: moderno, minimalista, colores [tus colores de marca]. Texto principal: [título del post]. Fondo: [describe ambiente]. Incluir logo en esquina inferior derecha. Formato: 1080x1080px.</code>
            </div>

            <h2>Prompt para Text to Image</h2>
            <div class="prompt-block">
              <code>Ilustración profesional de [tema], estilo flat design, paleta de colores [colores], fondo limpio, sin texto, alta calidad, para uso comercial en redes sociales.</code>
            </div>

            <h2>Remove.bg: Eliminación Instantánea de Fondos</h2>
            <p>Cuando necesites fotos de producto o retratos profesionales sin fondo, <strong>Remove.bg</strong> elimina el fondo automáticamente en segundos. Luego puedes colocar la imagen sobre cualquier fondo diseñado en Canva.</p>

            <h2>Figma: Diseño Colaborativo Avanzado</h2>
            <p>Para equipos que crecen, Figma permite diseñar sistemas de marca completos (logos, paletas, tipografías, componentes) que luego exportas a Canva o usas directamente. Es el estándar de la industria para diseño UI/UX profesional.</p>

            <h2>Checklist de Diseño Profesional</h2>
            <ul>
              <li>✅ Colores de marca consistentes en todas las piezas</li>
              <li>✅ Texto legible (contraste alto entre fondo y letra)</li>
              <li>✅ Logo visible pero no invasivo</li>
              <li>✅ Formato correcto: 1:1 (1080x1080) para feed, 9:16 (1080x1920) para reels/stories</li>
              <li>✅ Máximo 3 fuentes por pieza</li>
              <li>✅ Espacio en blanco (no saturar)</li>
            </ul>

            <div class="info-box warning">
              <div class="info-box-title">⚠️ Sistema de Verificación: Nivel 4</div>
              <p><strong>Verificación de imágenes generadas por IA:</strong> Canva AI y otras herramientas de generación de imágenes pueden producir elementos extraños (dedos deformes, textos ilegibles, objetos imposibles). <strong>Revisa siempre la imagen antes de publicar.</strong> La IA es creativa, pero no perfecta.</p>
            </div>

            <h2>Analogía: El Vestidor de una Celebridad</h2>
            <p>Las celebridades no diseñan sus propios vestidos. Tienen un estilista que entiende su cuerpo, su estilo y la ocasión. Canva AI es tu estilista: <strong>tú describes la ocasión (el post), y la IA propone el vestido (el diseño)</strong>. Tú solo eliges y ajustas detalles.</p>
          `,
          exercise: {
            title: 'Ejercicio: Crea 5 Piezas Visuales Profesionales',
            steps: [
              'Abre Canva y selecciona "Magic Design".',
              'Usa el prompt estructurado para crear 3 piezas estáticas (1080x1080).',
              'Usa "Text to Image" para generar 2 ilustraciones únicas para carruseles.',
              'Aplica tus colores de marca en todas las piezas.',
              'Verifica legibilidad del texto, posición del logo y formato correcto.',
              'Exporta en PNG (calidad máxima) y guarda en carpeta "Semana 1".'
            ]
          },
          checklist: [
            'Creé 3 piezas estáticas con Magic Design',
            'Generé 2 ilustraciones con Text to Image',
            'Apliqué colores de marca consistentes',
            'Verifiqué legibilidad de texto en todas las piezas',
            'El logo está visible pero no invasivo',
            'Formato correcto: 1080x1080 para feed',
            'Revisé que las imágenes IA no tengan errores visuales'
          ],
          quiz: [
            {
              question: '¿Qué función de Canva genera ilustraciones personalizadas a partir de texto?',
              options: [
                'Magic Design',
                'Text to Image',
                'Magic Write',
                'Brand Kit'
              ],
              correct: 1
            },
            {
              question: '¿Cuál es el formato recomendado para posts de feed de Instagram?',
              options: [
                '1080x1920',
                '1080x1080',
                '1920x1080',
                '800x600'
              ],
              correct: 1
            },
            {
              question: '¿Para qué sirve Remove.bg?',
              options: [
                'Eliminar fondos de imágenes automáticamente',
                'Diseñar logos',
                'Editar videos',
                'Programar posts'
              ],
              correct: 0
            }
          ],
          result: '5 piezas visuales exportadas en PNG, con colores de marca, formato correcto y sin errores de IA.',
          skill: 'design',
          xp: 50
        },
        {
          id: '2.3',
          title: 'Video Corto con CapCut y Auto Captions',
          duration: '30 min',
          difficulty: 'Principiante',
          tools: ['CapCut', 'Filmora (opcional)', 'Canva (para thumbnails)'],
          objective: 'Producir Reels/TikToks profesionales con celular y subtítulos automáticos.',
          content: `
            <h2>La Barrera del Video Ha Caído</h2>
            <p>CapCut eliminó la excusa "no sé editar video". Con tu celular, puedes grabar, editar, agregar subtítulos automáticos en español, efectos, música y exportar en formato vertical profesional. <strong>El video corto es el formato con mayor alcance orgánico en 2024.</strong></p>

            <h2>Flujo de Producción de Video</h2>
            <ol>
              <li><strong>Grabación:</strong> Usa tu celular en posición vertical (9:16). Buena luz natural, fondo limpio, audio claro.</li>
              <li><strong>Importación:</strong> Sube el video a CapCut (app móvil o escritorio).</li>
              <li><strong>Auto Captions:</strong> Activa "Subtítulos automáticos" en español. CapCut transcribe tu voz con precisión sorprendente.</li>
              <li><strong>Estilo de subtítulos:</strong> Elige estilo moderno, letra grande, colores de marca.</li>
              <li><strong>Corte y ritmo:</strong> Corta pausas, agrega transiciones suaves, mantén ritmo dinámico.</li>
              <li><strong>Música:</strong> Usa biblioteca de audio de CapCut (libre de derechos) o música trending.</li>
              <li><strong>Exportación:</strong> 1080x1920, 30fps, calidad alta.</li>
            </ol>

            <h2>La Regla de los 3 Segundos</h2>
            <p>El 80% de los usuarios deciden si continúan viendo en los primeros 3 segundos. Tu hook visual debe ser:</p>
            <ul>
              <li><strong>Visual:</strong> Movimiento, color contrastante, texto grande en pantalla</li>
              <li><strong>Auditivo:</strong> Frase impactante o pregunta directa</li>
              <li><strong>Emocional:</strong> Curiosidad, sorpresa o identificación inmediata</li>
            </ul>

            <h2>Filmora: Edición Avanzada Alternativa</h2>
            <p>Para videos más elaborados (tutoriales largos, cursos, webinars), Filmora ofrece:</p>
            <ul>
              <li>Edición multicapa con efectos profesionales</li>
              <li>Keyframing para animaciones personalizadas</li>
              <li>Exportación en múltiples formatos simultáneos</li>
              <li>Biblioteca de plantillas para intros y outros</li>
            </ul>

            <div class="info-box warning">
              <div class="info-box-title">⚠️ Sistema de Verificación: Nivel 5</div>
              <p><strong>Verificación de subtítulos automáticos:</strong> CapCut transcribe con alta precisión, pero puede cometer errores con nombres propios, términos técnicos o acentos regionales. <strong>Revisa siempre los subtítulos antes de publicar.</strong> Un error de transcripción puede cambiar completamente el significado de tu mensaje.</p>
            </div>

            <h2>Analogía: El Karaoke Profesional</h2>
            <p>Recuerdas las máquinas de karaoke que ponían la letra en pantalla mientras cantabas? CapCut hace eso, pero para tu video de marketing. <strong>Tu voz es la letra, CapCut es la máquina de karaoke, y el resultado es un video que cualquiera puede entender incluso sin audio</strong> (el 85% de los videos en redes se ven sin sonido).</p>

            <h2>Métricas de Video que Importan</h2>
            <table class="data-table">
              <thead>
                <tr><th>Métrica</th><th>Meta</th><th>Qué indica</th></tr>
              </thead>
              <tbody>
                <tr><td>Retención a 3 seg</td><td>>70%</td><td>Tu hook funciona</td></tr>
                <tr><td>Retención promedio</td><td>>50%</td><td>El contenido mantiene interés</td></tr>
                <tr><td>Compartidos</td><td>>1%</td><td>El contenido es valioso</td></tr>
                <tr><td>Guardados</td><td>>2%</td><td>La gente quiere volver a verlo</td></tr>
                <tr><td>Comentarios</td><td>>1%</td><td>Generó conversación</td></tr>
              </tbody>
            </table>
          `,
          exercise: {
            title: 'Ejercicio: Produce tu Primer Reel Profesional',
            steps: [
              'Escribe un guion de 30-45 segundos (máximo 100 palabras) sobre un problema que resuelve tu producto.',
              'Graba con tu celular en posición vertical, con buena luz.',
              'Sube el video a CapCut.',
              'Activa "Auto Captions" en español y elige un estilo moderno.',
              'Revisa palabra por palabra los subtítulos. Corrige errores.',
              'Agrega música de fondo suave (volumen al 20%).',
              'Exporta en 1080x1920 y guarda como "Reel_01".'
            ]
          },
          checklist: [
            'Grabé en posición vertical (9:16)',
            'El video dura entre 30-60 segundos',
            'Activé subtítulos automáticos en español',
            'Revisé y corregí errores de transcripción',
            'El hook visual es claro en los primeros 3 segundos',
            'Agregué música de fondo a bajo volumen',
            'Exporté en 1080x1920 calidad alta'
          ],
          quiz: [
            {
              question: '¿Por qué los subtítulos automáticos aumentan la retención de video?',
              options: [
                'Porque son de color llamativo',
                'Porque el 85% de videos se ven sin sonido',
                'Porque ocupan toda la pantalla',
                'Porque son obligatorios en Instagram'
              ],
              correct: 1
            },
            {
              question: '¿Cuál es la regla de los 3 segundos en video?',
              options: [
                'El video debe durar exactamente 3 segundos',
                'El 80% de usuarios decide si continúa en los primeros 3 segundos',
                'Debes grabar 3 tomas diferentes',
                'El hook debe repetirse cada 3 segundos'
              ],
              correct: 1
            },
            {
              question: '¿Qué formato de exportación se recomienda para Reels?',
              options: [
                '1920x1080',
                '1080x1920',
                '1080x1080',
                '800x600'
              ],
              correct: 1
            }
          ],
          result: '1 video corto exportado en formato correcto, con subtítulos verificados y listo para publicar.',
          skill: 'video',
          xp: 50
        },
        {
          id: '2.4',
          title: 'Métricas que Importan en GA4',
          duration: '25 min',
          difficulty: 'Intermedio',
          tools: ['Google Analytics 4', 'ChatGPT', 'Looker Studio'],
          objective: 'Entender las 5 métricas reales y ignorar el ruido.',
          content: `
            <h2>El Tablero del Auto</h2>
            <p>GA4 (Google Analytics 4) puede mostrarte cientos de métricas. Pero al iniciar, <strong>solo necesitas 5</strong>. Es como el tablero de un auto: no necesitas ver 50 indicadores, necesitas velocidad, combustible y temperatura.</p>

            <h2>Las 5 Métricas que Importan al Inicio</h2>
            <table class="data-table">
              <thead>
                <tr><th>Métrica</th><th>Qué te dice</th><th>Meta inicial</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Usuarios activos</strong></td><td>Cuánta gente real visita tu sitio</td><td>Crecimiento semanal positivo</td></tr>
                <tr><td><strong>Tasa de participación</strong></td><td>Si la gente se queda o sale inmediatamente</td><td>>60%</td></tr>
                <tr><td><strong>Páginas por sesión</strong></td><td>Si navegan o solo ven una página y se van</td><td>>1.5</td></tr>
                <tr><td><strong>Conversiones</strong></td><td>Si completan la acción que quieres (compra, registro)</td><td>Depende del objetivo</td></tr>
                <tr><td><strong>Fuente de tráfico</strong></td><td>De dónde vienen (Google, Instagram, email)</td><td>Diversificación</td></tr>
              </tbody>
            </table>

            <h2>Usar IA para Interpretar GA4</h2>
            <p>Copia los datos de tu informe de GA4 y pégalo en ChatGPT con este prompt:</p>
            <div class="prompt-block">
              <code>Estos son los datos de mi sitio web de los últimos 30 días: [pega los datos]. Soy dueño de [describe tu negocio]. Analiza estos resultados e identifica: qué está funcionando bien, qué tiene problemas urgentes, y dame 3 acciones concretas para mejorar el mes que viene.</code>
            </div>

            <h2>Dashboard Básico en Looker Studio</h2>
            <p>Pasos para crear tu panel de control:</p>
            <ol>
              <li>Conectar GA4 como fuente de datos</li>
              <li>Crear 5 tarjetas con las métricas anteriores</li>
              <li>Agregar un gráfico de línea de tráfico por semana</li>
              <li>Compartir con colaboradores o mentor</li>
            </ol>

            <h2>Recursos de Aprendizaje</h2>
            <ul>
              <li><strong>Curso gratuito:</strong> Google Analytics 4 en Google Skillshop (certificación incluida)</li>
              <li><strong>Tutorial:</strong> "Looker Studio desde cero" — canal oficial de Google en español</li>
              <li><strong>Herramienta:</strong> Hotjar para complementar GA4 con mapas de calor y grabaciones</li>
            </ul>

            <div class="info-box warning">
              <div class="info-box-title">⚠️ Sistema de Verificación: Nivel 6</div>
              <p><strong>Verificación de interpretaciones de IA:</strong> ChatGPT puede interpretar tendencias de GA4 de forma incorrecta si los datos están incompletos o si no entiende el contexto de tu negocio. <strong>Siempre contrasta las recomendaciones de IA con tu conocimiento real del negocio.</strong> La IA detecta patrones; tú sabes si esos patrones tienen sentido.</p>
            </div>

            <h2>Analogía: El Doctor y los Exámenes</h2>
            <p>GA4 es como un análisis de sangre. Te da muchos números, pero el doctor (tú, con ayuda de IA) debe interpretar cuáles son importantes. <strong>No te obsesiones con el colesterol bueno si tu presión arterial está en 180.</strong> Prioriza las métricas que indican salud o enfermedad urgentes.</p>
          `,
          exercise: {
            title: 'Ejercicio: Instala GA4 y Analiza tus Métricas',
            steps: [
              'Si no tienes GA4, instálalo en tu sitio web siguiendo la guía oficial.',
              'Entra al informe de los últimos 30 días.',
              'Copia los datos de las 5 métricas (Usuarios, Participación, Páginas/sesión, Conversiones, Fuentes).',
              'Pega los datos en ChatGPT con el prompt de análisis.',
              'Guarda el análisis en un documento llamado "Análisis GA4 - Mes 1".',
              'Identifica tu métrica más problemática y define 1 acción para esta semana.'
            ]
          },
          checklist: [
            'GA4 está instalado y funcionando en mi sitio',
            'Tengo datos de los últimos 30 días',
            'Extraje las 5 métricas principales',
            'ChatGPT analizó los datos y dio 3 acciones concretas',
            'Identifiqué mi métrica más problemática',
            'Definí 1 acción inmediata para esta semana'
          ],
          quiz: [
            {
              question: '¿Qué métrica te dice si la gente se queda o sale inmediatamente?',
              options: [
                'Usuarios activos',
                'Tasa de participación',
                'Páginas por sesión',
                'Fuente de tráfico'
              ],
              correct: 1
            },
            {
              question: '¿Cuál es la meta inicial para "Páginas por sesión"?',
              options: [
                '>0.5',
                '>1.5',
                '>5.0',
                '>10.0'
              ],
              correct: 1
            },
            {
              question: '¿Para qué sirve Hotjar como complemento de GA4?',
              options: [
                'Enviar emails automáticos',
                'Mapas de calor y grabaciones de sesiones',
                'Diseñar logos',
                'Editar videos'
              ],
              correct: 1
            }
          ],
          result: 'Análisis de GA4 de 30 días con 3 acciones concretas documentadas y métrica problemática identificada.',
          skill: 'analytics',
          xp: 50
        },
        {
          id: '2.5',
          title: 'Dashboard y Programación con Metricool + Looker Studio',
          duration: '30 min',
          difficulty: 'Intermedio',
          tools: ['Metricool', 'Buffer', 'Looker Studio', 'GA4'],
          objective: 'Centralizar programación y crear dashboard visual básico.',
          content: `
            <h2>El Centro de Comando</h2>
            <p>Metricool es tu <strong>calendario editorial</strong>. Looker Studio es tu <strong>panel de control</strong>. Juntos forman el centro de comando de tu marketing digital: programas desde un lugar y ves resultados desde otro.</p>

            <h2>Metricool: Programación Unificada</h2>
            <p>Ventajas clave:</p>
            <ul>
              <li>Programa Instagram, Facebook, Twitter, LinkedIn, TikTok y Pinterest desde un solo lugar</li>
              <li>Analítica comparativa entre redes</li>
              <li>Mejores horarios de publicación basados en tus datos históricos</li>
              <li>Informes automáticos descargables (PDF/Excel)</li>
            </ul>

            <p><strong>Alternativa:</strong> Buffer ofrece interfaz más minimalista y colaboración en equipo. Later es ideal si tu estrategia es visual-first (Instagram/Pinterest). Hootsuite es el más completo para grandes equipos y agencias.</p>

            <h2>Looker Studio: Dashboard Visual</h2>
            <p>Pasos para construir tu dashboard básico:</p>
            <ol>
              <li>Entra a lookerstudio.google.com</li>
              <li>Crea nueva fuente de datos → Google Analytics 4</li>
              <li>Selecciona tu propiedad GA4</li>
              <li>Crea informe en blanco</li>
              <li>Agrega 5 tarjetas: Usuarios, Tasa de participación, Páginas/sesión, Conversiones, Sesiones</li>
              <li>Agrega gráfico de línea: Sesiones por semana</li>
              <li>Agrega tabla: Fuentes de tráfico principales</li>
              <li>Configura filtros de fecha (últimos 30 días por defecto)</li>
              <li>Comparte el link con colaboradores</li>
            </ol>

            <h2>Integración ManyChat para Engagement</h2>
            <p>Para aumentar la interacción automatizada, ManyChat permite:</p>
            <ul>
              <li>Respuestas automáticas a comentarios en Instagram/Facebook</li>
              <li>Envío de mensajes directos automatizados</li>
              <li>Secuencias de chatbot para captar leads</li>
              <li>Integración con email marketing</li>
            </ul>

            <div class="info-box warning">
              <div class="info-box-title">⚠️ Sistema de Verificación: Nivel 7</div>
              <p><strong>Verificación de datos de terceros:</strong> Metricool, Buffer y otras plataformas de programación a veces muestran métricas ligeramente diferentes a las redes nativas debido a diferencias en zonas horarias y APIs. <strong>Usa los datos de la red nativa (Instagram Insights, Facebook Analytics) como fuente de verdad</strong> cuando tomes decisiones importantes.</p>
            </div>

            <h2>Analogía: El Centro de Control de una Planta</h2>
            <p>Imagina una planta de producción. Metricool es el sistema que programa qué máquina trabaja y cuándo. Looker Studio es la sala de control donde ves temperaturas, presiones y alertas. <strong>Sin sala de control, no sabes si la planta está funcionando bien. Sin programación, las máquinas no saben qué hacer.</strong></p>
          `,
          exercise: {
            title: 'Ejercicio: Configura tu Centro de Comando',
            steps: [
              'Conecta tus redes sociales a Metricool (o Buffer/Later).',
              'Programa los 7 contenidos de la próxima semana.',
              'Entra a Looker Studio y crea nueva fuente de datos GA4.',
              'Crea 5 tarjetas con las métricas principales.',
              'Agrega gráfico de línea de tráfico semanal.',
              'Configura filtro de fecha: últimos 30 días.',
              'Comparte el dashboard contigo mismo (para acceso rápido).',
              'Configura ManyChat con una respuesta automática básica (opcional).'
            ]
          },
          checklist: [
            'Redes conectadas a Metricool/Buffer/Later',
            '7 contenidos programados para la próxima semana',
            'Looker Studio conectado a GA4',
            'Dashboard tiene 5 tarjetas de métricas',
            'Gráfico de línea de tráfico semanal activo',
            'Filtro de fecha configurado (últimos 30 días)',
            'Dashboard compartido y accesible',
            'Verifiqué métricas con datos nativos de la red social'
          ],
          quiz: [
            {
              question: '¿Para qué sirve principalmente Looker Studio?',
              options: [
                'Editar videos',
                'Crear dashboards visuales con datos de múltiples fuentes',
                'Enviar emails masivos',
                'Diseñar posts de Instagram'
              ],
              correct: 1
            },
            {
              question: '¿Qué alternativa a Metricool es ideal para estrategias visual-first?',
              options: [
                'Hootsuite',
                'Later',
                'Zapier',
                'Mailchimp'
              ],
              correct: 1
            },
            {
              question: '¿Cuál es la fuente de verdad recomendada cuando hay discrepancia de métricas?',
              options: [
                'Metricool',
                'La red nativa (Instagram Insights, etc.)',
                'Looker Studio',
                'ChatGPT'
              ],
              correct: 1
            }
          ],
          result: 'Sistema de programación activo con 7 contenidos + Dashboard visual funcional en Looker Studio conectado a GA4.',
          skill: 'dashboards',
          xp: 50
        }
      ]
    },
    {
      id: 3,
      name: 'Activador',
      subtitle: 'Ads, A/B Testing y ROAS',
      icon: '💰',
      description: 'Aprende a pagar por alcance de forma inteligente. Domina Meta Ads con Advantage+ Audience y entiende la fase de aprendizaje del algoritmo.',
      lessons: [
        {
          id: '3.1',
          title: 'Meta Ads Fundamentos y Advantage+ Audience',
          duration: '30 min',
          difficulty: 'Intermedio',
          tools: ['Meta Ads Manager', 'Canva AI'],
          objective: 'Entender la estructura de campañas y dejar que la IA de Meta encuentre tu público.',
          content: `
            <h2>Dejar que la IA Haga su Trabajo</h2>
            <p>Advantage+ Audience es la revolución silenciosa de Meta Ads. En lugar de segmentar manualmente por intereses (que limita el alcance), <strong>la IA de Meta analiza quién interactúa con tus anuncios y busca más personas similares</strong>. Para cuentas nuevas sin datos históricos, esto es más eficiente que la segmentación manual.</p>

            <h2>Estructura de una Campaña Meta Ads</h2>
            <ol>
              <li><strong>Campaña:</strong> Define el objetivo (Tráfico, Conversiones, Alcance)</li>
              <li><strong>Conjunto de anuncios:</strong> Define audiencia, presupuesto, ubicaciones</li>
              <li><strong>Anuncio:</strong> La creatividad (imagen/video + copy + CTA)</li>
            </ol>

            <h2>¿Cuándo Usar Advantage+ Audience?</h2>
            <p><strong>Siempre</strong>, especialmente si:</p>
            <ul>
              <li>Tu cuenta es nueva y no tienes datos históricos de conversión</li>
              <li>No sabes exactamente quién compra tu producto</li>
              <li>Quieres que el algoritmo aprenda rápidamente quién responde</li>
            </ul>

            <h2>Objetivo de Campaña: ¿Tráfico o Conversiones?</h2>
            <table class="data-table">
              <thead>
                <tr><th>Objetivo</th><th>Úsalo si...</th><th>No lo uses si...</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Tráfico</strong></td><td>No tienes pixel instalado o <50 conversiones</td><td>Tienes pixel + 50+ conversiones</td></tr>
                <tr><td><strong>Conversiones</strong></td><td>Pixel instalado + 50+ conversiones registradas</td><td>No tienes pixel o datos suficientes</td></tr>
              </tbody>
            </table>

            <div class="info-box warning">
              <div class="info-box-title">⚠️ Sistema de Verificación: Nivel 8</div>
              <p><strong>Verificación de recomendaciones de plataforma:</strong> Meta Ads Manager a veces sugiere aumentar presupuesto o cambiar objetivo antes de que sea necesario. <strong>No sigas ciegamente las recomendaciones automáticas de Meta</strong> sin entender por qué. La plataforma quiere que gastes más; tú quieres gastar mejor.</p>
            </div>

            <h2>Analogía: El Perro de Caza</h2>
            <p>Advantage+ Audience es como un perro de caza que aprende tu olor. Al principio olfatea en todas direcciones. Cuando encuentra una presa (alguien que interactúa con tu anuncio), <strong>memoriza ese olor y busca personas similares</strong>. No le digas dónde buscar; deja que su nariz (el algoritmo) haga el trabajo.</p>

            <h2>Configuración Paso a Paso</h2>
            <ol>
              <li>Entra a business.facebook.com y crea/verifica tu cuenta</li>
              <li>Ve a Ads Manager → Crear campaña</li>
              <li>Selecciona objetivo según tu situación (Tráfico o Conversiones)</li>
              <li>En "Audiencia", activa "Advantage+ Audience"</li>
              <li>Define presupuesto: $${CONFIG.adBudgetDaily.toLocaleString("es-CO")} COP/día</li>
              <li>Selecciona ubicaciones: Automáticas (deja que Meta decida)</li>
              <li>En "Anuncio", sube tu primera creatividad</li>
            </ol>
          `,
          exercise: {
            title: 'Ejercicio: Crea tu Primera Estructura de Campaña',
            steps: [
              'Crea o verifica tu cuenta de Meta Business Suite.',
              'Entra a Ads Manager y haz clic en "Crear".',
              'Selecciona objetivo: Tráfico (si no tienes pixel) o Conversiones (si sí lo tienes).',
              'Activa Advantage+ Audience en el conjunto de anuncios.',
              'Configura presupuesto: $${CONFIG.adBudgetDaily.toLocaleString("es-CO")} COP/día.',
              'Define duración: ${CONFIG.adBudgetMinDays} días.',
              'Guarda como borrador (no publiques aún; necesitas las creatividades de la siguiente lección).'
            ]
          },
          checklist: [
            'Cuenta de Meta Business verificada',
            'Estructura de campaña creada en Ads Manager',
            'Advantage+ Audience activado',
            'Objetivo correcto según mi situación (Tráfico o Conversiones)',
            'Presupuesto configurado: $${CONFIG.adBudgetDaily.toLocaleString("es-CO")} COP/día',
            'Duración definida: ${CONFIG.adBudgetMinDays} días',
            'Campaña guardada como borrador'
          ],
          quiz: [
            {
              question: '¿Cuándo debo usar "Conversiones" como objetivo de campaña?',
              options: [
                'Siempre',
                'Solo si tengo el pixel instalado y al menos 50 conversiones registradas',
                'Nunca',
                'Solo si vendo productos físicos'
              ],
              correct: 1
            },
            {
              question: '¿Qué es Advantage+ Audience?',
              options: [
                'Una herramienta de diseño',
                'La IA de Meta que encuentra tu público sin segmentación manual',
                'Un tipo de anuncio de video',
                'Un sistema de email marketing'
              ],
              correct: 1
            },
            {
              question: '¿Cuál es el presupuesto mínimo diario recomendado en COP?',
              options: [
                '$5,000 COP',
                '$20,000 COP',
                '$100,000 COP',
                '$1,000 COP'
              ],
              correct: 1
            }
          ],
          result: 'Estructura de campaña Meta Ads creada en borrador con Advantage+ Audience activado y presupuesto correcto.',
          skill: 'ads',
          xp: 50
        },
        {
          id: '3.2',
          title: 'Las 3 Variantes de Creatividad',
          duration: '30 min',
          difficulty: 'Intermedio',
          tools: ['Canva AI', 'Meta Ads Manager'],
          objective: 'Diseñar 3 tipos de anuncios que le den datos al algoritmo.',
          content: `
            <h2>El Algoritmo Necesita Opciones</h2>
            <p>Meta Ads no funciona con una sola creatividad. El algoritmo necesita <strong>datos para optimizar</strong>. Con 3 variantes, aprende rápidamente cuál resuena mejor con tu audiencia y le asigna más presupuesto automáticamente.</p>

            <h2>Las 3 Variantes Obligatorias</h2>
            <table class="data-table">
              <thead>
                <tr><th>Variante</th><th>Enfoque</th><th>Estructura</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>A: Problema</strong></td><td>Agitar el dolor</td><td>"¿Cansado de [problema]?" + Imagen del problema</td></tr>
                <tr><td><strong>B: Beneficio</strong></td><td>Mostrar la solución</td><td>"Obtén [beneficio] en [tiempo]" + Imagen del resultado</td></tr>
                <tr><td><strong>C: Prueba Social</strong></td><td>Generar confianza</td><td>"[X] personas ya usan [producto]" + Testimonial + Estadística real</td></tr>
              </tbody>
            </table>

            <h2>Reglas de Diseño para Meta Ads</h2>
            <ul>
              <li><strong>Formato:</strong> 1:1 (1080x1080) o 4:5 (1080x1350) para feed; 9:16 (1080x1920) para stories/reels</li>
              <li><strong>Texto:</strong> Menos del 20% de la imagen (regla de Meta, aunque ya no es estricta)</li>
              <li><strong>Contraste:</strong> Colores que resalten en el feed oscuro de Instagram</li>
              <li><strong>CTA claro:</strong> "Comprar ahora", "Descargar gratis", "Reservar cupo"</li>
              <li><strong>Logo:</strong> Visible pero no dominante</li>
            </ul>

            <h2>Prompt para Canva AI (Creatividad de Problema)</h2>
            <div class="prompt-block">
              <code>Diseño de anuncio para Facebook/Instagram. Estilo: impactante, colores contrastantes. Texto principal: pregunta provocadora sobre [problema]. Imagen: persona frustrada o representación del problema. CTA en botón: "Descubre la solución". Formato: 1080x1080px.</code>
            </div>

            <div class="info-box warning">
              <div class="info-box-title">⚠️ Sistema de Verificación: Nivel 9</div>
              <p><strong>Verificación de pruebas sociales:</strong> La variante C (Prueba Social) requiere datos reales. <strong>Nunca inventes testimoniales, estadísticas o número de clientes.</strong> Si no tienes pruebas sociales aún, usa la variante C para mostrar tu proceso, metodología o garantía. La credibilidad se construye con verdad, no con exageración.</p>
            </div>

            <h2>Analogía: Las 3 Portadas del Libro</h2>
            <p>Imagina que escribes un libro y no sabes qué portada venderá más. En lugar de adivinar, creas 3 portadas: una oscura y misteriosa (Problema), una brillante y prometedora (Beneficio), y una con reseñas de lectores (Prueba Social). <strong>Meta Ads es tu librería: pone las 3 portadas en la vitrina y mide cuál tocan más los clientes.</strong></p>
          `,
          exercise: {
            title: 'Ejercicio: Diseña tus 3 Variantes de Creatividad',
            steps: [
              'Abre Canva y crea un nuevo diseño 1080x1080.',
              'Variante A (Problema): Diseña un anuncio que agite el dolor de tu cliente ideal.',
              'Variante B (Beneficio): Diseña un anuncio que muestre el resultado de usar tu producto.',
              'Variante C (Prueba Social): Diseña un anuncio con un testimonio real o dato verificable.',
              'Verifica que no inventes estadísticas ni testimonios falsos.',
              'Exporta las 3 variantes en PNG y nómbralas: A_Problema, B_Beneficio, C_Social.',
              'Sube las 3 a tu campaña en borrador de Meta Ads.'
            ]
          },
          checklist: [
            'Variante A (Problema) diseñada y exportada',
            'Variante B (Beneficio) diseñada y exportada',
            'Variante C (Prueba Social) diseñada con datos reales',
            'Formato correcto: 1080x1080 o 1080x1350',
            'Texto ocupa menos del 20% de la imagen',
            'CTA claro en cada variante',
            'No hay testimonios ni estadísticas inventadas',
            'Las 3 variantes están subidas en Meta Ads'
          ],
          quiz: [
            {
              question: '¿Por qué necesitamos 3 variantes de creatividad?',
              options: [
                'Para gastar más presupuesto',
                'Para que el algoritmo aprenda cuál resuena mejor',
                'Porque Meta lo exige',
                'Para confundir a la competencia'
              ],
              correct: 1
            },
            {
              question: '¿Qué variante se enfoca en agitar el dolor del cliente?',
              options: [
                'Variante A: Problema',
                'Variante B: Beneficio',
                'Variante C: Prueba Social',
                'Ninguna'
              ],
              correct: 0
            },
            {
              question: '¿Qué porcentaje de texto debe ocupar la imagen del anuncio idealmente?',
              options: [
                '50%',
                'Menos del 20%',
                '100%',
                'No importa'
              ],
              correct: 1
            }
          ],
          result: '3 creatividades diseñadas (Problema, Beneficio, Prueba Social) subidas a Meta Ads en formato correcto.',
          skill: 'ads',
          xp: 50
        },
        {
          id: '3.3',
          title: 'Meta Pixel e Instalación Técnica',
          duration: '25 min',
          difficulty: 'Intermedio',
          tools: ['Meta Events Manager', 'Google Tag Manager'],
          objective: 'Instalar el pixel para medir conversiones reales.',
          content: `
            <h2>El Sistema de Rastreo</h2>
            <p>El Meta Pixel es un pequeño código JavaScript que instalas en tu sitio web. Su función: <strong>rastrear qué hacen las personas después de hacer clic en tu anuncio</strong>. Sin él, estás volando ciego: sabes que gastaste $280,000 COP, pero no sabes si eso generó ventas, registros o nada.</p>

            <h2>¿Qué Mide el Pixel?</h2>
            <ul>
              <li><strong>PageView:</strong> Alguien visitó tu página</li>
              <li><strong>ViewContent:</strong> Vio un producto o servicio específico</li>
              <li><strong>AddToCart:</strong> Agregó al carrito</li>
              <li><strong>Purchase:</strong> Compró (o completó la acción de valor)</li>
              <li><strong>Lead:</strong> Dejó sus datos (formulario, WhatsApp, llamada)</li>
            </ul>

            <h2>Método 1: Instalación Directa (Manual)</h2>
            <ol>
              <li>Ve a Events Manager en business.facebook.com</li>
              <li>Crea un nuevo "Conjunto de datos"</li>
              <li>Copia el código del pixel (es un script de JavaScript)</li>
              <li>Pégalo en el &lt;head&gt; de tu sitio web (antes de &lt;/head&gt;)</li>
              <li>Verifica con Meta Pixel Helper (extensión de Chrome)</li>
            </ol>

            <h2>Método 2: Instalación con Google Tag Manager (Recomendado)</h2>
            <p>Google Tag Manager (GTM) te permite instalar y gestionar píxeles, scripts de analytics y otros códigos sin tocar el código fuente de tu web cada vez.</p>
            <ol>
              <li>Crea cuenta en tagmanager.google.com</li>
              <li>Instala el contenedor de GTM en tu sitio (una sola vez)</li>
              <li>Crea nueva etiqueta → Meta Pixel</li>
              <li>Configura el disparador: All Pages</li>
              <li>Publica los cambios</li>
            </ol>

            <h2>Verificación con Meta Pixel Helper</h2>
            <p>Instala la extensión "Meta Pixel Helper" en Chrome. Cuando visites tu sitio, debe mostrar:</p>
            <ul>
              <li>✅ Pixel ID correcto</li>
              <li>✅ Eventos disparándose (PageView mínimo)</li>
              <li>✅ Sin errores en rojo</li>
            </ul>

            <div class="info-box warning">
              <div class="info-box-title">⚠️ Sistema de Verificación: Nivel 10</div>
              <p><strong>Verificación técnica:</strong> Después de instalar el pixel, verifica que funcione antes de lanzar campañas. Un pixel mal instalado es peor que no tener pixel: <strong>te dará datos falsos que te harán tomar malas decisiones</strong>. Usa Meta Pixel Helper y la herramienta de prueba de eventos en Events Manager.</p>
            </div>

            <h2>Analogía: Las Cámaras de Seguridad</h2>
            <p>Imagina una tienda física. El pixel es como instalar cámaras de seguridad que no solo graban quién entra, sino <strong>qué productos toca, qué probador usa, y si compra o abandona el carrito</strong>. Sin cámaras, solo sabes cuánta gente entró. Con cámaras, sabes qué funciona y qué no.</p>
          `,
          exercise: {
            title: 'Ejercicio: Instala y Verifica tu Meta Pixel',
            steps: [
              'Ve a Events Manager en business.facebook.com.',
              'Crea un nuevo conjunto de datos para tu sitio web.',
              'Copia el código del pixel.',
              'Instálalo en tu sitio (directo o vía GTM).',
              'Instala la extensión Meta Pixel Helper en Chrome.',
              'Visita tu sitio web y verifica que el pixel se dispare.',
              'Configura eventos estándar: PageView, ViewContent, Lead (o Purchase).',
              'Documenta en Notion: "Pixel instalado el [fecha]".'
            ]
          },
          checklist: [
            'Pixel creado en Events Manager',
            'Código instalado en sitio web',
            'Meta Pixel Helper muestra el pixel activo',
            'Evento PageView se dispara correctamente',
            'Eventos adicionales configurados (Lead/Purchase)',
            'No hay errores en rojo en Pixel Helper',
            'Documenté la instalación con fecha'
          ],
          quiz: [
            {
              question: '¿Qué pasa si no tengo 50 conversiones registradas y uso objetivo "Conversiones"?',
              options: [
                'La campaña funciona igual',
                'El algoritmo no tiene datos suficientes para optimizar',
                'Meta me devuelve el dinero',
                'Las conversiones se duplican'
              ],
              correct: 1
            },
            {
              question: '¿Para qué sirve Google Tag Manager?',
              options: [
                'Diseñar anuncios',
                'Gestionar píxeles y scripts sin tocar código fuente cada vez',
                'Enviar emails',
                'Editar videos'
              ],
              correct: 1
            },
            {
              question: '¿Qué extensión de Chrome verifica que el pixel funciona?',
              options: [
                'Grammarly',
                'Meta Pixel Helper',
                'Canva Extension',
                'Google Analytics'
              ],
              correct: 1
            }
          ],
          result: 'Meta Pixel instalado, verificado con Meta Pixel Helper, y documentado en Notion.',
          skill: 'ads',
          xp: 50
        },
        {
          id: '3.4',
          title: 'A/B Testing y Fase de Aprendizaje',
          duration: '25 min',
          difficulty: 'Intermedio',
          tools: ['Meta Ads Manager'],
          objective: 'Entender la fase de aprendizaje y no sabotear el algoritmo.',
          content: `
            <h2>La Fase de Aprendizaje: Tu Peor Enemigo Eres Tú</h2>
            <p>Meta Ads necesita aproximadamente <strong>50 eventos de optimización</strong> y <strong>72 horas mínimo</strong> para completar su fase de aprendizaje. Si editas la campaña antes de tiempo —cambias presupuesto, pausas anuncios, modificas audiencia— <strong>el algoritmo reinicia y quemas presupuesto</strong>.</p>

            <h2>Reglas de Oro de la Fase de Aprendizaje</h2>
            <table class="data-table">
              <thead>
                <tr><th>Regla</th><th>Por qué</th><th>Consecuencia de romperla</th></tr>
              </thead>
              <tbody>
                <tr><td>No tocar la campaña en los primeros 7 días</td><td>El algoritmo necesita estabilidad para aprender</td><td>Reinicio de aprendizaje, presupuesto quemado</td></tr>
                <tr><td>No cambiar presupuesto >20% de golpe</td><td>Cambios bruscos confunden al algoritmo</td><td>Inestabilidad en distribución</td></tr>
                <tr><td>No pausar anuncios antes de 50 eventos</td><td>Sin datos, no hay optimización</td><td>Decisión sin información real</td></tr>
                <tr><td>Mantener 3 variantes activas</td><td>El algoritmo necesita opciones para comparar</td><td>Menor velocidad de aprendizaje</td></tr>
              </tbody>
            </table>

            <h2>¿Qué Sí Puedes Hacer Durante la Fase de Aprendizaje?</h2>
            <ul>
              <li>✅ Monitorear métricas (sin actuar)</li>
              <li>✅ Documentar observaciones</li>
              <li>✅ Preparar nuevas creatividades para la siguiente ronda</li>
              <li>✅ Trabajar en otras áreas de tu negocio</li>
            </ul>

            <h2>¿Qué NO Puedes Hacer?</h2>
            <ul>
              <li>❌ Cambiar presupuesto</li>
              <li>❌ Pausar o reactivar anuncios</li>
              <li>❌ Modificar audiencia</li>
              <li>❌ Cambiar objetivo de campaña</li>
              <li>❌ Editar creatividades</li>
            </ul>

            <div class="info-box warning">
              <div class="info-box-title">⚠️ Sistema de Verificación: Nivel 11</div>
              <p><strong>Verificación de pánico:</strong> Es natural querer "arreglar" una campaña que no ve resultados inmediatos. <strong>El 90% de los principiantes destruyen sus campañas por impaciencia.</strong> Si sientes ansiedad, cierra Ads Manager y no vuelvas hasta el día 8. La disciplina es una habilidad de marketing.</p>
            </div>

            <h2>Analogía: Sembrar una Planta</h2>
            <p>Lanzar una campaña y editarla a las 24 horas es como sembrar una planta y cavar cada 2 horas para ver si crecieron las raíces. <strong>No solo no crece, sino que mueres la planta.</strong> La fase de aprendizaje es el periodo de germinación: invisible, lenta, pero absolutamente necesaria.</p>

            <h2>Señales de que la Fase de Aprendizaje Terminó</h2>
            <ul>
              <li>En Ads Manager, la columna "Estado de aprendizaje" muestra "Activo" (verde)</li>
              <li>Tienes 50+ eventos de optimización registrados</li>
              <li>El costo por resultado comienza a estabilizarse (no fluctúa 50% día a día)</li>
              <li>Una o dos variantes claramente superan a las demás en CTR</li>
            </ul>
          `,
          exercise: {
            title: 'Ejercicio: Lanza tu Campaña y No la Toques',
            steps: [
              'Publica tu campaña con las 3 variantes de creatividad.',
              'Configura una alarma en tu celular para el día 8.',
              'Escribe en un papel: "No tocar hasta el día 8" y pégalo en tu monitor.',
              'Cierra Ads Manager en tu navegador.',
              'Dedica estos 7 días a crear contenido orgánico o atender clientes.',
              'Solo abre Ads Manager el día 8 para analizar.'
            ]
          },
          checklist: [
            'Campaña publicada con 3 variantes',
            'Presupuesto: $${CONFIG.adBudgetDaily.toLocaleString("es-CO")} COP/día',
            'Alarma configurada para el día 8',
            'Nota física o digital: "No tocar hasta día 8"',
            'Ads Manager cerrado en navegador',
            'Plan de actividades para los 7 días de espera',
            'No he editado nada en las primeras 72 horas'
          ],
          quiz: [
            {
              question: '¿Qué pasa si edito la campaña durante la fase de aprendizaje?',
              options: [
                'Se optimiza más rápido',
                'El algoritmo reinicia y quemas presupuesto',
                'Meta me da un descuento',
                'Nada, está permitido'
              ],
              correct: 1
            },
            {
              question: '¿Cuántos eventos de optimización necesita aproximadamente el algoritmo?',
              options: [
                '5',
                '50',
                '500',
                '5000'
              ],
              correct: 1
            },
            {
              question: '¿Cuál es el tiempo mínimo recomendado antes de tocar una campaña?',
              options: [
                '24 horas',
                '72 horas',
                '7 días',
                '30 días'
              ],
              correct: 1
            }
          ],
          result: 'Campaña activa durante 7 días sin modificaciones, con datos suficientes para tomar decisiones.',
          skill: 'ads',
          xp: 50
        },
        {
          id: '3.5',
          title: 'ROAS, Presupuesto y Escalado',
          duration: '30 min',
          difficulty: 'Intermedio',
          tools: ['Meta Ads Manager', 'ChatGPT', 'Looker Studio'],
          objective: 'Calcular retorno y decidir si escalar, mantener o pausar.',
          content: `
            <h2>La Matemática del Marketing</h2>
            <p>El marketing digital no es arte abstracto. Es matemática aplicada. Si sabes que por cada $1 recuperas $3, <strong>tu trabajo es poner más $1 en el sistema</strong>. Las métricas que importan son ROAS, Costo por Lead, y Costo por Adquisición.</p>

            <h2>Fórmulas que Debes Dominar</h2>
            <table class="data-table">
              <thead>
                <tr><th>Métrica</th><th>Fórmula</th><th>Meta</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>ROAS</strong></td><td>Ingresos por ventas / Gasto en ads</td><td>>3.0 (depende del margen)</td></tr>
                <tr><td><strong>Costo por Lead (CPL)</strong></td><td>Gasto total / Número de leads</td><td><$5,000 COP (ajustar según industria)</td></tr>
                <tr><td><strong>Costo por Adquisición (CPA)</strong></td><td>Gasto total / Número de ventas</td><td><30% del valor de venta</td></tr>
                <tr><td><strong>CTR</strong></td><td>Clics / Impresiones × 100</td><td>>1% (feed), >0.5% (audience)</td></tr>
                <tr><td><strong>CPC</strong></td><td>Gasto / Clics</td><td>Depende del mercado</td></tr>
              </tbody>
            </table>

            <h2>Decisión de Escalado</h2>
            <p>Después de 14 días de datos, toma una de estas 3 decisiones:</p>
            <ul>
              <li><strong>Escalar (+20% presupuesto):</strong> Si ROAS > meta y CPL < meta. Aumenta 20% cada 3-5 días.</li>
              <li><strong>Testear nuevo copy:</strong> Si CPL > $5,000 COP o CTR < 1%. La creatividad no resuena.</li>
              <li><strong>Pausar:</strong> Si después de 14 días no hay conversiones y CTR < 0.5%. El producto/audiencia no encaja.</li>
            </ul>

            <h2>Escalado Inteligente: La Regla del 20%</h2>
            <p>Nunca dupliques el presupuesto de golpe. Eso confunde al algoritmo. La regla:</p>
            <ol>
              <li>Día 1: $${CONFIG.adBudgetDaily.toLocaleString("es-CO")} COP</li>
              <li>Día 15 (si ROAS > meta): $${(CONFIG.adBudgetDaily * 1.2).toLocaleString("es-CO")} COP (+20%)</li>
              <li>Día 20 (si sigue bien): $${(CONFIG.adBudgetDaily * 1.4).toLocaleString("es-CO")} COP (+20% más)</li>
              <li>Día 25: $${(CONFIG.adBudgetDaily * 1.7).toLocaleString("es-CO")} COP</li>
              <li>Máximo recomendado: No aumentar más del 30% cada 3 días</li>
            </ol>

            <div class="info-box warning">
              <div class="info-box-title">⚠️ Sistema de Verificación: Nivel 12</div>
              <p><strong>Verificación de métricas:</strong> Meta Ads Manager a veces muestra ROAS optimista porque atribuye conversiones que ocurrieron de forma orgánica (la persona te conoció por otro canal pero Meta se adjudica la venta). <strong>Usa Google Analytics 4 como segunda fuente de verdad</strong> para calcular ROAS real. La verdad está en la comparación, no en una sola plataforma.</p>
            </div>

            <h2>Analogía: El Casino donde Tú Eres la Casa</h2>
            <p>Imagina un casino donde tú eres el dueño. Sabes que por cada $1 que la gente apuesta, la casa recupera $3. Tu única decisión estratégica es: <strong>¿tengo suficientes mesas para que más gente apueste?</strong> En marketing: ¿tengo suficiente presupuesto para que más personas me vean? Si el ROAS es positivo, el trabajo es escalar, no reinventar.</p>

            <h2>Prompt para Análisis con ChatGPT</h2>
            <div class="prompt-block">
              <code>Estos son los datos de mi campaña de Meta Ads de los últimos 14 días: [pega datos]. Mi producto cuesta $[precio] y mi margen es [X]%. Calcula: ROAS, CPL, CTR, CPC. Basado en estos números, ¿debo escalar, testear nuevo copy, o pausar? Justifica tu recomendación.</code>
            </div>
          `,
          exercise: {
            title: 'Ejercicio: Analiza tu Campaña y Toma una Decisión',
            steps: [
              'Espera 14 días desde el lanzamiento de tu campaña.',
              'Extrae de Meta Ads Manager: Gasto total, Impresiones, Clics, Leads, Ventas.',
              'Calcula manualmente: ROAS, CPL, CTR, CPC.',
              'Pega los datos en ChatGPT con el prompt de análisis.',
              'Compara la recomendación de IA con tu intuición de negocio.',
              'Documenta tu decisión: Escalar / Testear / Pausar, con justificación.',
              'Ejecuta la decisión y programa revisión para 7 días después.'
            ]
          },
          checklist: [
            'Tengo datos de 14 días de campaña',
            'Calculé ROAS, CPL, CTR y CPC manualmente',
            'ChatGPT analizó y dio recomendación',
            'Comparé recomendación de IA con mi conocimiento de negocio',
            'Tomé decisión documentada: Escalar / Testear / Pausar',
            'Programé revisión para 7 días después',
            'Verifiqué ROAS en GA4 como segunda fuente'
          ],
          quiz: [
            {
              question: '¿Qué significa ROAS?',
              options: [
                'Return On Advertising Spend (Retorno sobre Inversión Publicitaria)',
                'Rate Of Active Subscribers',
                'Ratio Of Ad Success',
                'None of the above'
              ],
              correct: 0
            },
            {
              question: '¿Cuál es la regla de escalado de presupuesto?',
              options: [
                'Duplicar de golpe',
                'Aumentar máximo 20% cada 3-5 días',
                'No aumentar nunca',
                'Aumentar 100% cada día'
              ],
              correct: 1
            },
            {
              question: '¿Qué hacer si el Costo por Lead está por encima de $5,000 COP?',
              options: [
                'Aumentar presupuesto',
                'Testear nuevo copy o creatividad',
                'Pausar todo inmediatamente',
                'Ignorar y seguir'
              ],
              correct: 1
            }
          ],
          result: 'Análisis de campaña de 14 días con decisión documentada (Escalar/Testear/Pausar) y plan de acción.',
          skill: 'ads',
          xp: 50
        }
      ]
    },
    {
      id: 4,
      name: 'Automatizador',
      subtitle: 'Email Flows, SEO Técnico y Dashboards',
      icon: '🤖',
      description: 'Automatiza la conversión con email marketing. Atrae tráfico orgánico sostenido con SEO. Centraliza datos en un dashboard ejecutivo.',
      lessons: [
        {
          id: '4.1',
          title: 'Email Marketing Automatizado — Flujo Bienvenida→Valor→Oferta',
          duration: '30 min',
          difficulty: 'Intermedio',
          tools: ['Mailchimp', 'ChatGPT', 'Zapier'],
          objective: 'Crear flujo mínimo viable de 3 emails en 5 días.',
          content: `
            <h2>El Vendedor que Nunca Duerme</h2>
            <p>El email marketing automatizado es como tener un <strong>vendedor que trabaja 24/7</strong>, pero solo cobra una vez (la plataforma de email). El flujo mínimo viable es tan simple que puedes construirlo en menos de 20 minutos con ChatGPT.</p>

            <h2>El Flujo Mínimo Viable: 3 Emails, 5 Días</h2>
            <table class="data-table">
              <thead>
                <tr><th>Email</th><th>Día</th><th>Objetivo</th><th>Contenido</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>1. Bienvenida</strong></td><td>Inmediato</td><td>Confirmar suscripción y entregar valor</td><td>"Gracias por unirte. Aquí tienes [recurso gratuito]."</td></tr>
                <tr><td><strong>2. Valor</strong></td><td>Día 2</td><td>Educar y construir confianza</td><td>"3 errores que cometen [tu audiencia] y cómo evitarlos"</td></tr>
                <tr><td><strong>3. Oferta</strong></td><td>Día 5</td><td>Convertir en cliente</td><td>"Oferta especial por 48 horas: [descuento/bonus]"</td></tr>
              </tbody>
            </table>

            <h2>Prompt para Generar los 3 Emails</h2>
            <div class="prompt-block">
              <code>Escribe una secuencia de 3 emails automatizados para nuevos suscriptores de [tu negocio]. Email 1 (inmediato): Bienvenida + entrega de [recurso gratuito]. Email 2 (día 2): Valor educativo sobre [tema]. Email 3 (día 5): Oferta con urgencia real. Tono: conversacional, empático, no agresivo. Longitud: 150-200 palabras por email. Incluye asunto atractivo para cada uno.</code>
            </div>

            <h2>Configuración en Mailchimp</h2>
            <ol>
              <li>Crea una lista de audiencia (o usa la existente)</li>
              <li>Ve a "Automations" → "Create" → "Customer Journey"</li>
              <li>Trigger: "When someone subscribes"</li>
              <li>Email 1: Inmediato → Bienvenida</li>
              <li>Espera 2 días → Email 2: Valor</li>
              <li>Espera 3 días más → Email 3: Oferta</li>
              <li>Activa el flujo</li>
            </ol>

            <h2>Métricas de Email que Importan</h2>
            <table class="data-table">
              <thead>
                <tr><th>Métrica</th><th>Meta</th><th>Qué indica</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Tasa de apertura</strong></td><td>>25%</td><td>El asunto es atractivo</td></tr>
                <tr><td><strong>Tasa de clic</strong></td><td>>3%</td><td>El contenido genera interés</td></tr>
                <tr><td><strong>Tasa de conversión</strong></td><td>>3%</td><td>El CTA y la oferta funcionan</td></tr>
                <tr><td><strong>Tasa de rebote</strong></td><td><2%</td><td>Lista limpia, emails válidos</td></tr>
                <tr><td><strong>Desuscripción</strong></td><td><0.5%</td><td>Contenido relevante</td></tr>
              </tbody>
            </table>

            <div class="info-box warning">
              <div class="info-box-title">⚠️ Sistema de Verificación: Nivel 13</div>
              <p><strong>Verificación de tasas de apertura:</strong> La tasa de apertura puede ser engañosa. Apple Mail y Gmail a veces "abren" automáticamente los emails para pre-cargar imágenes, inflando artificialmente el número. <strong>La tasa de clic es más confiable</strong> como indicador de interés real. Si la apertura es 40% pero el clic es 0.1%, la gente no está realmente leyendo.</p>
            </div>

            <h2>Analogía: El Camarero del Restaurante</h2>
            <p>Imagina un restaurante donde el camarero: te da la bienvenida (Email 1), te explica los platos especiales (Email 2), y te ofrece el postre con descuento (Email 3). <strong>No te pide la cuenta en la primera frase.</strong> El flujo de email es ese camarero: educa, sirve, y luego ofrece.</p>

            <h2>Automatización con Zapier</h2>
            <p>Conecta Mailchimp con otras herramientas:</p>
            <ul>
              <li>Nuevo comprador en Shopify/WooCommerce → Añadir a lista VIP en Mailchimp</li>
              <li>Nuevo lead en Meta Ads → Enviar email de bienvenida inmediato</li>
              <li>Email no abierto en 60 días → Mover a lista de reactivación</li>
            </ul>
          `,
          exercise: {
            title: 'Ejercicio: Activa tu Primer Flujo de Email',
            steps: [
              'Crea cuenta en Mailchimp (plan gratuito).',
              'Genera los 3 emails con ChatGPT usando el prompt estructurado.',
              'Revisa que los asuntos sean atractivos y no spam.',
              'Configura el flujo automatizado en Mailchimp.',
              'Testea enviándote los emails a tu propia dirección.',
              'Activa el flujo y documenta: "Flujo activo el [fecha]".',
              'Configura Zapier para conectar nuevo lead → Mailchimp (opcional).'
            ]
          },
          checklist: [
            'Cuenta de Mailchimp creada',
            '3 emails escritos con ChatGPT y revisados',
            'Asuntos son atractivos y no parecen spam',
            'Flujo configurado en Mailchimp con tiempos correctos',
            'Testeado enviando a mi propio email',
            'Flujo activado',
            'Documenté fecha de activación'
          ],
          quiz: [
            {
              question: '¿Cuál es la tasa de apertura objetivo en email marketing?',
              options: [
                '>5%',
                '>25%',
                '>50%',
                '>90%'
              ],
              correct: 1
            },
            {
              question: '¿Por qué la tasa de apertura puede ser engañosa?',
              options: [
                'Porque los emails se borran solos',
                'Porque Apple Mail y Gmail a veces abren automáticamente para pre-cargar imágenes',
                'Porque Mailchimp no mide bien',
                'Porque la gente no usa email'
              ],
              correct: 1
            },
            {
              question: '¿Cuál es el flujo mínimo viable de email marketing?',
              options: [
                'Bienvenida → Valor → Oferta',
                'Oferta → Bienvenida → Valor',
                'Valor → Oferta → Bienvenida',
                'Solo email de bienvenida'
              ],
              correct: 0
            }
          ],
          result: 'Flujo de 3 emails automatizado activo en Mailchimp, testeado y documentado.',
          skill: 'email',
          xp: 50
        },
        {
          id: '4.2',
          title: 'Segmentación y Reactivación de Suscriptores',
          duration: '25 min',
          difficulty: 'Intermedio',
          tools: ['Mailchimp', 'ChatGPT'],
          objective: 'Enviar contenido diferente según comportamiento y reactivar inactivos.',
          content: `
            <h2>No Todos los Suscriptores Son Iguales</h2>
            <p>Enviar el mismo email a todos es como dar la misma medicina a todos los pacientes de un hospital. <strong>La segmentación es el diagnóstico</strong>: separa a quienes abren de quienes no, a quienes compran de quienes solo miran.</p>

            <h2>Segmentación Básica por Comportamiento</h2>
            <table class="data-table">
              <thead>
                <tr><th>Segmento</th><th>Criterio</th><th>Email que reciben</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Alta intención</strong></td><td>Abrió >3 emails en 30 días</td><td>Ofertas exclusivas, contenido avanzado</td></tr>
                <tr><td><strong>Engagement medio</strong></td><td>Abrió 1-2 emails en 30 días</td><td>Contenido de valor, recordatorios suaves</td></tr>
                <tr><td><strong>Inactivos</strong></td><td>No abrió en 60 días</td><td>Campaña de reactivación o despedida</td></tr>
                <tr><td><strong>Compradores</strong></td><td>Compró al menos 1 vez</td><td>Upsells, cross-sells, contenido VIP</td></tr>
                <tr><td><strong>Nuevos</strong></td><td>Suscrito en últimos 7 días</td><td>Secuencia de bienvenida acelerada</td></tr>
              </tbody>
            </table>

            <h2>El Problema de los Inactivos</h2>
            <p>Los suscriptores inactivos dañan tu <strong>reputación como remitente (sender reputation)</strong>. Si el 40% de tu lista no abre tus emails, Gmail y Outlook empiezan a mandarte a spam, afectando también a quienes sí abren.</p>

            <h2>Secuencia de Reactivación (3 Emails)</h2>
            <ol>
              <li><strong>Email 1 (día 0):</strong> "¿Te extrañamos?" — Pregunta por qué no abren, ofrece cambiar preferencias.</li>
              <li><strong>Email 2 (día 3):</strong> "Tu última oportunidad" — Contenido de alto valor o descuento exclusivo.</li>
              <li><strong>Email 3 (día 7):</strong> "Adiós (o no)" — Último intento. Si no abren, eliminar de la lista.</li>
            </ol>

            <div class="info-box warning">
              <div class="info-box-title">⚠️ Sistema de Verificación: Nivel 14</div>
              <p><strong>Verificación de segmentación:</strong> Mailchimp y otras plataformas a veces clasifican mal a los suscriptores si la configuración de zona horaria es incorrecta. <strong>Revisa que tu cuenta esté configurada en la zona horaria de Colombia (GMT-5)</strong> para que las reglas de "30 días" y "60 días" sean precisas.</p>
            </div>

            <h2>Analogía: El Club de Fans</h2>
            <p>Imagina que tienes un club de fans. Los fans de primera fila (alta intención) merecen meet & greet. Los que solo van a conciertos ocasionales (engagement medio) reciben newsletters. Los que dejaron de ir (inactivos) necesitas preguntarles si aún les gusta tu música, o eliminarlos de la lista para no gastar invitaciones en vano. <strong>Cada segmento merece un trato diferente.</strong></p>

            <h2>Configuración en Mailchimp</h2>
            <ol>
              <li>Ve a "Audience" → "Segments" → "Create Segment"</li>
              <li>Segmento "Alta intención": Campaign Activity → Opened → Last 30 days → 3+ campaigns</li>
              <li>Segmento "Inactivos": Campaign Activity → Not Opened → Last 60 days</li>
              <li>Crea flujos automatizados separados para cada segmento</li>
              <li>Configura reactivación: Automation → "Re-engagement"</li>
            </ol>
          `,
          exercise: {
            title: 'Ejercicio: Segmenta tu Lista y Reactiva Inactivos',
            steps: [
              'En Mailchimp, crea segmento "Alta intención": abrió >3 emails en 30 días.',
              'Crea segmento "Inactivos": no abrió ningún email en 60 días.',
              'Diseña un email diferente para cada segmento.',
              'Para inactivos, configura secuencia de 3 emails de reactivación.',
              'Activa los flujos automatizados.',
              'Programa revisión en 30 días: ¿Cuántos inactivos recuperaste?'
            ]
          },
          checklist: [
            'Segmento "Alta intención" creado',
            'Segmento "Inactivos" creado',
            'Email diferente diseñado para cada segmento',
            'Secuencia de reactivación de 3 emails configurada',
            'Flujos automatizados activos',
            'Zona horaria verificada (GMT-5 Colombia)',
            'Revisión programada para 30 días'
          ],
          quiz: [
            {
              question: '¿Por qué los suscriptores inactivos dañan tu reputación como remitente?',
              options: [
                'Porque consumen más espacio',
                'Porque Gmail empieza a mandarte a spam',
                'Porque cobran más',
                'Porque no compran'
              ],
              correct: 1
            },
            {
              question: '¿Cuál es el criterio para el segmento "Alta intención"?',
              options: [
                'Suscrito hace menos de 7 días',
                'Abrió más de 3 emails en los últimos 30 días',
                'Compró al menos 1 vez',
                'No abrió emails en 60 días'
              ],
              correct: 1
            },
            {
              question: '¿Qué hacer con suscriptores que no responden a la secuencia de reactivación?',
              options: [
                'Seguir enviándoles emails para siempre',
                'Eliminarlos de la lista',
                'Duplicar la frecuencia',
                'Mandarles spam'
              ],
              correct: 1
            }
          ],
          result: 'Sistema de segmentación activo con 2+ segmentos y secuencia de reactivación configurada.',
          skill: 'email',
          xp: 50
        },
        {
          id: '4.3',
          title: 'SEO con IA — On-Page y Search Console',
          duration: '30 min',
          difficulty: 'Intermedio',
          tools: ['ChatGPT', 'Google Search Console', 'Semrush'],
          objective: 'Generar tráfico orgánico sostenido a partir del mes 3-4.',
          content: `
            <h2>El Tráfico que No Paga Renta</h2>
            <p>El SEO (Search Engine Optimization) es el único pilar que genera <strong>tráfico sostenido sin pagar por clic</strong>. Una vez que Google te indexa y posiciona, el tráfico llega mientras duermes. El costo es tiempo, no dinero.</p>

            <h2>SEO On-Page con IA: Los 3 Elementos Críticos</h2>
            <p>Cada página de tu web necesita:</p>
            <ul>
              <li><strong>Título con keyword:</strong> Máximo 60 caracteres. La keyword principal al principio.</li>
              <li><strong>Meta descripción:</strong> Máximo 160 caracteres. Incluye keyword y CTA.</li>
              <li><strong>URL limpia:</strong> Corta, sin números ni símbolos. Ej: /marketing-digital-ia</li>
            </ul>

            <h2>Prompt para Títulos y Meta Descripciones</h2>
            <div class="prompt-block">
              <code>Genera 3 opciones de título SEO y 3 meta descripciones para una página web sobre [tema]. Requisitos: Título máximo 60 caracteres, meta máximo 160 caracteres. Incluir keyword principal: [keyword]. Tono: profesional, atractivo. Cada meta debe incluir un CTA sutil.</code>
            </div>

            <h2>Google Search Console: Tu Ventana a Google</h2>
            <p>Search Console te muestra:</p>
            <ul>
              <li><strong>Qué búsquedas te encuentran:</strong> Keywords reales que la gente usa para llegar a ti</li>
              <li><strong>Posición promedio:</strong> Dónde apareces en Google (posición 1, 5, 50...)</li>
              <li><strong>CTR:</strong> Qué porcentaje de los que te ven hacen clic</li>
              <li><strong>Errores de indexación:</strong> Páginas que Google no puede leer</li>
            </ul>

            <h2>Registro en Search Console</h2>
            <ol>
              <li>Ve a search.google.com/search-console</li>
              <li>Añade tu propiedad (dominio o prefijo URL)</li>
              <li>Verifica propiedad (vía DNS, archivo HTML o Google Analytics)</li>
              <li>Espera 24-48 horas para que aparezcan datos</li>
              <li>Revisa "Rendimiento" y "Páginas" semanalmente</li>
            </ol>

            <h2>Semrush para SEO Avanzado</h2>
            <p>Para llevar tu SEO al siguiente nivel, Semrush permite:</p>
            <ul>
              <li>Investigar keywords de competidores</li>
              <li>Auditoría técnica completa del sitio</li>
              <li>Seguimiento de posiciones diarias</li>
              <li>Análisis de backlinks (quién enlaza a tu web)</li>
            </ul>

            <div class="info-box warning">
              <div class="info-box-title">⚠️ Sistema de Verificación: Nivel 15</div>
              <p><strong>Verificación de keywords:</strong> ChatGPT puede sugerir keywords que suenan lógicas pero que nadie busca realmente. <strong>Valida siempre las keywords en Google Trends o Semrush</strong> antes de optimizar páginas enteras. Es mejor posicionarte para "curso marketing digital Colombia" (100 búsquedas/mes) que para "academia de mercadotecnia neuronal" (0 búsquedas/mes).</p>
            </div>

            <h2>Analogía: Los Letreros de la Autopista</h2>
            <p>SEO es como poner letreros en la autopista hacia tu tienda. <strong>Google es la autopista, las keywords son las señales, y tu contenido es el destino.</strong> Si no hay señales, nadie llega. Si las señales son confusas, la gente se pierde. Si las señales son claras y el destino es bueno, el tráfico fluye solo.</p>
          `,
          exercise: {
            title: 'Ejercicio: Optimiza 3 Páginas y Regístrate en Search Console',
            steps: [
              'Elige 3 páginas clave de tu sitio web (inicio, servicio, contacto).',
              'Usa ChatGPT para generar títulos y meta descripciones optimizadas.',
              'Valida las keywords en Google Trends antes de implementar.',
              'Implementa títulos + meta + URL limpia en las 3 páginas.',
              'Registra tu sitio en Google Search Console.',
              'Verifica la propiedad y espera 48 horas.',
              'Documenta en Notion: "SEO implementado el [fecha]".'
            ]
          },
          checklist: [
            '3 páginas elegidas para optimizar',
            'Títulos generados con ChatGPT (máx 60 caracteres)',
            'Meta descripciones generadas (máx 160 caracteres)',
            'URLs limpias implementadas',
            'Keywords validadas en Google Trends',
            'Search Console registrado y verificado',
            'Documentación de implementación'
          ],
          quiz: [
            {
              question: '¿Para qué sirve Google Search Console?',
              options: [
                'Enviar emails',
                'Ver qué búsquedas te encuentran en Google',
                'Editar videos',
                'Diseñar posts'
              ],
              correct: 1
            },
            {
              question: '¿Cuál es la longitud máxima recomendada para un título SEO?',
              options: [
                '100 caracteres',
                '60 caracteres',
                '200 caracteres',
                '500 caracteres'
              ],
              correct: 1
            },
            {
              question: '¿Por qué validar keywords en Google Trends antes de optimizar?',
              options: [
                'Porque es obligatorio',
                'Para confirmar que la gente realmente las busca',
                'Porque Google lo exige',
                'Para diseñar mejor'
              ],
              correct: 1
            }
          ],
          result: '3 páginas optimizadas con SEO on-page + Search Console activo y verificado.',
          skill: 'seo',
          xp: 50
        },
        {
          id: '4.4',
          title: 'SEO Técnico Básico',
          duration: '25 min',
          difficulty: 'Intermedio',
          tools: ['PageSpeed Insights', 'Google Search Console', 'Semrush'],
          objective: 'Diagnosticar y corregir errores técnicos sin saber programar.',
          content: `
            <h2>El Motor Bajo el Capó</h2>
            <p>El SEO técnico no requiere saber programar. Requiere <strong>saber interpretar los datos y saber qué corregir</strong>. Es como el mantenimiento de un auto: no necesitas ser mecánico, pero necesitas saber leer el tablero.</p>

            <h2>Las 5 Revisiones Técnicas Básicas</h2>
            <table class="data-table">
              <thead>
                <tr><th>Revisión</th><th>Herramienta</th><th>Meta</th><th>Si falla...</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Velocidad de carga</strong></td><td>PageSpeed Insights</td><td><3 seg en móvil</td><td>Pierdes 40% de visitantes antes de ver contenido</td></tr>
                <tr><td><strong>Indexación</strong></td><td>Search Console</td><td>0 errores</td><td>Google no muestra tu página en resultados</td></tr>
                <tr><td><strong>Canonical tags</strong></td><td>Search Console</td><td>Correctos</td><td>Google indexa la versión equivocada, diluyendo ranking</td></tr>
                <tr><td><strong>Móvil-friendly</strong></td><td>PageSpeed Insights</td><td>100% adaptado</td><td>Google penaliza en búsquedas móviles</td></tr>
                <tr><td><strong>Estructura de URLs</strong></td><td>Screaming Frog / Semrush</td><td>Limpias y lógicas</td><td>Confusión para usuarios y motores de búsqueda</td></tr>
              </tbody>
            </table>

            <h2>PageSpeed Insights: Diagnóstico de Velocidad</h2>
            <ol>
              <li>Ve a pagespeed.web.dev</li>
              <li>Ingresa tu URL</li>
              <li>Analiza versión móvil (es la más importante)</li>
              <li>Revisa Core Web Vitals: LCP, FID, CLS</li>
              <li>Aplica recomendaciones: comprimir imágenes, eliminar JavaScript no usado, usar caché</li>
            </ol>

            <h2>Correcciones Comunes sin Código</h2>
            <ul>
              <li><strong>Imágenes pesadas:</strong> Comprimir en tinypng.com antes de subir</li>
              <li><strong>Plugins excesivos:</strong> Desactivar los que no usas</li>
              <li><strong>Hosting lento:</strong> Considerar migrar si el TTFB > 600ms</li>
              <li><strong>Redirecciones:</strong> Eliminar cadenas de redirección (A→B→C, mejor A→C)</li>
            </ul>

            <h2>Canonical Tags: Evitar Contenido Duplicado</h2>
            <p>El canonical tag le dice a Google cuál es la versión "oficial" de una página cuando existen varias versiones similares (ej: con y sin www, con parámetros de tracking). Si está mal configurado, Google puede indexar la versión equivocada.</p>
            <p><strong>Verificación:</strong> En Search Console → "Páginas" → "Canonical tags". Si hay discrepancias, corrige en tu CMS o con tu desarrollador.</p>

            <div class="info-box warning">
              <div class="info-box-title">⚠️ Sistema de Verificación: Nivel 16</div>
              <p><strong>Verificación de herramientas de auditoría:</strong> Semrush, Ahrefs y otras herramientas de SEO a veces reportan "errores" que en realidad son advertencias menores. <strong>No entres en pánico si ves 50 errores técnicos.</strong> Prioriza: velocidad de carga > indexación > canonical tags. El resto es optimización gradual.</p>
            </div>

            <h2>Analogía: El Mantenimiento del Auto</h2>
            <p>Tu sitio web es un auto. El SEO on-page es el diseño exterior (pintura, llantas). El SEO técnico es el motor: <strong>si el motor no arranca, no importa qué tan bonito sea el auto</strong>. PageSpeed es la velocidad máxima. Search Console es el tablero de diagnóstico. Canonical tags son el número de serie: aseguran que no haya autos clonados circulando.</p>
          `,
          exercise: {
            title: 'Ejercicio: Audita tu Sitio Técnicamente',
            steps: [
              'Testea velocidad en PageSpeed Insights (versión móvil).',
              'Anota tu puntuación y las 3 recomendaciones principales.',
              'Ve a Search Console → "Páginas" y revisa errores de indexación.',
              'Verifica canonical tags en las 5 páginas más importantes.',
              'Comprime 5 imágenes grandes con tinypng.com.',
              'Crea plan de corrección con prioridades: 1) Velocidad, 2) Indexación, 3) Canonical.',
              'Documenta auditoría en Notion con capturas de pantalla.'
            ]
          },
          checklist: [
            'Velocidad testeada en PageSpeed Insights',
            'Puntuación y recomendaciones documentadas',
            'Errores de indexación revisados en Search Console',
            'Canonical tags verificados en 5 páginas clave',
            'Imágenes comprimidas',
            'Plan de corrección con prioridades definido',
            'Auditoría documentada con capturas'
          ],
          quiz: [
            {
              question: '¿Qué pasa si el canonical tag está mal configurado?',
              options: [
                'Nada',
                'Google indexa la versión equivocada, diluyendo el ranking',
                'El sitio se cae',
                'Mejora el SEO'
              ],
              correct: 1
            },
            {
              question: '¿Cuál es la meta de velocidad de carga en móvil?',
              options: [
                '<10 segundos',
                '<3 segundos',
                '<1 minuto',
                'No importa'
              ],
              correct: 1
            },
            {
              question: '¿Qué herramienta comprime imágenes sin perder calidad?',
              options: [
                'Canva',
                'TinyPNG',
                'CapCut',
                'Mailchimp'
              ],
              correct: 1
            }
          ],
          result: 'Auditoría SEO técnica documentada con plan de corrección priorizado.',
          skill: 'seo',
          xp: 50
        },
        {
          id: '4.5',
          title: 'Dashboard Ejecutivo en Looker Studio',
          duration: '30 min',
          difficulty: 'Intermedio',
          tools: ['Looker Studio', 'GA4', 'Meta Ads', 'Mailchimp'],
          objective: 'Construir panel de control con métricas clave de los 4 pilares.',
          content: `
            <h2>El Tablero del Piloto</h2>
            <p>Un dashboard ejecutivo es como el tablero de un avión. El piloto no mira cada motor por separado; mira el panel central donde todo está conectado. <strong>Tu dashboard debe mostrar los 4 pilares en una sola vista</strong>: contenido, ads, email, SEO.</p>

            <h2>Métricas de Control por Pilar</h2>
            <table class="data-table">
              <thead>
                <tr><th>Pilar</th><th>Métrica 1</th><th>Métrica 2</th><th>Métrica 3</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Contenido</strong></td><td>Engagement rate</td><td>Seguidores nuevos</td><td>Posts publicados/semana</td></tr>
                <tr><td><strong>Meta Ads</strong></td><td>ROAS</td><td>Costo por lead</td><td>CTR</td></tr>
                <tr><td><strong>Email</strong></td><td>Tasa de apertura</td><td>Tasa de clic</td><td>Leads generados</td></tr>
                <tr><td><strong>SEO</strong></td><td>Tráfico orgánico</td><td>Keywords posicionadas</td><td>CTR promedio</td></tr>
              </tbody>
            </table>

            <h2>La Métrica de Control de los 90 Días</h2>
            <p>No seguidores. No likes. <strong>Costo por lead calificado.</strong> Si alguien descarga tu recurso, entra a tu lista de email, y abre tus mensajes, ese es un lead real. Todo lo demás es preparación para ese momento.</p>

            <h2>Construcción del Dashboard en Looker Studio</h2>
            <ol>
              <li>Conecta GA4 como fuente principal</li>
              <li>Conecta Meta Ads (vía CSV importado o conector si disponible)</li>
              <li>Conecta Mailchimp (vía Google Sheets con datos exportados)</li>
              <li>Agrega secciones por pilar con tarjetas y gráficos</li>
              <li>Incluye filtro de fecha global (últimos 30/60/90 días)</li>
              <li>Agrega texto explicativo: "¿Qué significa esta métrica?"</li>
              <li>Comparte con colaboradores</li>
            </ol>

            <h2>Automatización de Datos</h2>
            <p>Para mantener el dashboard actualizado sin trabajo manual:</p>
            <ul>
              <li><strong>Zapier:</strong> Exporta métricas semanales de Meta Ads a Google Sheets automáticamente</li>
              <li><strong>Mailchimp API:</strong> Conecta directamente si tienes acceso técnico</li>
              <li><strong>Google Sheets + Apps Script:</strong> Importa datos de múltiples fuentes y conecta a Looker Studio</li>
            </ul>

            <div class="info-box warning">
              <div class="info-box-title">⚠️ Sistema de Verificación: Nivel 17</div>
              <p><strong>Verificación de datos en dashboard:</strong> Un dashboard con datos incorrectos es peor que no tener dashboard. <strong>Revisa mensualmente que las fuentes de datos estén conectadas correctamente</strong> y que los números coincidan con las plataformas originales. Un desfase de fecha o una fuente desconectada puede hacer que tomes decisiones basadas en fantasías.</p>
            </div>

            <h2>Analogía: El Tablero del Avión</h2>
            <p>Imagina que pilotas un avión con 4 motores (los 4 pilares). Cada motor tiene su propio indicador, pero lo que necesitas es un panel central que te diga: <strong>¿el avión va en la dirección correcta? ¿tengo suficiente combustible? ¿algún motor está fallando?</strong> Tu dashboard es ese panel. Si solo miras un motor, puedes estrellarte.</p>
          `,
          exercise: {
            title: 'Ejercicio: Construye tu Dashboard Ejecutivo',
            steps: [
              'En Looker Studio, crea nuevo informe.',
              'Conecta GA4 como fuente principal.',
              'Crea 4 secciones (una por pilar) con tarjetas de métricas.',
              'Agrega gráfico de línea de tráfico orgánico (SEO).',
              'Agrega tabla de fuentes de tráfico (Contenido).',
              'Agrega tarjeta de ROAS (Ads).',
              'Agrega tarjeta de tasa de apertura (Email).',
              'Configura filtro de fecha global.',
              'Comparte el dashboard y guarda el link en favoritos.'
            ]
          },
          checklist: [
            'Looker Studio conectado a GA4',
            '4 secciones creadas (Contenido, Ads, Email, SEO)',
            'Gráfico de línea de tráfico orgánico activo',
            'Tabla de fuentes de tráfico incluida',
            'Tarjeta de ROAS visible',
            'Tarjeta de tasa de apertura visible',
            'Filtro de fecha global configurado',
            'Dashboard compartido y accesible',
            'Verifiqué que los datos coincidan con fuentes originales'
          ],
          quiz: [
            {
              question: '¿Cuál es la métrica de control de los 90 días?',
              options: [
                'Seguidores en Instagram',
                'Costo por lead calificado',
                'Likes en Facebook',
                'Número de posts'
              ],
              correct: 1
            },
            {
              question: '¿Qué pilar NO debe faltar en un dashboard ejecutivo?',
              options: [
                'Solo Meta Ads',
                'Los 4 pilares: Contenido, Ads, Email, SEO',
                'Solo Email',
                'Solo SEO'
              ],
              correct: 1
            },
            {
              question: '¿Por qué verificar mensualmente las fuentes de datos del dashboard?',
              options: [
                'Porque es aburrido',
                'Para evitar tomar decisiones basadas en datos incorrectos',
                'Porque Google lo exige',
                'Para borrar datos antiguos'
              ],
              correct: 1
            }
          ],
          result: 'Dashboard ejecutivo en Looker Studio con 4 pilares, métricas clave, filtro de fecha y datos verificados.',
          skill: 'dashboards',
          xp: 50
        }
      ]
    },
    {
      id: 5,
      name: 'Estratega',
      subtitle: 'IA Predictiva, CRM y Gestión de Crisis',
      icon: '🧠',
      description: 'Opera un sistema de marketing predictivo. Integra CRM con IA. Detecta crisis de reputación antes de que escalen. Planifica los siguientes 90 días.',
      lessons: [
        {
          id: '5.1',
          title: 'CRM Integrado con IA Predictiva',
          duration: '30 min',
          difficulty: 'Avanzado',
          tools: ['HubSpot CRM', 'ChatGPT', 'Zapier'],
          objective: 'Centralizar información de clientes y predecir conversión.',
          content: `
            <h2>La Memoria de tu Negocio</h2>
            <p>Un CRM (Customer Relationship Management) centraliza toda la información de tus clientes: historial de compras, interacciones, emails abiertos, páginas visitadas. <strong>Es la memoria de tu negocio.</strong> Sin ella, cada interacción es como hablar con alguien que tiene amnesia: no recuerdas nada del cliente.</p>

            <h2>HubSpot CRM Gratuito: El Estándar para PyMEs</h2>
            <p>Ventajas de HubSpot:</p>
            <ul>
              <li>Plan gratuito robusto (hasta 1,000,000 contactos)</li>
              <li>Integración nativa con Mailchimp, Gmail, Outlook</li>
              <li>Pipeline de ventas visual y arrastrar-soltar</li>
              <li>IA predictiva: predice qué leads convertirán en 30 días</li>
              <li>Automatización de tareas y seguimientos</li>
            </ul>

            <h2>Configuración Básica de HubSpot</h2>
            <ol>
              <li>Crea cuenta en hubspot.com</li>
              <li>Conecta tu sitio web (instala el tracking code)</li>
              <li>Conecta Mailchimp (Settings → Integrations)</li>
              <li>Importa tus contactos existentes (CSV o integración)</li>
              <li>Configura pipeline de ventas: Lead → Contactado → Propuesta → Cliente</li>
              <li>Activa "Predictive Lead Scoring" (en planes gratuitos, usa IA básica)</li>
            </ol>

            <h2>Lead Scoring: ¿Quién Comprará Pronto?</h2>
            <p>El lead scoring asigna puntos según comportamiento:</p>
            <table class="data-table">
              <thead>
                <tr><th>Acción</th><th>Puntos</th><th>Indica</th></tr>
              </thead>
              <tbody>
                <tr><td>Abrió email de bienvenida</td><td>+5</td><td>Interés inicial</td></tr>
                <tr><td>Visitó página de precios</td><td>+15</td><td>Consideración seria</td></tr>
                <tr><td>Descargó recurso gratuito</td><td>+10</td><td>Educación en progreso</td></tr>
                <tr><td>No abrió emails en 60 días</td><td>-20</td><td>Pérdida de interés</td></tr>
                <tr><td>Solicitó demo o llamada</td><td>+25</td><td>Alta intención de compra</td></tr>
              </tbody>
            </table>

            <h2>Automatización CRM con Zapier</h2>
            <p>Flujos avanzados:</p>
            <ul>
              <li>Nuevo lead en web → HubSpot → Mailchimp → Email de bienvenida</li>
              <li>Lead score >50 → Notificación a ventas → Tarea de seguimiento en 24h</li>
              <li>Cliente compra → HubSpot → Google Sheets → Dashboard de ingresos</li>
            </ul>

            <div class="info-box warning">
              <div class="info-box-title">⚠️ Sistema de Verificación: Nivel 18</div>
              <p><strong>Verificación de predicciones de IA:</strong> HubSpot y otros CRM con IA predictiva estiman probabilidades, no certezas. <strong>Un lead con 80% de probabilidad de conversión no garantiza que comprará.</strong> Usa las predicciones para priorizar tu tiempo, no para descartar leads con menor puntaje. El seguimiento humano sigue siendo irremplazable.</p>
            </div>

            <h2>Analogía: El Asistente Personal del CEO</h2>
            <p>Imagina que eres CEO y tienes un asistente que nunca olvida nada: sabe quién llamó, qué pidió, cuándo quiere decidirse, y quién está listo para comprar hoy. <strong>HubSpot es ese asistente.</strong> Tú decides a quién llamar; el CRM te dice quién tiene más probabilidades de decir "sí".</p>
          `,
          exercise: {
            title: 'Ejercicio: Configura tu CRM Predictivo',
            steps: [
              'Crea cuenta gratuita en HubSpot.',
              'Instala el tracking code en tu sitio web.',
              'Conecta Mailchimp para sincronización de contactos.',
              'Importa tus contactos actuales (mínimo 20).',
              'Configura pipeline de ventas con 4 etapas.',
              'Asigna manualmente lead scores a 5 contactos como prueba.',
              'Identifica los 3 leads con mayor puntaje y programa seguimiento.',
              'Documenta: "CRM activo el [fecha] con X contactos".'
            ]
          },
          checklist: [
            'Cuenta de HubSpot creada',
            'Tracking code instalado en sitio web',
            'Mailchimp conectado',
            'Contactos importados (mínimo 20)',
            'Pipeline de ventas configurado con 4 etapas',
            'Lead scoring asignado a 5 contactos de prueba',
            '3 leads prioritarios identificados para seguimiento',
            'Documentación de activación'
          ],
          quiz: [
            {
              question: '¿Qué es el lead scoring?',
              options: [
                'Un juego de puntos',
                'Sistema que asigna puntos según comportamiento para priorizar leads',
                'Un tipo de anuncio',
                'Una métrica de email'
              ],
              correct: 1
            },
            {
              question: '¿Qué indica un lead que visitó la página de precios?',
              options: [
                'No tiene interés',
                'Consideración seria (+15 puntos)',
                'Es un competidor',
                'Error de navegación'
              ],
              correct: 1
            },
            {
              question: '¿Cuál es la limitación de las predicciones de IA en CRM?',
              options: [
                'Son 100% exactas',
                'Son estimaciones de probabilidad, no certezas',
                'No sirven para nada',
                'Solo funcionan en inglés'
              ],
              correct: 1
            }
          ],
          result: 'HubSpot CRM activo con contactos importados, pipeline configurado, lead scoring aplicado y 3 leads prioritarios identificados.',
          skill: 'crm',
          xp: 50
        },
        {
          id: '5.2',
          title: 'Optimización Continua con IA',
          duration: '25 min',
          difficulty: 'Avanzado',
          tools: ['ChatGPT', 'Meta Ads', 'GA4', 'Looker Studio'],
          objective: 'Sistematizar la optimización semanal con IA.',
          content: `
            <h2>El Analista de Datos que Trabaja los Viernes</h2>
            <p>En el Nivel 3 hacías A/B testing manual. En el Nivel 5 <strong>sistematizas la optimización</strong>: cada viernes, copias datos de Meta Ads + GA4 en ChatGPT y recibes análisis + recomendaciones en 10 minutos.</p>

            <h2>Informe Semanal Automatizado con ChatGPT</h2>
            <div class="prompt-block">
              <code>Estos son los datos de mi marketing digital de esta semana: Meta Ads: [gasto, impresiones, clics, leads, ROAS]. GA4: [usuarios, sesiones, conversiones, fuentes]. Email: [enviados, abiertos, clics, leads]. SEO: [tráfico orgánico, keywords top]. Analiza: 1) Qué está funcionando mejor que la semana pasada, 2) Qué está empeorando, 3) 3 acciones concretas para la próxima semana, 4) Predicción de tendencia para los próximos 14 días.</code>
            </div>

            <h2>Predicción de Agotamiento Creativo</h2>
            <p>La IA puede identificar cuando una creatividad empieza a perder eficiencia antes de que el costo suba:</p>
            <ul>
              <li><strong>Señal 1:</strong> Frecuencia sube (>3 por persona) pero CTR baja</li>
              <li><strong>Señal 2:</strong> Costo por clic aumenta 20% en 7 días</li>
              <li><strong>Señal 3:</strong> Tasa de conversión cae mientras el presupuesto se mantiene</li>
            </ul>
            <p>Cuando ves 2 de 3 señales, es momento de crear nuevas creatividades.</p>

            <h2>Optimización de Presupuesto Multi-Canal</h2>
            <p>Con datos de todos los canales, la IA puede sugerir dónde reasignar presupuesto:</p>
            <table class="data-table">
              <thead>
                <tr><th>Situación</th><th>Recomendación IA</th><th>Acción Humana</th></tr>
              </thead>
              <tbody>
                <tr><td>ROAS en Meta >4, ROAS en Google <1</td><td>Reasignar 30% de Google a Meta</td><td>Verificar si Google es branding, no ventas directas</td></tr>
                <tr><td>Email CTR >5%, Ads CTR <1%</td><td>Priorizar captación orgánica + email</td><td>Revisar si las creatividades de ads necesitan refresh</td></tr>
                <tr><td>SEO tráfico +50%, Ads estancado</td><td>Reducir ads 10%, invertir en contenido SEO</td><td>Confirmar que el tráfico SEO convierte</td></tr>
              </tbody>
            </table>

            <div class="info-box warning">
              <div class="info-box-title">⚠️ Sistema de Verificación: Nivel 19</div>
              <p><strong>Verificación de predicciones de tendencia:</strong> ChatGPT y otras IA pueden predecir tendencias basadas en datos históricos, pero <strong>no predicen eventos externos</strong> (crisis económica, cambios de algoritmo, competencia nueva). Usa las predicciones como guía, no como profecía. Mantén reserva de presupuesto para imprevistos.</p>
            </div>

            <h2>Analogía: El Meteorólogo del Marketing</h2>
            <p>El meteorólogo no te dice con certeza que lloverá mañana. Te dice: "hay 80% de probabilidad de lluvia basado en los patrones actuales". <strong>La IA en marketing es tu meteorólogo:</strong> te dice dónde hay tormentas (creatividades agotadas) y dónde hay sol (canales con alto ROAS). Tú decides si llevas paraguas o no.</p>
          `,
          exercise: {
            title: 'Ejercicio: Crea tu Sistema de Optimización Semanal',
            steps: [
              'Crea un documento en Notion: "Informe Semanal de Marketing".',
              'Define las 5 métricas que reportarás cada viernes.',
              'Crea plantilla de prompt para ChatGPT con espacios para datos.',
              'Este viernes, extrae datos de Meta Ads, GA4, Email y SEO.',
              'Ejecuta el prompt con datos reales.',
              'Documenta las 3 acciones recomendadas por IA.',
              'Ejecuta al menos 1 acción el lunes siguiente.',
              'Repite durante 4 semanas consecutivas.'
            ]
          },
          checklist: [
            'Documento "Informe Semanal" creado en Notion',
            '5 métricas definidas para reporte semanal',
            'Plantilla de prompt para ChatGPT lista',
            'Primer informe ejecutado con datos reales',
            '3 acciones documentadas',
            '1 acción ejecutada el lunes siguiente',
            'Sistema repetible para las próximas 4 semanas'
          ],
          quiz: [
            {
              question: '¿Cuál es la señal principal de agotamiento creativo?',
              options: [
                'Aumento de likes',
                'Frecuencia sube pero CTR baja',
                'Más comentarios',
                'Mayor alcance'
              ],
              correct: 1
            },
            {
              question: '¿Con qué frecuencia se recomienda el informe de optimización?',
              options: [
                'Cada día',
                'Cada viernes',
                'Cada mes',
                'Cada año'
              ],
              correct: 1
            },
            {
              question: '¿Qué limitación tienen las predicciones de IA en marketing?',
              options: [
                'Son 100% exactas',
                'No predicen eventos externos como crisis económica',
                'Solo funcionan en inglés',
                'Son muy caras'
              ],
              correct: 1
            }
          ],
          result: 'Sistema de optimización semanal documentado, con plantilla de prompt, primer informe ejecutado y acción implementada.',
          skill: 'strategy',
          xp: 50
        },
        {
          id: '5.3',
          title: 'Gestión de Crisis y Reputación',
          duration: '25 min',
          difficulty: 'Avanzado',
          tools: ['Google Alerts', 'Metricool', 'ChatGPT'],
          objective: 'Detectar y responder crisis antes de que escalen.',
          content: `
            <h2>La Reputación es tu Activo Más Frágil</h2>
            <p>En el Nivel 5 tienes presencia suficiente para que una crisis de reputación sea un riesgo real. <strong>Una crisis manejada mal puede destruir años de construcción en 48 horas.</strong> Una crisis manejada bien puede fortalecer tu marca.</p>

            <h2>Sistema de Detección Temprana</h2>
            <table class="data-table">
              <thead>
                <tr><th>Herramienta</th><th>Qué monitorea</th><th>Frecuencia</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Google Alerts</strong></td><td>Menciones de tu marca en internet</td><td>En tiempo real (email)</td></tr>
                <tr><td><strong>Metricool</strong></td><td>Menciones y hashtags en redes sociales</td><td>Diario</td></tr>
                <tr><td><strong>Análisis de sentimiento</strong></td><td>Porcentaje de comentarios negativos</td><td>Semanal</td></tr>
              </tbody>
            </table>

            <h2>Umbral de Crisis</h2>
            <p>Si en una semana los comentarios negativos superan el <strong>15%</strong>, es señal de crisis emergente. Acciona inmediatamente:</p>
            <ol>
              <li>Revisa la causa raíz (¿producto defectuoso? ¿servicio fallido? ¿malentendido?)</li>
              <li>No borres comentarios negativos (a menos que sean spam o violencia)</li>
              <li>Responde públicamente con empatía, no defensiva</li>
              <li>Mueve la conversación a privado para resolver</li>
              <li>Documenta todo</li>
            </ol>

            <h2>Prompt de Respuesta a Crisis</h2>
            <div class="prompt-block">
              <code>Estoy recibiendo comentarios negativos en mis redes sobre [describe el problema]. Estos son los 10 comentarios más representativos: [pégalos]. Ayúdame a: 1) Entender la causa raíz del problema según lo que dicen, 2) Redactar una respuesta pública empática y honesta que no sea defensiva, 3) Diseñar un plan de 7 días para recuperar la confianza de mi audiencia.</code>
            </div>

            <h2>Plan de 7 Días para Recuperar Confianza</h2>
            <table class="data-table">
              <thead>
                <tr><th>Día</th><th>Acción</th></tr>
              </thead>
              <tbody>
                <tr><td>1</td><td>Respuesta pública empática + reconocimiento del problema</td></tr>
                <tr><td>2</td><td>Comunicación privada con afectados directos</td></tr>
                <tr><td>3</td><td>Anuncio de medidas correctivas concretas</td></tr>
                <tr><td>4</td><td>Contenido de valor relacionado (no promocional)</td></tr>
                <tr><td>5</td><td>Testimonio o caso de éxito reciente</td></tr>
                <tr><td>6</td><td>Encuesta o feedback directo de la comunidad</td></tr>
                <tr><td>7</td><td>Informe de progreso: "Esto es lo que hemos mejorado"</td></tr>
              </tbody>
            </table>

            <div class="info-box warning">
              <div class="info-box-title">⚠️ Sistema de Verificación: Nivel 20</div>
              <p><strong>Verificación de respuestas generadas por IA:</strong> ChatGPT puede redactar respuestas que suenan empáticas pero genéricas. <strong>Personaliza siempre la respuesta con detalles específicos de tu situación.</strong> Una respuesta genérica en una crisis se percibe como falsa y empeora el problema. La empatía real requiere contexto humano.</p>
            </div>

            <h2>Analogía: El Incendio en el Restaurante</h2>
            <p>Imagina que hay un incendio en tu restaurante. La detección temprana (alarma de humo) te avisa cuando aún es controlable. Si ignoras la alarma, el fuego se extiende. Si respondes con agua (respuesta empática) y evacuas a los clientes (transparencia), <strong>puedes reconstruir.</strong> Si respondes diciendo "el fuego no es tan grande" (defensiva), pierdes toda credibilidad.</p>
          `,
          exercise: {
            title: 'Ejercicio: Configura tu Sistema de Alertas',
            steps: [
              'Crea Google Alert para el nombre exacto de tu marca.',
              'Configura Metricool para monitorear menciones de tu marca.',
              'Escribe el prompt de respuesta a crisis y guárdalo en Notion.',
              'Simula una crisis menor: pide a 3 amigos que dejen un comentario "negativo" de prueba.',
              'Usa el prompt con ChatGPT para redactar tu respuesta.',
              'Personaliza la respuesta con detalles reales de tu negocio.',
              'Documenta el plan de 7 días en un documento de emergencia.',
              'Borra los comentarios de prueba y agradece a tus amigos.'
            ]
          },
          checklist: [
            'Google Alert configurado para nombre de marca',
            'Metricool monitoreando menciones',
            'Prompt de respuesta a crisis guardado',
            'Simulación de crisis menor realizada',
            'Respuesta personalizada redactada con ChatGPT',
            'Plan de 7 días documentado',
            'Documento de emergencia accesible',
            'Verifiqué que la respuesta no sea genérica'
          ],
          quiz: [
            {
              question: '¿Cuál es el umbral de crisis de reputación?',
              options: [
                '5% comentarios negativos',
                '15% comentarios negativos en una semana',
                '50% comentarios negativos',
                '100% comentarios negativos'
              ],
              correct: 1
            },
            {
              question: '¿Qué NO debes hacer en una crisis de reputación?',
              options: [
                'Responder con empatía',
                'Borrar comentarios negativos legítimos',
                'Mover la conversación a privado',
                'Documentar todo'
              ],
              correct: 1
            },
            {
              question: '¿Por qué personalizar la respuesta generada por IA en una crisis?',
              options: [
                'Porque es obligatorio',
                'Porque una respuesta genérica se percibe como falsa',
                'Porque cuesta menos',
                'Porque es más rápido'
              ],
              correct: 1
            }
          ],
          result: 'Sistema de detección temprana activo (Google Alerts + Metricool), prompt de crisis personalizado y plan de 7 días documentado.',
          skill: 'strategy',
          xp: 50
        },
        {
          id: '5.4',
          title: 'Sistema de 90 Días y Escalabilidad',
          duration: '30 min',
          difficulty: 'Avanzado',
          tools: ['Notion', 'Looker Studio', 'ChatGPT', 'HubSpot'],
          objective: 'Crear plan de 90 días con revisión semanal y métrica de control.',
          content: `
            <h2>El Plan que Separa los Aficionados de los Profesionales</h2>
            <p>Una estrategia de 90 días sin revisión semanal es un plan de fracaso. <strong>El marketing digital no es "configurar y olvidar": es un sistema de hipótesis y aprendizaje continuo.</strong> La IA acelera la ejecución, pero la inteligencia estratégica sigue siendo humana.</p>

            <h2>Las 5 Preguntas de Revisión del Primer Mes</h2>
            <ol>
              <li><strong>¿Cuántos seguidores nuevos gané? ¿A qué costo (tiempo/dinero)?</strong></li>
              <li><strong>¿Cuál fue mi engagement rate promedio?</strong> (Meta: >5% para cuentas pequeñas)</li>
              <li><strong>¿Cuántos suscriptores de email tengo? ¿Cuál es la tasa de apertura?</strong></li>
              <li><strong>¿Cuánto gasté en Meta Ads y cuántos leads o ventas generé?</strong></li>
              <li><strong>¿Qué tipo de contenido generó más comentarios, guardados o clics?</strong></li>
            </ol>

            <h2>La Métrica de Control: Costo por Lead Calificado</h2>
            <p>No seguidores. No likes. <strong>Costo por lead calificado.</strong> Si alguien descarga tu recurso, entra a tu lista de email, y abre tus mensajes, ese es un lead real. Todo lo demás es preparación para ese momento.</p>

            <table class="data-table">
              <thead>
                <tr><th>Etapa</th><th>Definición de lead calificado</th><th>Meta COP</th></tr>
              </thead>
              <tbody>
                <tr><td>Lead frío</td><td>Descargó recurso gratuito</td><td><$10,000 COP</td></tr>
                <tr><td>Lead tibio</td><td>Abrió 3+ emails y visitó página de precios</td><td><$25,000 COP</td></tr>
                <tr><td>Lead caliente</td><td>Solicitó demo, llamada o agregó al carrito</td><td><$50,000 COP</td></tr>
                <tr><td>Cliente</td><td>Compró</td><td>CPA < 30% del valor de venta</td></tr>
              </tbody>
            </table>

            <h2>Plantilla de Plan de 90 Días</h2>
            <div class="prompt-block">
              <code>Crea un plan de 90 días para [tu negocio] con los 4 pilares de marketing digital. Incluye: objetivos mensuales, acciones semanales, métricas de control, presupuesto mensual en COP, y puntos de revisión. El plan debe ser realista para una persona trabajando 10 horas semanales en marketing.</code>
            </div>

            <h2>Rutina Semanal de Revisión (30 minutos)</h2>
            <table class="data-table">
              <thead>
                <tr><th>Día</th><th>Tiempo</th><th>Acción</th></tr>
              </thead>
              <tbody>
                <tr><td>Lunes</td><td>10 min</td><td>Revisar métricas de fin de semana (Metricool)</td></tr>
                <tr><td>Miércoles</td><td>10 min</td><td>Revisar avance de contenido programado</td></tr>
                <tr><td>Viernes</td><td>30 min</td><td>Informe semanal completo + decisión de ajustes</td></tr>
              </tbody>
            </table>

            <h2>Escalabilidad: De Freelancer a Agencia</h2>
            <p>Si tu sistema funciona para tu proyecto, puede funcionar para clientes:</p>
            <ul>
              <li><strong>Documenta todo:</strong> Cada proceso debe estar en Notion con pasos claros</li>
              <li><strong>Crea plantillas:</strong> Prompts, dashboards, flujos de email reutilizables</li>
              <li><strong>Automatiza reportes:</strong> Looker Studio + Zapier = informes automáticos para clientes</li>
              <li><strong>Contrata primero un VA:</strong> Un asistente virtual maneja programación, reportes y soporte</li>
              <li><strong>Escalabilidad técnica:</strong> Usa Google Tag Manager para gestionar píxeles de múltiples clientes</li>
            </ul>

            <div class="info-box warning">
              <div class="info-box-title">⚠️ Sistema de Verificación: Nivel 21 (Final)</div>
              <p><strong>Verificación de planes generados por IA:</strong> Un plan de 90 días generado por ChatGPT puede ser ambicioso o poco realista para tu contexto específico. <strong>Ajusta siempre el plan con tu realidad:</strong> horas disponibles, presupuesto real, equipo actual. La IA propone; tú validas. Un plan imposible de ejecutar es peor que no tener plan.</p>
            </div>

            <h2>Analogía: El Autopiloto</h2>
            <p>Es como pasar de conducir un auto a operar un autopilot. Tú pones el destino (el objetivo de 90 días), la IA maneja (ejecuta tareas repetitivas), pero <strong>tú sigues siendo el piloto que decide si desviarse por turbulencia o cambiar de ruta.</strong> Nunca delegues el juicio estratégico final a una máquina.</p>

            <h2>Mapa de Hitos Completo del Curso</h2>
            <table class="data-table">
              <thead>
                <tr><th>Nivel</th><th>Hito</th><th>¿Lo lograste?</th></tr>
              </thead>
              <tbody>
                <tr><td>Nivel 1</td><td>3 posts con IA + buyer persona documentado</td><td>${userState.completedLessons.includes('1.3') ? '✅' : '⬜'}</td></tr>
                <tr><td>Nivel 2</td><td>8 contenidos en 2 semanas + 500 seguidores + engagement >4%</td><td>${userState.completedLessons.includes('2.5') ? '✅' : '⬜'}</td></tr>
                <tr><td>Nivel 3</td><td>1 ciclo A/B testing completo + pixel instalado + ROAS documentado</td><td>${userState.completedLessons.includes('3.5') ? '✅' : '⬜'}</td></tr>
                <tr><td>Nivel 4</td><td>3 flujos de email activos + conversión >3% + dashboard Looker Studio</td><td>${userState.completedLessons.includes('4.5') ? '✅' : '⬜'}</td></tr>
                <tr><td>Nivel 5</td><td>Estrategia autopredictiva + CRM integrado + detección temprana de crisis</td><td>${userState.completedLessons.includes('5.4') ? '✅' : '⬜'}</td></tr>
              </tbody>
            </table>
          `,
          exercise: {
            title: 'Ejercicio Final: Crea tu Plan de 90 Días',
            steps: [
              'Ejecuta el prompt de plan de 90 días con ChatGPT.',
              'Revisa cada mes y ajusta según tus horas reales disponibles.',
              'Define tu métrica de control: Costo por lead calificado.',
              'Calcula tu presupuesto mensual realista en COP.',
              'Programa alarmas recurrentes: Lunes (métricas), Viernes (informe).',
              'Crea documento maestro en Notion: "Plan Estratégico 90D - [Tu Negocio]".',
              'Comparte el plan con alguien que te haga accountable (mentor, socio, comunidad).',
              'Revisa y ajusta cada 30 días.'
            ]
          },
          checklist: [
            'Plan de 90 días generado con ChatGPT',
            'Ajustado a horas reales disponibles',
            'Métrica de control definida: Costo por lead calificado',
            'Presupuesto mensual realista en COP calculado',
            'Alarmas recurrentes programadas (Lunes y Viernes)',
            'Documento maestro creado en Notion',
            'Persona de accountability identificada',
            'Revisión mensual calendarizada'
          ],
          quiz: [
            {
              question: '¿Cuál es la métrica de control de los 90 días?',
              options: [
                'Seguidores en Instagram',
                'Costo por lead calificado',
                'Likes en Facebook',
                'Número de posts'
              ],
              correct: 1
            },
            {
              question: '¿Con qué frecuencia se debe revisar un plan de 90 días?',
              options: [
                'Nunca',
                'Semanalmente (viernes) y ajustes mensuales',
                'Solo al final de los 90 días',
                'Cada año'
              ],
              correct: 1
            },
            {
              question: '¿Qué separa a los aficionados de los profesionales en marketing digital?',
              options: [
                'Tener más herramientas',
                'Revisión semanal y aprendizaje continuo',
                'Gastar más en ads',
                'Tener más seguidores'
              ],
              correct: 1
            }
          ],
          result: 'Plan estratégico de 90 días documentado, con métrica de control, presupuesto COP, sistema de revisión semanal y persona de accountability.',
          skill: 'strategy',
          xp: 50
        }
      ]
    }
  ]
};

// ============================================
// ESTADO DEL USUARIO (LocalStorage)
// ============================================
let userState = {
  xp: 0,
  level: 1,
  streak: 0,
  lastActivity: null,
  completedLessons: [],
  completedQuizzes: [],
  unlockedBadges: [],
  checklistProgress: {},
  quizScores: {},
  skillsProgress: {},
  currentView: 'dashboard',
  currentLesson: null
};

// ============================================
// FUNCIONES DE STORAGE
// ============================================
function loadState() {
  try {
    const saved = localStorage.getItem('cmc_state');
    if (saved) {
      const parsed = JSON.parse(saved);
      userState = { ...userState, ...parsed };
      updateStreak();
    }
  } catch (e) {
    console.error('Error loading state:', e);
  }
}

function saveState() {
  try {
    localStorage.setItem('cmc_state', JSON.stringify(userState));
  } catch (e) {
    console.error('Error saving state:', e);
  }
}

function updateStreak() {
  const today = new Date().toDateString();
  const last = userState.lastActivity ? new Date(userState.lastActivity).toDateString() : null;

  if (!last) {
    userState.streak = 1;
  } else if (last === today) {
    // Same day, no change
  } else {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    if (last === yesterday.toDateString()) {
      userState.streak += 1;
      if (userState.streak === 7) addXP(CONFIG.xpStreak7, '🔥 Streak de 7 días');
      if (userState.streak === 30) addXP(CONFIG.xpStreak30, '🔥 Streak de 30 días');
    } else {
      userState.streak = 1;
    }
  }

  userState.lastActivity = new Date().toISOString();
  saveState();
}

// ============================================
// GAMIFICACIÓN - XP Y LOGROS
// ============================================
function addXP(amount, reason) {
  userState.xp += amount;
  showToast('XP Ganado', reason, amount);
  saveState();
  updateHeaderStats();
  updateDashboard();
  checkBadges();
}

function checkBadges() {
  const lessons = getAllLessons();
  const completed = userState.completedLessons.length;

  const conditions = {
    'first_post': completed >= 1,
    'buyer_persona': userState.completedLessons.includes('1.2'),
    'visual_creator': userState.completedLessons.includes('2.2'),
    'reel_master': userState.completedLessons.includes('2.3'),
    'data_driven': userState.completedLessons.includes('2.4') && userState.completedLessons.includes('2.5'),
    'smart_investor': userState.completedLessons.includes('3.1'),
    'scientist': userState.completedLessons.includes('3.4'),
    'automator': userState.completedLessons.includes('4.1'),
    'indexed': userState.completedLessons.includes('4.3'),
    'command_center': userState.completedLessons.includes('4.5'),
    'neural_strategist': userState.completedLessons.includes('5.1'),
    'pareto_master': completed >= 23
  };

  for (const [badgeId, condition] of Object.entries(conditions)) {
    if (condition && !userState.unlockedBadges.includes(badgeId)) {
      userState.unlockedBadges.push(badgeId);
      const badge = BADGES.find(b => b.id === badgeId);
      showToast('🏆 Insignia Desbloqueada', badge.name, 0);
      triggerConfetti();
      saveState();
    }
  }
}

function triggerConfetti() {
  const container = document.createElement('div');
  container.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:3000;';

  for (let i = 0; i < 50; i++) {
    const piece = document.createElement('div');
    piece.style.cssText = `
      position:absolute;
      left:${Math.random() * 100}%;
      top:-10px;
      width:${8 + Math.random() * 8}px;
      height:${8 + Math.random() * 8}px;
      background: ${['#D4AF37', '#00E5C9', '#FF6B8A', '#B388FF', '#00E676'][Math.floor(Math.random() * 5)]};
      animation: confetti-fall ${2 + Math.random() * 3}s ease-out forwards;
      animation-delay: ${Math.random() * 2}s;
    `;
    container.appendChild(piece);
  }

  document.body.appendChild(container);
  setTimeout(() => container.remove(), 5000);
}

function showToast(title, message, xp) {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <div class="toast-icon">${xp > 0 ? '⭐' : '🎉'}</div>
    <div class="toast-content">
      <div class="toast-title">${title}</div>
      <div class="toast-message">${message}</div>
    </div>
    ${xp > 0 ? `<div class="toast-xp">+${xp} XP</div>` : ''}
  `;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 4000);
}

// ============================================
// NAVEGACIÓN Y RENDERIZADO
// ============================================
function getAllLessons() {
  const lessons = [];
  COURSE_DATA.levels.forEach(level => {
    level.lessons.forEach(lesson => {
      lessons.push({ ...lesson, levelId: level.id, levelName: level.name });
    });
  });
  return lessons;
}

function getLessonById(id) {
  return getAllLessons().find(l => l.id === id);
}

function getLevelById(id) {
  return COURSE_DATA.levels.find(l => l.id === id);
}

function isLevelUnlocked(levelId) {
  if (levelId === 1) return true;
  const prevLevel = getLevelById(levelId - 1);
  if (!prevLevel) return false;
  const prevLessons = prevLevel.lessons.map(l => l.id);
  return prevLessons.every(id => userState.completedLessons.includes(id));
}

function isLessonUnlocked(lessonId) {
  const lesson = getLessonById(lessonId);
  if (!lesson) return false;
  if (lesson.levelId === 1) return true;
  return isLevelUnlocked(lesson.levelId);
}

function getLevelProgress(levelId) {
  const level = getLevelById(levelId);
  if (!level) return 0;
  const completed = level.lessons.filter(l => userState.completedLessons.includes(l.id)).length;
  return Math.round((completed / level.lessons.length) * 100);
}

function getTotalProgress() {
  const total = getAllLessons().length;
  const completed = userState.completedLessons.length;
  return Math.round((completed / total) * 100);
}

function updateHeaderStats() {
  document.getElementById('headerXP').textContent = userState.xp.toLocaleString("es-CO");
  document.getElementById('headerLevel').textContent = userState.level;
  document.getElementById('headerStreak').textContent = userState.streak;
}

function renderSidebar() {
  const nav = document.getElementById('navLevels');
  nav.innerHTML = '';

  COURSE_DATA.levels.forEach(level => {
    const unlocked = isLevelUnlocked(level.id);
    const completed = getLevelProgress(level.id) === 100;
    const active = userState.currentLesson && getLessonById(userState.currentLesson)?.levelId === level.id;

    const levelDiv = document.createElement('div');
    levelDiv.className = `level-item ${active ? 'active' : ''} ${completed ? 'completed' : ''} ${!unlocked ? 'locked' : ''}`;

    let iconClass = 'locked';
    if (completed) iconClass = 'completed';
    else if (unlocked) iconClass = 'unlocked';

    const progress = getLevelProgress(level.id);

    levelDiv.innerHTML = `
      <div class="level-header" onclick="toggleLevel(${level.id})">
        <div class="level-icon ${iconClass}">
          ${completed ? '✓' : unlocked ? level.icon : '🔒'}
        </div>
        <div class="level-info">
          <span class="level-name">Nivel ${level.id}: ${level.name}</span>
          <div class="level-meta">
            <span>${level.lessons.length} lecciones</span>
            <span>•</span>
            <span>${progress}%</span>
          </div>
          <div class="level-progress-bar">
            <div class="level-progress-fill" style="width: ${progress}%"></div>
          </div>
        </div>
      </div>
      <div class="lessons-list" id="level-lessons-${level.id}" style="display: ${active ? 'flex' : 'none'}">
        ${level.lessons.map(lesson => {
          const lessonUnlocked = isLessonUnlocked(lesson.id);
          const lessonCompleted = userState.completedLessons.includes(lesson.id);
          const isActive = userState.currentLesson === lesson.id;
          return `
            <div class="lesson-nav-item ${isActive ? 'active' : ''} ${lessonCompleted ? 'completed' : ''} ${!lessonUnlocked ? 'locked' : ''}"
                 onclick="${lessonUnlocked ? `openLesson('${lesson.id}')` : ''}">
              ${lesson.id} ${lesson.title}
            </div>
          `;
        }).join('')}
      </div>
    `;

    nav.appendChild(levelDiv);
  });
}

function toggleLevel(levelId) {
  const list = document.getElementById(`level-lessons-${levelId}`);
  if (list) {
    list.style.display = list.style.display === 'none' ? 'flex' : 'none';
  }
}

function showDashboard() {
  userState.currentView = 'dashboard';
  userState.currentLesson = null;
  saveState();

  document.getElementById('dashboardView').style.display = 'block';
  document.getElementById('lessonView').style.display = 'none';
  document.getElementById('levelLockModal').style.display = 'none';

  updateDashboard();
  renderSidebar();
}

function updateDashboard() {
  const progress = getTotalProgress();
  document.getElementById('dashProgress').textContent = progress + '%';
  document.getElementById('dashXP').textContent = userState.xp.toLocaleString("es-CO");
  document.getElementById('dashLessons').textContent = `${userState.completedLessons.length}/${CONFIG.totalLessons}`;
  document.getElementById('dashBadges').textContent = `${userState.unlockedBadges.length}/${BADGES.length}`;

  document.getElementById('mainProgressBar').style.width = progress + '%';
  document.getElementById('progressText').textContent = `${progress}% completado`;

  // Skills
  const skillsGrid = document.getElementById('skillsGrid');
  skillsGrid.innerHTML = SKILLS.map(skill => {
    const progress = userState.skillsProgress[skill.id] || 0;
    return `
      <div class="skill-item">
        <div class="skill-icon">${skill.icon}</div>
        <div class="skill-info">
          <div class="skill-name">${skill.name}</div>
          <div class="skill-bar">
            <div class="skill-bar-fill" style="width: ${progress}%"></div>
          </div>
        </div>
      </div>
    `;
  }).join('');

  // Badges
  const badgesGrid = document.getElementById('badgesGrid');
  badgesGrid.innerHTML = BADGES.map(badge => {
    const unlocked = userState.unlockedBadges.includes(badge.id);
    return `
      <div class="badge-item ${unlocked ? 'unlocked' : 'locked'}">
        <div class="badge-icon">${badge.icon}</div>
        <div class="badge-name">${badge.name}</div>
        <div class="badge-desc">${badge.desc}</div>
      </div>
    `;
  }).join('');

  // Next milestone
  const nextMilestone = document.getElementById('nextMilestone');
  const allLessons = getAllLessons();
  const nextLesson = allLessons.find(l => !userState.completedLessons.includes(l.id));

  if (nextLesson) {
    const level = getLevelById(nextLesson.levelId);
    nextMilestone.innerHTML = `
      <div style="display: flex; align-items: center; gap: 1.5rem; padding: 1.5rem; background: var(--bg-card); border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
        <div style="font-size: 3rem;">${level.icon}</div>
        <div>
          <div style="font-weight: 700; color: var(--text-primary); margin-bottom: 0.5rem;">${nextLesson.title}</div>
          <div style="color: var(--text-secondary); font-size: 0.9rem; margin-bottom: 0.75rem;">Nivel ${nextLesson.levelId}: ${level.name} • ${nextLesson.duration}</div>
          <button class="btn btn-primary" onclick="openLesson('${nextLesson.id}')">
            <i class="fas fa-play"></i> Continuar Aprendizaje
          </button>
        </div>
      </div>
    `;
  } else {
    nextMilestone.innerHTML = `
      <div style="text-align: center; padding: 2rem;">
        <div style="font-size: 3rem; margin-bottom: 1rem;">🎉</div>
        <h3 style="color: var(--accent-gold); margin-bottom: 0.5rem;">¡Curso Completado!</h3>
        <p style="color: var(--text-secondary);">Has dominado el sistema de marketing digital con IA.</p>
      </div>
    `;
  }
}

function openLesson(lessonId) {
  const lesson = getLessonById(lessonId);
  if (!lesson) return;

  if (!isLessonUnlocked(lessonId)) {
    document.getElementById('levelLockModal').style.display = 'flex';
    return;
  }

  userState.currentView = 'lesson';
  userState.currentLesson = lessonId;
  saveState();

  document.getElementById('dashboardView').style.display = 'none';
  document.getElementById('lessonView').style.display = 'block';
  document.getElementById('levelLockModal').style.display = 'none';

  // Breadcrumb
  document.getElementById('breadcrumbLevel').textContent = `Nivel ${lesson.levelId}: ${lesson.levelName}`;
  document.getElementById('breadcrumbLesson').textContent = `${lesson.id} ${lesson.title}`;

  // Header
  document.getElementById('lessonTitle').textContent = `${lesson.id} ${lesson.title}`;
  document.getElementById('lessonDuration').textContent = lesson.duration;
  document.getElementById('lessonDifficulty').textContent = lesson.difficulty;
  document.getElementById('lessonTools').textContent = lesson.tools.join(', ');

  // Content
  document.getElementById('lessonContent').innerHTML = lesson.content;

  // Exercise
  if (lesson.exercise) {
    const exerciseHTML = `
      <div class="exercise-box">
        <h3><i class="fas fa-dumbbell"></i> ${lesson.exercise.title}</h3>
        <p style="color: var(--text-secondary); margin-bottom: 1rem;">Completa estos pasos antes de continuar. Tiempo estimado: ${lesson.duration}.</p>
        <ol class="exercise-steps">
          ${lesson.exercise.steps.map(step => `<li>${step}</li>`).join('')}
        </ol>
      </div>
    `;
    document.getElementById('lessonContent').innerHTML += exerciseHTML;
  }

  // Checklist
  if (lesson.checklist) {
    const checklistId = `checklist-${lesson.id}`;
    const savedChecks = userState.checklistProgress[lesson.id] || [];

    const checklistHTML = `
      <div class="exercise-box" style="border-color: var(--accent-gold);">
        <h3><i class="fas fa-check-square" style="color: var(--accent-gold);"></i> Checklist de Validación</h3>
        <p style="color: var(--text-secondary); margin-bottom: 1rem;">Marca cada ítem cuando lo completes. Todos deben estar marcados para desbloquear la siguiente lección.</p>
        <ul class="checklist" id="${checklistId}">
          ${lesson.checklist.map((item, idx) => `
            <li class="${savedChecks.includes(idx) ? 'checked' : ''}" onclick="toggleChecklistItem('${lesson.id}', ${idx})">
              <div class="checklist-checkbox">${savedChecks.includes(idx) ? '✓' : ''}</div>
              <span>${item}</span>
            </li>
          `).join('')}
        </ul>
      </div>
    `;
    document.getElementById('lessonContent').innerHTML += checklistHTML;
  }

  // Result
  if (lesson.result) {
    const resultHTML = `
      <div class="result-box">
        <h3><i class="fas fa-flag-checkered"></i> Resultado Esperado</h3>
        <p>${lesson.result}</p>
      </div>
    `;
    document.getElementById('lessonContent').innerHTML += resultHTML;
  }

  // Quiz
  if (lesson.quiz) {
    document.getElementById('quizContainer').style.display = 'block';
    const quizQuestions = document.getElementById('quizQuestions');
    quizQuestions.innerHTML = lesson.quiz.map((q, qIdx) => `
      <div class="quiz-question" data-question="${qIdx}">
        <div class="quiz-question-text">${qIdx + 1}. ${q.question}</div>
        <div class="quiz-options">
          ${q.options.map((opt, oIdx) => `
            <div class="quiz-option" onclick="selectQuizOption('${lesson.id}', ${qIdx}, ${oIdx}, ${q.correct})">
              <div class="quiz-option-marker">${String.fromCharCode(65 + oIdx)}</div>
              <span>${opt}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `).join('');

    document.getElementById('quizResult').style.display = 'none';
    document.getElementById('submitQuizBtn').style.display = 'inline-flex';
  } else {
    document.getElementById('quizContainer').style.display = 'none';
  }

  // Button state
  const btn = document.getElementById('markCompleteBtn');
  if (userState.completedLessons.includes(lessonId)) {
    btn.innerHTML = '<i class="fas fa-check-double"></i> Completada';
    btn.classList.remove('btn-primary');
    btn.classList.add('btn-success');
  } else {
    btn.innerHTML = '<i class="fas fa-check"></i> Marcar como Completada';
    btn.classList.remove('btn-success');
    btn.classList.add('btn-primary');
  }

  renderSidebar();
  window.scrollTo(0, 0);
}

function toggleChecklistItem(lessonId, itemIdx) {
  if (!userState.checklistProgress[lessonId]) {
    userState.checklistProgress[lessonId] = [];
  }

  const idx = userState.checklistProgress[lessonId].indexOf(itemIdx);
  if (idx > -1) {
    userState.checklistProgress[lessonId].splice(idx, 1);
  } else {
    userState.checklistProgress[lessonId].push(itemIdx);
  }

  saveState();
  openLesson(lessonId);
}

let currentQuizAnswers = {};

function selectQuizOption(lessonId, questionIdx, optionIdx, correctIdx) {
  if (!currentQuizAnswers[lessonId]) currentQuizAnswers[lessonId] = {};
  currentQuizAnswers[lessonId][questionIdx] = optionIdx;

  const questionDiv = document.querySelector(`[data-question="${questionIdx}"]`);
  const options = questionDiv.querySelectorAll('.quiz-option');

  options.forEach((opt, idx) => {
    opt.classList.remove('selected');
    if (idx === optionIdx) {
      opt.classList.add('selected');
    }
  });
}

function submitQuiz() {
  const lessonId = userState.currentLesson;
  const lesson = getLessonById(lessonId);
  if (!lesson || !lesson.quiz) return;

  const answers = currentQuizAnswers[lessonId] || {};
  let correct = 0;

  lesson.quiz.forEach((q, idx) => {
    const selected = answers[idx];
    const questionDiv = document.querySelector(`[data-question="${idx}"]`);
    const options = questionDiv.querySelectorAll('.quiz-option');

    options.forEach((opt, oIdx) => {
      opt.style.pointerEvents = 'none';
      if (oIdx === q.correct) {
        opt.classList.add('correct');
      } else if (oIdx === selected && selected !== q.correct) {
        opt.classList.add('incorrect');
      }
    });

    if (selected === q.correct) correct++;
  });

  const percentage = Math.round((correct / lesson.quiz.length) * 100);
  const passed = percentage >= CONFIG.quizPassRate;

  const resultDiv = document.getElementById('quizResult');
  resultDiv.style.display = 'block';
  resultDiv.innerHTML = `
    <div style="text-align: center; padding: 1.5rem; background: ${passed ? 'rgba(0, 230, 118, 0.1)' : 'rgba(255, 82, 82, 0.1)'}; border-radius: var(--radius-md); border: 1px solid ${passed ? 'var(--success)' : 'var(--error)'};">
      <div style="font-size: 2.5rem; margin-bottom: 0.5rem;">${passed ? '🎉' : '💪'}</div>
      <h3 style="color: ${passed ? 'var(--success)' : 'var(--error)'}; margin-bottom: 0.5rem;">
        ${passed ? '¡Excelente!' : 'Sigue practicando'}
      </h3>
      <p style="color: var(--text-secondary); margin-bottom: 1rem;">
        Obtuviste ${correct}/${lesson.quiz.length} correctas (${percentage}%)
      </p>
      ${passed ? `
        <p style="color: var(--success); font-weight: 600;">¡Quiz aprobado! +${CONFIG.xpPerQuiz} XP</p>
      ` : `
        <p style="color: var(--error);">Necesitas ${CONFIG.quizPassRate}% para aprobar. Revisa la lección e intenta de nuevo.</p>
        <button class="btn btn-secondary" onclick="resetQuiz('${lessonId}')" style="margin-top: 1rem;">
          <i class="fas fa-redo"></i> Intentar de Nuevo
        </button>
      `}
    </div>
  `;

  if (passed && !userState.completedQuizzes.includes(lessonId)) {
    userState.completedQuizzes.push(lessonId);
    let xp = CONFIG.xpPerQuiz;
    if (percentage === 100) {
      xp += CONFIG.xpPerQuizPerfect;
      showToast('⭐ Perfecto', 'Quiz 100% correcto', CONFIG.xpPerQuizPerfect);
    }
    addXP(xp, `Quiz aprobado: ${lesson.title}`);
    saveState();
  }

  document.getElementById('submitQuizBtn').style.display = 'none';
}

function resetQuiz(lessonId) {
  currentQuizAnswers[lessonId] = {};
  openLesson(lessonId);
}

function markLessonComplete() {
  const lessonId = userState.currentLesson;
  const lesson = getLessonById(lessonId);
  if (!lesson) return;

  if (userState.completedLessons.includes(lessonId)) {
    showToast('ℹ️ Info', 'Esta lección ya está completada', 0);
    return;
  }

  // Check if all checklist items are done
  const checklist = userState.checklistProgress[lessonId] || [];
  if (lesson.checklist && checklist.length < lesson.checklist.length) {
    showToast('⚠️ Atención', 'Completa todos los ítems del checklist primero', 0);
    return;
  }

  // Check if quiz is passed (if exists)
  if (lesson.quiz && !userState.completedQuizzes.includes(lessonId)) {
    showToast('⚠️ Atención', 'Aprueba el quiz primero', 0);
    return;
  }

  userState.completedLessons.push(lessonId);

  // Update skill progress
  if (lesson.skill) {
    const current = userState.skillsProgress[lesson.skill] || 0;
    userState.skillsProgress[lesson.skill] = Math.min(100, current + 10);
  }

  // Update level
  const levelProgress = getLevelProgress(lesson.levelId);
  if (levelProgress === 100 && userState.level < lesson.levelId + 1) {
    userState.level = lesson.levelId + 1;
    addXP(CONFIG.xpPerMilestone, `Nivel ${lesson.levelId} completado`);
  }

  addXP(CONFIG.xpPerLesson + CONFIG.xpPerExercise, `Lección completada: ${lesson.title}`);
  saveState();

  const btn = document.getElementById('markCompleteBtn');
  btn.innerHTML = '<i class="fas fa-check-double"></i> Completada';
  btn.classList.remove('btn-primary');
  btn.classList.add('btn-success');

  renderSidebar();
  checkBadges();
}

function closeLockModal() {
  document.getElementById('levelLockModal').style.display = 'none';
  showDashboard();
}

// ============================================
// MOBILE MENU
// ============================================
function initMobileMenu() {
  const toggle = document.getElementById('menuToggle');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('overlay');

  if (toggle && sidebar && overlay) {
    toggle.addEventListener('click', () => {
      sidebar.classList.toggle('open');
      overlay.classList.toggle('active');
    });

    overlay.addEventListener('click', () => {
      sidebar.classList.remove('open');
      overlay.classList.remove('active');
    });
  }
}

// ============================================
// INICIALIZACIÓN
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  loadState();
  updateHeaderStats();
  renderSidebar();

  if (userState.currentView === 'lesson' && userState.currentLesson) {
    openLesson(userState.currentLesson);
  } else {
    updateDashboard();
  }

  initMobileMenu();
});
