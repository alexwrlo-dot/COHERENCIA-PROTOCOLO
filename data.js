/**
 * COHERENCIA PRO — Base de Conocimiento Clínico Integral
 * Basado en la Metodología de Terapia de Coherencia y Reconsolidación Terapéutica
 * (Bruce Ecker, Laurel Hulley y Robin Ticic)
 */

window.COHERENCE_DATA = {
  prtSteps: [
    {
      code: "A",
      group: "Acceso",
      title: "Identificación del Síntoma",
      subtitle: "Qué ocurre exactamente y cuándo se activa",
      summary: "Clarificar conductas, emociones, pensamientos o somatizaciones y sus detonantes específicos en una escena reciente concreta. Evitar etiquetas borrosas.",
      relatedCards: ["01", "03", "05"]
    },
    {
      code: "B",
      group: "Acceso",
      title: "Descubrimiento e Integración de la PSP",
      subtitle: "Recuperar y habitar la verdad emocional pro-síntoma",
      summary: "Llevar el esquema emocional implícito (problema urgente + síntoma como solución o subproducto necesario) a la conciencia explícita, sentida y cotidiana.",
      relatedCards: ["04", "06", "07", "08", "09", "14", "15", "16", "17", "18", "19"]
    },
    {
      code: "C",
      group: "Acceso",
      title: "Conocimiento Desconfirmante",
      subtitle: "Encontrar o crear un saber vivo incompatible con B",
      summary: "Localizar en el conocimiento existente o en una experiencia nueva una vivencia incuestionablemente real que contradiga de raíz las reglas del esquema B.",
      relatedCards: ["21", "22", "23", "24"]
    },
    {
      code: "1",
      group: "Borrado (~5h)",
      title: "Reactivación del Esquema B",
      subtitle: "Evocar vívidamente la posición pro-síntoma",
      summary: "Activar afectiva y subjetivamente el constructo pro-síntoma destinatario en el campo de atención presente.",
      relatedCards: ["06", "25"]
    },
    {
      code: "2",
      group: "Borrado (~5h)",
      title: "Discordancia / Error de Predicción",
      subtitle: "Co-presencia simultánea de B y C",
      summary: "Introducir el conocimiento contrario (C) junto a (B) en el mismo campo de conciencia para desbloquear la codificación sináptica de la memoria implícita.",
      relatedCards: ["25"]
    },
    {
      code: "3",
      group: "Borrado (~5h)",
      title: "Repeticiones de Yuxtaposición",
      subtitle: "Consolidar la anulación con empatía equitativa",
      summary: "Guiar unas 3 repeticiones empáticas de la vivencia simultánea (B ↔ C) durante la sesión y sostenerla con tarjeta contextual entre sesiones.",
      relatedCards: ["25", "19"]
    },
    {
      code: "V",
      group: "Verificación",
      title: "Verificación Transformacional",
      subtitle: "Comprobar los 3 marcadores de borrado real",
      summary: "Verificar: 1) Ausencia de reactivación emocional ante antiguos detonantes; 2) Cese completo del síntoma; 3) Permanencia sin esfuerzo ni medidas preventivas.",
      relatedCards: ["26"]
    }
  ],

  clinicalNotes: [
    {
      id: "nota-1",
      badge: "NOTA CLÍNICA 1",
      title: "Cómo mantener un enfoque continuo pro-síntoma en sesión",
      tag: "Guía del Terapeuta",
      points: [
        {
          heading: "1. La premisa de coherencia",
          body: "El síntoma ocurre exclusivamente porque es imperiosamente necesario según al menos un aprendizaje emocional adaptativo no consciente (posición pro-síntoma o PSP) para evitar un sufrimiento mayor o resolver un dilema existencial. Cuando el esquema se disuelve, el síntoma cesa sin esfuerzo."
        },
        {
          heading: "2. Abstención total del reflejo contrarrestante",
          body: "No digas ni hagas nada diseñado para combatir, regular, refutar, calmar o prevenir el síntoma, y nunca interpretes ni expliques la posición pro-síntoma desde afuera. Contrarrestar vuelve a empujar el esquema hacia un estado implícito disociado fuera del alcance transformacional."
        },
        {
          heading: "3. Concreción inicial (el qué y el cuándo)",
          body: "Empatiza brevemente con el sufrimiento antisíntoma (ASP) del cliente, pero no sigas el enfoque allí. Pide siempre un ejemplo reciente concreto hasta tener total claridad de qué ocurre exactamente y en qué fracción de segundo se activa."
        },
        {
          heading: "4. Criterio para elegir el siguiente paso (minutos 15 a 50)",
          body: "Elige Descubrimiento cuando el material aún no es perturbador y todavía desconoces el propósito específico (3.er orden) del esquema. Elige Integración en cuanto emerja un significado pro-síntoma relevante, tenga carga emocional que requiera estabilización o revele los dos sufrimientos."
        },
        {
          heading: "5. La resistencia como aliada coherente",
          body: "Si el cliente se bloquea, se queda en blanco, cambia de tema o evita sentir, trata temporalmente esa resistencia como el síntoma actual, bríndale empatía de coherencia e indaga: «¿De qué peligro o malestar te está cuidando no entrar ahí en este momento?»"
        },
        {
          heading: "6. Pivote hacia la agencia y cierre obligatorio",
          body: "Guía a «conectar hacia arriba» para que el síntoma pase de sentirse involuntario a reconocerse como una estrategia propia («músculo voluntario»). Reserva siempre los últimos 10 minutos para co-crear la tarjeta de integración en lenguaje límbico."
        }
      ]
    },
    {
      id: "nota-2",
      badge: "NOTA CLÍNICA 2",
      title: "Mapa del Proceso de Reconsolidación Terapéutica (PRT)",
      tag: "Ruta de 7 Pasos",
      points: [
        {
          heading: "I. Secuencia de Acceso (Preparación clínica: Pasos A – B – C)",
          body: "• Paso A (Identificación): Clarificar conductas, emociones, pensamientos o somatizaciones y sus detonantes específicos en un incidente reciente.\n• Paso B (Descubrimiento e Integración): Llevar el esquema implícito que requiere el síntoma (problema temido + solución necesaria) a la conciencia explícita y cotidiana.\n• Paso C (Conocimiento Desconfirmante): Encontrar o crear una vivencia incuestionablemente real para el cliente que sea radicalmente incompatible con B."
        },
        {
          heading: "II. Secuencia de Transformación o Borrado (Ventana ~5 horas: Pasos 1 – 2 – 3)",
          body: "• Paso 1 (Reactivación): Evocar y sentir vívidamente el esquema pro-síntoma destinatario (B).\n• Paso 2 (Discordancia / Error de predicción): Activar al mismo tiempo el conocimiento contradictorio (C) junto a (B) en el mismo campo de conciencia para desbloquear las sinapsis.\n• Paso 3 (Repeticiones): Guiar unas 3 repeticiones empáticas de la vivencia simultánea (B ↔ C) en sesión y con tarjeta contextual entre sesiones."
        },
        {
          heading: "III. Fase de Verificación (Paso V)",
          body: "Comprobar la persistencia de los tres marcadores objetivos: 1) No reactivación emocional del viejo esquema ante antiguos detonantes; 2) Cese completo del síntoma; 3) Permanencia natural sin esfuerzo ni estrategias de control."
        }
      ]
    },
    {
      id: "nota-3",
      badge: "NOTA CLÍNICA 3",
      title: "Pautas de Verbalización de Verdades Emocionales y Lenguaje Límbico",
      tag: "Lenguaje Límbico y Tareas",
      points: [
        {
          heading: "1. Reglas del lenguaje límbico",
          body: "Redactar siempre en primera persona («yo», «mi», «tú»), en tiempo presente, con palabras sencillas, directas, viscerales y libres de jerga psicológica o distancia analítica. El cliente no habla acerca del esquema, sino desde y en el esquema."
        },
        {
          heading: "2. Estructura completa de la verbalización",
          body: "Debe capturar con nitidez tanto el sufrimiento urgente que se busca evitar (el problema percibido) como por qué el síntoma es la única vía segura o el costo inevitable para lograrlo (la solución táctica), uniendo ambos en síntesis pro/anti."
        },
        {
          heading: "3. Salvoconducto para la mente consciente",
          body: "Si la personalidad consciente (ASP) rechaza admitir la posición pro-síntoma por sentir que la aprueba, invítala a encabezar la frase con: «Odio admitirlo, pero una parte de mí siente que...»"
        },
        {
          heading: "4. Los tres lemas de integración",
          body: "a) El ritmo lo marcan las capacidades de tolerancia del cliente, nunca las prisas del terapeuta;\nb) Empatizar, validar y honrar la PSP («empatía de coherencia»);\nc) «Una vez que llegues a la verdad emocional del síntoma, quédate ahí. Monta la tienda. Acampa justo ahí» (salvo en flashback traumático puro)."
        },
        {
          heading: "5. Ejemplos de Fraseo Límbico Efectivo vs. Ineficaz",
          body: "✓ EFECTIVO: «Odio sentirme tan vacía, como un vegetal, pero si tengo cualquier logro ¡mamá se llevará todo el crédito! ¡Eso es aún peor! ¡Tengo que quedarme en blanco!»\n✗ INEFICAZ: «Es más importante estar vacía que tener algo por lo que mamá se atribuya el mérito.»\n\n✓ EFECTIVO: «Estar así de deprimida se siente horrible, pero si me perdonara tendría que seguir adelante sin Billy. De ninguna manera. Billy, no soporto dejarte ir.»\n✗ INEFICAZ: «Prefiero seguir deprimida para no avanzar sin mi hijo. Elijo no perdonarme.»"
        }
      ]
    }
  ],

  operationalCards: [
    {
      num: "01",
      title: "Identificación concreta del síntoma",
      phase: "inicio",
      phaseLabel: "Paso A • Inicio",
      consigna: "«Cuéntame un ejemplo reciente muy concreto en que ocurrió el problema. ¿Qué sentiste, pensaste o hiciste exactamente y en qué momento empezó?»",
      action: "No avanzar hasta ver clara la escena concreta (el qué y el cuándo). Si el cliente usa abstracciones («ansiedad», «ira», «baja autoestima»), rebobina la película hasta la fracción de segundo previa al estallido del síntoma.",
      tags: ["inicio", "paso a", "concrecion", "escena", "detonante"]
    },
    {
      num: "02",
      title: "Brújula de orientación del terapeuta",
      phase: "inicio",
      phaseLabel: "Orientación Clínica",
      consigna: "Autochequeo silencioso: 1) ¿Cuál es el síntoma concreto? 2) ¿Qué sé hasta ahora de por qué es necesario? 3) ¿Falta descubrir, falta habitar (integrar) o toca desconfirmar?",
      action: "Úsala en cualquier momento en que sientas «¡no sé qué hacer ahora!». Si la pista se enfrió, regresa de forma transparente al último punto emocionalmente vivo en la sala: «¿Podríamos volver un momento a...?»",
      tags: ["orientacion", "sos", "brujula", "bloqueo", "foco"]
    },
    {
      num: "03",
      title: "Condición de inmersión vivencial",
      phase: "inicio",
      phaseLabel: "Apertura Experiencial",
      consigna: "«Ubícate imaginariamente ahora mismo dentro de esa escena reciente donde aparece el síntoma; mírala desde adentro y descríbeme en tiempo presente lo que está ocurriendo.»",
      action: "Establece la condición de compromiso: el cerebro límbico no distingue entre escena vívidamente imaginada y real. En la escena concreta, la posición pro-síntoma ya está activada y accesible.",
      tags: ["inmersion", "escena", "presente", "compromiso", "amigdala"]
    },
    {
      num: "04",
      title: "Elicitación empática directa",
      phase: "descubrimiento",
      phaseLabel: "Descubrimiento Suave",
      consigna: "«Me pregunto si alguna parte de ti intuye o sabe de algún modo por qué quedarte así [con el síntoma] resulta protector, importante o más seguro para ti.»",
      action: "Expresión transparente de empatía de coherencia. Útil también para rastrear raíces tempranas sin intelectualizar: «¿Hay algo familiar en tu historia respecto a sentirte así? Adivina sin pensarlo mucho.»",
      tags: ["elicitacion", "empatia", "coherencia", "infancia", "protector"]
    },
    {
      num: "05",
      title: "Mapa cognitivo breve al cliente",
      phase: "inicio",
      phaseLabel: "Disipar Resistencia Inicial",
      consigna: "«Llevas años intentando frenar esto sin éxito. Hay una parte tuya más fuerte que necesita mantenerlo activo. En lugar de combatirla, conozcámosla bien desde adentro para abrir un cambio real.»",
      action: "Elimina la perplejidad o recelo consciente de clientes analíticos que se preguntan por qué nos acercamos a lo que odian en vez de darle técnicas para combatirlo.",
      tags: ["resistencia", "mapa", "psicoeducacion", "alianza", "inicio"]
    },
    {
      num: "06",
      title: "Declaración abierta (Overt statement)",
      phase: "descubrimiento",
      phaseLabel: "Descubrimiento e Integración",
      consigna: "«Pruébate decir estas palabras directamente para sentir si resuenan como verdad emocional: \"Para mí es vital [síntoma] porque si no lo tengo...\" Si algo no encaja, ajusta las palabras.»",
      action: "Ofrece una frase de prueba breve, en primera persona y tiempo presente, dirigida a la figura relevante. Invita a repetirla 2 o 3 veces hasta que caiga de lo mecánico a la vivencia sentida.",
      tags: ["declaracion abierta", "overt statement", "limbico", "frase prueba"]
    },
    {
      num: "07",
      title: "Completar oraciones (Sentence completion)",
      phase: "descubrimiento",
      phaseLabel: "Descubrimiento",
      consigna: "«Repite esta frase de arranque y deja que termine sola, sin pensarlo antes: \"Si yo dejara de [síntoma], lo malo que podría pasar es...\" / \"Necesito mantener [síntoma] para no...\"»",
      action: "Pide repetir la misma raíz de 3 a 5 veces seguidas. Primero suelen salir finales antisíntoma racionales; a partir de la 3.ª repetición emergen finales subcorticales pro-síntoma sorprendentes. Anótalos textualmente.",
      tags: ["completar oraciones", "raices", "descubrimiento", "subcortical"]
    },
    {
      num: "08",
      title: "Privación del síntoma (Symptom deprivation)",
      phase: "descubrimiento",
      phaseLabel: "Descubrimiento",
      consigna: "«Imagina estar en esa misma situación concreta, pero completamente SIN el síntoma. Quédate ahí unos segundos y nota qué incomodidad, desprotección o peligro surge enseguida.»",
      action: "No confundir con la pregunta del milagro: aquí buscamos el problema o peligro que emerge al quitar el escudo del síntoma. Si el cliente se bloquea, usa Doble Disociación (verse en una pantalla de cine sin el síntoma).",
      tags: ["privacion", "sin sintoma", "doble disociacion", "peligro"]
    },
    {
      num: "09",
      title: "Técnica de Dos pasos (Two-step)",
      phase: "descubrimiento",
      phaseLabel: "Descubrimiento (Subproductos)",
      consigna: "Paso 1: «¿Qué cambio en tu forma de actuar o sentir haría desaparecer el problema?» Paso 2: «Imagina hacer ese cambio frente a los involucrados: ¿qué consecuencia incómoda surge y por qué es vital NO hacerlo?»",
      action: "Ideal cuando la privación directa no arroja malestar porque el síntoma es un subproducto sin función (1B) derivado de otra postura autoprotectora (ej. «ser buena chica y no defenderse» → ansiedad).",
      tags: ["dos pasos", "two step", "subproducto", "sin funcion", "1b"]
    },
    {
      num: "10",
      title: "Interacción imaginaria en vivo",
      phase: "descubrimiento",
      phaseLabel: "Descubrimiento Relacional",
      consigna: "«Visualiza a [persona significativa] frente a ti en este instante. Mira su expresión facial y dile sin censura lo que nunca te permites decirle o lo que temes que ocurra si muestras tu verdad.»",
      action: "Convierte el relato abstracto sobre terceros en un encuentro límbico directo yo-tú en tiempo presente. Observa micro-cambios somáticos, silencios o entumecimiento (señales directas de la PSP).",
      tags: ["imaginaria", "gestalt", "visualizacion", "relacional", "familia"]
    },
    {
      num: "11",
      title: "Primera vez y Excepciones",
      phase: "descubrimiento",
      phaseLabel: "Descubrimiento de Contexto",
      consigna: "Primera vez: «Sintiendo esa emoción física, deja que surja cuándo aprendiste que esto era necesario.» Excepciones: «¿En qué ocasión esperada NO apareció el síntoma y qué era distinto allí?»",
      action: "No buscamos arqueología histórica pasiva, sino el constructo vivo que se formó entonces y sigue operando hoy. Las excepciones revelan cuándo el propósito protector no necesitó activarse.",
      tags: ["primera vez", "excepciones", "origen", "historia", "contexto"]
    },
    {
      num: "12",
      title: "Comunicación mente-cuerpo",
      phase: "descubrimiento",
      phaseLabel: "Descubrimiento Somático",
      consigna: "«Lleva tu atención a ese nudo en el estómago o presión en el pecho. Si esa sensación física pudiera hablar en primera persona, ¿de qué peligro te está advirtiendo o protegiendo?»",
      action: "Excelente puerta de entrada cuando el cliente no registra emociones claras pero sí tensión corporal, fatiga súbita, sudoración o bloqueo cinestésico.",
      tags: ["somatico", "cuerpo", "sensacion", "cinestesico", "nudo"]
    },
    {
      num: "13",
      title: "¿Quién más? (Who else?)",
      phase: "descubrimiento",
      phaseLabel: "Descubrimiento Proyectivo y Transferencia",
      consigna: "Tras una declaración abierta intensa hacia pareja, jefe o terapeuta, pregunta: «¿A quién más en tu vida le encajaría o parecería cierto decirle exactamente esas mismas palabras?»",
      action: "Conecta instantáneamente reacciones actuales desproporcionadas o reacciones transferenciales en consulta con las figuras originales donde se forjó la posición pro-síntoma.",
      tags: ["quien mas", "transferencia", "proyeccion", "pareja", "origen"]
    },
    {
      num: "14",
      title: "¿Qué hay debajo? / Llegar al propósito",
      phase: "descubrimiento",
      phaseLabel: "Profundización a 3.er y 4.º Orden",
      consigna: "«Y si eso ocurriera, ¿qué significaría para ti en lo más profundo o qué sería lo peor e intolerable de vivir eso?»",
      action: "Nunca te detengas en el marco local (2.º orden). Desciende hasta el propósito autoprotector urgente (3.er orden: profundidad mínima obligatoria) y la ontología del mundo/yo (4.º orden).",
      tags: ["profundizar", "que hay debajo", "tercer orden", "cuarto orden", "proposito"]
    },
    {
      num: "15",
      title: "¿Cuál es la conexión?",
      phase: "integracion",
      phaseLabel: "Integración Explícita",
      consigna: "«¿Cuál es la conexión emocional, si la hay, entre esta verdad profunda que acabas de sentir y el síntoma concreto por el que viniste a consulta?»",
      action: "Ilumina el vínculo directo entre el propósito recién descubierto (D) y el síntoma (S). Úsala también con transparencia cuando el cliente divague hacia material cuya conexión no ves clara.",
      tags: ["conexion", "integracion", "vinculo", "clarificar"]
    },
    {
      num: "16",
      title: "Ciclismo (Cycling)",
      phase: "integracion",
      phaseLabel: "Integración Vivencial",
      consigna: "«Alterna en tu imaginación la escena SIN el síntoma —sintiendo de lleno ese riesgo o dolor— y luego CON el síntoma presente —notando cómo ese riesgo queda evitado de inmediato—.»",
      action: "Contrastar vivencialmente ambos estados hace innegable para el cliente la eficacia protectora de su síntoma y cataliza el giro inmediato hacia la agencia personal.",
      tags: ["ciclismo", "cycling", "alternar", "integracion", "contraste"]
    },
    {
      num: "17",
      title: "Conectar hacia arriba (Pivote a la agencia)",
      phase: "integracion",
      phaseLabel: "Integración • Agencia",
      consigna: "«Dilo sintiendo tu propia determinación: \"Yo mismo mantengo/produzco [síntoma] como mi manera de asegurarme de que nunca ocurra [sufrimiento peor].\"»",
      action: "Hito clínico crucial: devuelve la atención al síntoma presentador manteniendo vivo el propósito descubierto. Lo que parecía un mal involuntario pasa a experimentarse como un músculo voluntario.",
      tags: ["agencia", "conectar arriba", "pivote", "voluntario", "poder"]
    },
    {
      num: "18",
      title: "Síntesis Pro / Anti-síntoma",
      phase: "integracion",
      phaseLabel: "Integración Completa",
      consigna: "«Odio cuánto me cuesta y me hace sufrir [síntoma], pero vale la pena soportarlo porque es mi única forma segura de evitar [sufrimiento aún peor].»",
      action: "Forma óptima final de integración: reúne los «dos sufrimientos» (ASP + PSP) en un mismo campo consciente para que una recaída en el malestar del síntoma no eclipse la conciencia de su propósito.",
      tags: ["sintesis", "pro anti", "dos sufrimientos", "estabilizar"]
    },
    {
      num: "19",
      title: "Tarjeta recordatoria diaria (Index card)",
      phase: "cierre",
      phaseLabel: "Cierre Obligatorio (Últimos 10 min)",
      consigna: "Co-crear la frase límbica exacta en ficha o nota móvil: «Léela mañana y noche solo para permanecer en contacto a nivel de sentimiento con esta verdad, sin intentar cambiar nada todavía.»",
      action: "Obligatoria al final de toda sesión. Cierra verificando posibles resistencias: «¿Cómo crees que será para ti quedarte en contacto con estas palabras cada día?»",
      tags: ["tarjeta", "index card", "tarea", "cierre", "10 minutos"]
    },
    {
      num: "20",
      title: "Reconocimiento retrospectivo y en tiempo real",
      phase: "integracion",
      phaseLabel: "Integración Entre Sesiones",
      consigna: "«Cada vez que notes el primer indicio de [síntoma] durante la semana, úsalo como tu SEÑAL en vivo para recordar y sentir: \"¿De qué peligro me estoy protegiendo justo en este instante?\"»",
      action: "Asignar reconocimiento en tiempo real solo cuando la integración en sesión ya sea sólida; antes de eso, empezar con reconocimiento retrospectivo (repasar el episodio horas después).",
      tags: ["tiempo real", "retrospectivo", "senal", "tarea", "cotidiano"]
    },
    {
      num: "21",
      title: "Detección natural de discrepancias",
      phase: "transformacion",
      phaseLabel: "Transformación • Paso C",
      consigna: "Guiar declaraciones abiertas nítidas de la PSP integrada y observar si irrumpe espontáneamente el gesto de «¡Espera un momento... eso hoy no es verdad!»",
      action: "Primer recurso del Paso C. Al verbalizar explícitamente un constructo implícito antiguo, el detector innato de desajustes del cerebro suele traer automáticamente a conciencia un saber vivo opuesto.",
      tags: ["discrepancias", "detector", "paso c", "espontaneo", "transformacion"]
    },
    {
      num: "22",
      title: "Experiencias pasadas opuestas",
      phase: "transformacion",
      phaseLabel: "Transformación • Paso C",
      consigna: "«¿Has vivido alguna situación real en tu historia donde ocurrió eso mismo que temes —o mostraste tu verdad— y las personas o la vida NO respondieron como predice esta regla?»",
      action: "Si el cliente recuerda una excepción vivida, guíalo a habitar imaginariamente esa escena con todo detalle sensorial para que el conocimiento contrario sea sentido, no solo recordado como dato frío.",
      tags: ["experiencias pasadas", "opuestas", "excepcion", "paso c"]
    },
    {
      num: "23",
      title: "Experiencia actual opuesta y Apego reparador",
      phase: "transformacion",
      phaseLabel: "Transformación • Paso C",
      consigna: "«Nota qué está ocurriendo aquí mismo entre nosotros ahora que me muestras esta vulnerabilidad y ves mi respuesta real, comparada con lo que tu esquema esperaba.»",
      action: "Aprovecha hechos cotidianos recientes entre sesiones o la experiencia relacional directa cliente-terapeuta cuando desmiente en vivo una expectativa de rechazo, humillación o abandono.",
      tags: ["experiencia actual", "apego", "relacion terapeutica", "paso c"]
    },
    {
      num: "24",
      title: "Recreación imaginaria y Niño interior",
      phase: "transformacion",
      phaseLabel: "Transformación de Trauma",
      consigna: "«Entra como el adulto que eres hoy en aquella escena original, colócate junto a ese niño y bríndale la protección y la verdad que allí faltaron; o permite que tu cuerpo ejecute hoy la defensa que quedó bloqueada.»",
      action: "Revisión estructurada para memorias traumáticas o indefensión aprendida: desconfirma en la escena raíz la expectativa de vulnerabilidad absoluta o culpa infantil.",
      tags: ["trauma", "nino interior", "recreacion", "revisita", "ptsd"]
    },
    {
      num: "25",
      title: "Guiar la Experiencia de Yuxtaposición",
      phase: "transformacion",
      phaseLabel: "Borrado • Pasos 1 – 2 – 3",
      consigna: "Con empatía equitativa hacia ambos polos: «Por un lado, toda tu vida se sintió totalmente cierto que [B]. Y justo al mismo tiempo ves y sientes con total certeza que [C]. ¿Cómo es estar en contacto con ambos a la vez?»",
      action: "Nunca tomes partido a favor de C ni en contra de B (eso convertiría el proceso en contrarrestante). Repite con naturalidad unas 3 veces en la sesión nombrando con precisión ambos polos.",
      tags: ["yuxtaposicion", "borrado", "reconsolidacion", "empatia equitativa"]
    },
    {
      num: "26",
      title: "Resistencia a transformar y Paso V (Alta)",
      phase: "cierre",
      phaseLabel: "Desbloqueo y Verificación",
      consigna: "Desbloqueo: «Si soltar por completo esa antigua regla trajera alguna pérdida, duelo o vértigo difícil de soportar, ¿cuál sería?» Verificación: Evocar antiguos detonantes y comprobar ausencia de carga.",
      action: "Si tras una yuxtaposición bien hecha B sigue activo, descubre qué duelo protege (ej. perder la ilusión de un mundo justo o aceptar que un padre no cambiará). Verifica alta con los 3 marcadores objetivos.",
      tags: ["verificacion", "paso v", "resistencia transformacion", "alta", "marcadores"]
    }
  ],

  didacticCards: [
    {
      id: "D1",
      title: "La Experiencia de Yuxtaposición",
      category: "Núcleo Neurobiológico",
      definition: "Guiar al cliente para que habite subjetivamente dos saberes distintos en el mismo instante: ambos se sienten emocionalmente reales, pero es imposible que ambos sean ciertos a la vez.",
      clinicalRule: "La mente permite constructos incompatibles solo mientras están compartimentados; al co-activarlos juntos se dispara el error de predicción que abre la ventana de reconsolidación."
    },
    {
      id: "D2",
      title: "Plantilla Verbal de Yuxtaposición",
      category: "Guion en Sesión",
      definition: "«Repasemos dos cosas que se sienten ciertas para ti, sintiéndolas tanto como puedas. Primero, aprendiste profundamente que [modelo mental B]. Y segundo, has vivido experiencias reales como [ejemplo concreto] que te muestran que [conocimiento C].»",
      clinicalRule: "Termina preguntando siempre con curiosidad neutral: «¿Cómo es para ti estar en contacto con ambos al mismo tiempo?»"
    },
    {
      id: "D3",
      title: "Creación Orgánica de Repeticiones",
      category: "Paso 3 del Borrado",
      definition: "Las repeticiones (Paso 3) surgen de forma natural repasando con empatía ambos lados de la sorpresa del cliente; como el contraste resulta llamativo y novedoso, es orgánico detenerse y revisarlo unas 3 veces en la sesión.",
      clinicalRule: "Refuerza las repeticiones entregando una tarjeta de yuxtaposición para lectura diaria durante los días siguientes."
    },
    {
      id: "D4",
      title: "Re-evocación Altamente Específica",
      category: "Precisión Sináptica",
      definition: "Nombrar siempre con detalle concreto ambos polos para reactivar sus redes neuronales exactas: «Todo este tiempo pareció tan real que [esquema B específico], y ahora resulta sorprendente notar que [verdad C específica].»",
      clinicalRule: "Evita resúmenes vagos como «lo de antes frente a lo de ahora»; las sinapsis requieren especificidad emocional."
    },
    {
      id: "D5",
      title: "Detección de Discordancias (Primera Vía)",
      category: "Búsqueda del Paso C",
      definition: "Es siempre el primer recurso del Paso C: hacer declaraciones abiertas en voz alta del esquema bien integrado para activar el sistema cerebral innato de detección de desajustes.",
      clinicalRule: "En una fracción alta de casos, la integración profunda desemboca espontáneamente en yuxtaposición sin tener que buscar fuera."
    },
    {
      id: "D6",
      title: "Búsqueda en Experiencias Pasadas Opuestas",
      category: "Búsqueda del Paso C",
      definition: "Cuando las declaraciones abiertas no disparan el desajuste por sí solas, indagar recuerdos auténticos de la vida del cliente donde el mundo no funcionó según las reglas fijas del esquema.",
      clinicalRule: "Basta con una o dos escenas reales bien revividas sensorialmente para desmentir una regla absoluta («siempre», «nadie», «nunca»)."
    },
    {
      id: "D7",
      title: "Tres Vías de Experiencias Opuestas Creadas",
      category: "Nuevas Experiencias (Paso C)",
      definition: "1) Vivencia relacional directa con el terapeuta que contradiga reglas de apego; 2) Recreación imaginaria empoderada ante memorias de indefensión traumática; 3) Observación consciente de un hecho cotidiano reciente opuesto al esquema.",
      clinicalRule: "También incluyen la autorrevelación vulnerable en terapia de pareja/familia y la psicoeducación experiencial sentida."
    },
    {
      id: "D8",
      title: "Regla de la Empatía Equitativa",
      category: "Postura del Terapeuta",
      definition: "Durante la yuxtaposición, el terapeuta empatiza exactamente por igual con el viejo esquema (B) y con el nuevo saber (C), sin empujar, celebrar prematuramente ni tomar partido contra el esquema original.",
      clinicalRule: "Si el terapeuta favorece C, el cliente reprime B para complacerlo, produciendo cambio contrarrestante (supresión) en vez de borrado."
    },
    {
      id: "D9",
      title: "Mapa Global de Fases",
      category: "Arquitectura Clínica",
      definition: "Secuencia invariable de la Terapia de Coherencia: Descubrimiento → Integración → Transformación.",
      clinicalRule: "En todo minuto de una sesión competente, el terapeuta sabe cuál de estas tres experiencias está creando sobre una PSP."
    },
    {
      id: "D10",
      title: "Principio «Cuanto Más Lento, Más Rápido»",
      category: "Estrategia Clínica",
      definition: "Nunca apresurar la transformación; solo cuando el esquema B está nítidamente descubierto e integrado se sabe con exactitud quirúrgica qué constructo específico debe ser desconfirmado.",
      clinicalRule: "Intentar desconfirmar a ciegas un esquema borroso falla porque no impacta el constructo de 3.er o 4.º orden que realmente sostiene el síntoma."
    },
    {
      id: "D11",
      title: "Repertorio Nuclear de Descubrimiento",
      category: "Caja de Herramientas I",
      definition: "Condición de inmersión, Primera vez, Excepciones, Declaración abierta, Completar oraciones, Privación del síntoma, Dos pasos, Comunicación mente-cuerpo, ¿Quién más?, ¿Qué hay debajo? y Llegar al propósito.",
      clinicalRule: "Recuerda: descubrir no es interrogar cognitivamente, sino guiar experiencias donde el cliente «choca» con su PSP."
    },
    {
      id: "D12",
      title: "Repertorio Nuclear de Integración («¡Quédate ahí!»)",
      category: "Caja de Herramientas II",
      definition: "Declaración abierta, ¿Cuál es la conexión?, Ciclismo, Duplicación integradora, Síntesis pro/anti, Conectar hacia arriba, Tarjeta recordatoria diaria, Reconocimiento retrospectivo y Reconocimiento en tiempo real.",
      clinicalRule: "Monta la tienda en la verdad emocional descubierta hasta que el cliente se relacione cotidianamente con su síntoma desde su propia agencia."
    },
    {
      id: "D13",
      title: "Prueba Directa de Verificación",
      category: "Paso V • Marcadores",
      definition: "Intentar re-evocar deliberadamente la posición pro-síntoma e imaginar los antiguos detonantes junto al cliente: si hubo borrado real, la antigua creencia ya no despierta carga emocional y suele provocar risa alegre, alivio o extrañeza incrédula.",
      clinicalRule: "A veces aparece un breve duelo lúcido por los años vividos bajo una regla que ahora se percibe claramente falsa: también es marcador de anulación."
    },
    {
      id: "D14",
      title: "Esencia de la Transformación («¡No demasiado pronto!»)",
      category: "Prevención de Errores",
      definition: "Desconfirmación puramente experiencial (nunca debate cognitivo ni reestructuración racional) mediante la coexistencia consciente de la PSP con un saber incompatible ya poseído, recién percibido o recién creado.",
      clinicalRule: "Vigila tu propio reflejo reparador: querer «quitar» rápido la PSP impide la integración previa indispensable para su disolución definitiva."
    }
  ],

  guidedSheets: [
    {
      id: "ficha-1",
      badge: "FICHA GUIADA 1",
      title: "Protocolo de Privación del Síntoma en Escena Viva",
      subtitle: "Ejercicio Experiencial de Descubrimiento",
      steps: [
        {
          label: "Paso 1 • Anclaje concreto",
          text: "Sustituye etiquetas generales por una escena real específica. No trabajes «ansiedad», sino «la presión en el pecho justo antes de hablar en la reunión del lunes»; no trabajes «apego evitativo», sino «el impulso de alejarme cuando mi pareja me abraza en la cocina»."
        },
        {
          label: "Paso 2 • Sustracción imaginal",
          text: "Con ojos cerrados o mirada interior focalizada, invita al consultante a entrar en esa escena exacta e imaginar vívidamente que el síntoma desapareció por completo de su repertorio (no está controlado ni reprimido: sencillamente no ocurre, manos secas, respiración libre)."
        },
        {
          label: "Paso 3 • Lectura de la señal emergente",
          text: "Permanece en esa imagen sin el síntoma y registra el primer chispazo de inquietud, peligro o resistencia: «Además de lo que podría sentirse bien, nota qué surge de incómodo o peligroso al estar ahí totalmente sin este síntoma. ¿A qué problema mayor quedarías expuesto de inmediato?»"
        },
        {
          label: "Variante S.O.S. • Doble Disociación (si hay bloqueo)",
          text: "Si la mente del cliente se queda en blanco o rechaza imaginar la escena sin el síntoma, pídele imaginar una pantalla de cine a distancia donde se ve a sí mismo en esa escena sin el síntoma, observando desde la butaca qué peligro o incomodidad aparece allí."
        }
      ]
    },
    {
      id: "ficha-2",
      badge: "FICHA GUIADA 2",
      title: "Batería Interactiva de 6 Raíces para Completar Oraciones",
      subtitle: "Acceso Subcortical Directo (Repetir 3 a 5 veces cada raíz sin filtrar)",
      interactiveSymptom: true,
      instruction: "Escribe abajo el síntoma concreto del consultante para personalizar las 6 raíces al instante. Pídele repetir en voz alta cada raíz de 3 a 5 veces seguidas sin pensar el final de antemano (la verdad límbica suele emerger desde la 3.ª repetición).",
      stems: [
        "«Tengo que conservar {SINTOMA} porque...»",
        "«Si de pronto dejara de {SINTOMA}, entonces...»",
        "«Lo peor o más peligroso de estar totalmente sin {SINTOMA} sería...»",
        "«{SINTOMA} me está protegiendo de...»",
        "«Aprendí por primera vez que era vital {SINTOMA} cuando...»",
        "«Si yo no tuviera {SINTOMA}, los demás verían o harían...»"
      ]
    },
    {
      id: "ficha-3",
      badge: "FICHA GUIADA 3",
      title: "Fórmula y Modelos Clínicos de la Declaración Abierta",
      subtitle: "Cristalización de la Posición Pro-Síntoma (PSP)",
      formula: "«Tengo que [síntoma concreto] porque [regla del mundo / verdad emocional]. Si no lo hiciera, ocurriría [sufrimiento temido intolerable].»",
      models: [
        {
          domain: "Ansiedad e Hipervigilancia",
          quote: "«Tengo que mantenerme en alerta constante porque si bajo la guardia un segundo me tomarán por sorpresa y me harán daño; mi ansiedad es lo único que me mantiene a salvo.»"
        },
        {
          domain: "Autosabotaje o Procrastinación",
          quote: "«Tengo que frenar mi éxito porque si destaco me vuelvo visible, y ser visible atrae ataques, envidia o rechazo que no podría soportar.»"
        },
        {
          domain: "Distancia Afectiva y Cierre Emocional",
          quote: "«Tengo que mantener distancia emocional porque si dejo que alguien se acerque de verdad me absorberá o verá mis fallos y me abandonará definitivamente.»"
        }
      ]
    },
    {
      id: "ficha-4",
      badge: "FICHA GUIADA 4",
      title: "Indagación No Contrarrestante para Hallar la Discordancia",
      subtitle: "Búsqueda Guiada del Conocimiento Contrario (Paso C)",
      steps: [
        {
          label: "Regla de Oro Previa",
          text: "Aplica estas preguntas solo cuando la declaración abierta de la PSP esté plenamente integrada —y sin discutir jamás racionalmente contra ella—, invitando al yo adulto observador a mirar su experiencia vivida."
        },
        {
          label: "1. Contraste contextual presente",
          text: "«Mirando tu vida real de hoy, ¿esa amenaza original sigue operando exactamente igual en todo tu entorno actual o existen vínculos y lugares donde ya no ocurre así?»"
        },
        {
          label: "2. Contraste de recursos adultos actuales",
          text: "«¿Qué capacidades, límites, autonomía o saberes reales tienes hoy como adulto que no existían en absoluto cuando eras niño y aquella era tu única salida para sobrevivir?»"
        },
        {
          label: "3. Contraste por perspectiva compasiva",
          text: "«Si alguien a quien quieres profundamente viviera exactamente tu misma situación o cometiera ese mismo error humano, ¿se cumpliría en esa persona esa misma condena inexorable de indignidad?»"
        }
      ]
    }
  ],

  patientCardModels: [
    {
      id: "modelo-1",
      type: "Integración Pura",
      caseName: "Caso Richard — Falta de confianza y ansiedad laboral",
      text: "Sentir cualquier tipo de confianza significa que soy un arrogante con afán de protagonismo y completamente insensible como mi padre, y la gente me odiará por ello, por lo que nunca, jamás debo sentirme seguro.",
      usage: "Lectura de 1 a 2 minutos, mañana y noche, únicamente para habitar su verdad emocional a nivel de sentimiento sin intentar cambiar nada."
    },
    {
      id: "modelo-2",
      type: "Señal en Tiempo Real",
      caseName: "Caso Baja Autoestima — Lealtad de apego paterno",
      text: "Sentirme indigno me mantiene conectado con papá, porque así sigo siendo el hijo que él conoce.\n\nSEÑAL EN VIVO: ¿Qué me estaba pasando justo en este momento que necesité volver a asegurarme de ser el hijo que papá conoce?",
      usage: "Usar cada aparición de autocrítica en el día como campana de aviso para sentir el propósito protector en tiempo real."
    },
    {
      id: "modelo-3",
      type: "Yuxtaposición Contextual (Paso 3)",
      caseName: "Caso Richard — Desconfirmación en reuniones de trabajo",
      text: "Siempre he sentido como verdad absoluta que si afirmo con seguridad lo que sé, pareceré arrogante, insensible y dominante como mi padre, y se me odiará por ello. Y lo extraño es que miro por toda la sala de reuniones y resulta que no es así.",
      usage: "Leer antes y después del contexto laboral para consolidar las repeticiones empáticas de la yuxtaposición (B ↔ C)."
    },
    {
      id: "modelo-4",
      type: "Yuxtaposición y Duelo de Apego",
      caseName: "Caso Regina — Ansiedad social y perfeccionismo",
      text: "Mamá tiene su forma de quererme, y el tío Theo, la suya. Con el tío Theo no tengo que ser perfecta ni adorable para ser valiosa y que me quiera. El cariño de mamá es tan frágil por un problema interior suyo, no por defecto mío. Esto significa que no puedo controlar que deje de rechazarme siendo perfecta, como solía creer, y eso me entristece y me da miedo.",
      usage: "Acompaña la disolución del perfeccionismo junto con la aceptación emocional del duelo primario."
    },
    {
      id: "modelo-5",
      type: "Doble Cara • Constructo de 4.º Orden",
      caseName: "Caso John — Culpa severa ante tragedia médica familiar",
      text: "CARA A: «Si haces todas las cosas bien, no ocurren tragedias malas (y si ocurrió, tiene que haber sido culpa mía).»\n\nCARA B: «Hice todo lo humanamente posible para cuidar a mi hija y aun así esta tragedia ocurrió; no estuvo en mi mano evitarlo.»",
      usage: "Desbloquea la resistencia a transformar una cosmovisión de control («mundo justo») que mantenía la autoinculpación."
    },
    {
      id: "modelo-6",
      type: "Integrar Resistencia a la Transformación",
      caseName: "Caso Ted — Autosabotaje crónico como protesta",
      text: "Seguir con este desastre de vida empieza a darme miedo de verdad, pero me sentiría aún peor si aceptara que papá nunca cambiará, nunca afrontará cómo me trató y nunca se va a disculpar. ¡Y no lo acepto! Me indigna y me hace sentir huérfano. Seguiré exigiendo que vea el daño del único modo que tengo: siendo un desastre viviente.",
      usage: "Honra y hace consciente la protesta existencial que impedía soltar el autosabotaje."
    }
  ],

  homeworkEvaluation: {
    openingPrompt: "«¿Cómo fue para ti estar en contacto durante la semana con lo que escribimos en la tarjeta?» (No le recuerdes tú el contenido: observa si el cliente lo evoca por iniciativa propia).",
    outcomes: [
      {
        code: "A",
        status: "Óptimo",
        title: "Siguió sintiéndose vivo y verdadero toda la semana",
        response: "Integración exitosa. Continuar profundizando si aún faltan capas de 3.er/4.º orden o avanzar directamente al Paso C (búsqueda de conocimiento desconfirmante)."
      },
      {
        code: "B",
        status: "Avance Espontáneo",
        title: "Siguió vivo y además produjo cambios espontáneos de ánimo o conducta",
        response: "Integración exitosa con probable detección espontánea de discordancias en marcha. Explorar qué cambió exactamente y hacer explícita la experiencia de yuxtaposición (Paso 2 y 3)."
      },
      {
        code: "C",
        status: "Ajuste Verbal",
        title: "Dejó de parecer verdadero y el cliente se desconectó del texto",
        response: "Revisar precisión límbica sin forzar: «¿Alguna parte de la redacción resultó inexacta? ¿Cómo cambiarías hoy las palabras para que reflejen exactamente lo que sí se siente real?»"
      },
      {
        code: "D",
        status: "Resistencia a Integrar",
        title: "Parece cierto en los hechos, pero se «desinfló» emocionalmente",
        response: "Indica resistencia inconsciente a la integración (posición anti-integración). Indagar con suavidad: «Veamos si alguna parte de esta tarjeta fue un paso demasiado grande o apuntaba hacia un dolor difícil de sostener.»"
      },
      {
        code: "E",
        status: "Evitación Protectora",
        title: "No leyó la tarjeta, lo hizo muy poco o «se olvidó»",
        response: "Tratar el olvido como resistencia protectora coherente (jamás reprender) y aplicar descubrimiento sobre ella: «¿De qué malestar o incomodidad te protegió mantener esa tarjeta guardada esta semana?»"
      }
    ]
  },

  quickGuides: [
    {
      id: "anatomia-psp",
      icon: "layers",
      title: "Anatomía de la PSP: 4 Órdenes y 4 Formas de Coherencia",
      badge: "Arquitectura del Esquema",
      summary: "Cómo se estructuran jerárquicamente los constructos inconscientes desde el síntoma visible hasta la ontología profunda, y cómo distinguir síntomas funcionales vs. subproductos.",
      sections: [
        {
          subtitle: "Jerarquía de 4 Órdenes de Constructos (De arriba hacia abajo)",
          items: [
            "1.er Orden (Consciente / Visible): Pensamientos, emociones, somatizaciones y conductas explícitas. Se divide en [1A] Síntoma CON función (es el medio directo para cumplir el propósito, ej. callar para que no me abandonen) y [1B] Síntoma SIN función / Subproducto (efecto colateral inevitable de otra táctica 1A, ej. depresión resultante de «borrarme» para que mamá no se apropie de mi vida).",
            "2.º Orden (Inconsciente • Marco Local): Interpretación específica de la situación concreta al servicio del propósito (ej. «En este puesto visible mi error puede destruir a alguien»).",
            "3.er Orden (Inconsciente • Propósito y Estrategia): Objetivo urgente autoprotector y vía táctica para lograrlo (ej. «Debo pasar desapercibido a toda costa para no causar daño irreparable»). Es la profundidad mínima obligatoria en Terapia de Coherencia.",
            "4.º Orden (Inconsciente • Ontología / Tema Raíz): Definición fundamental de la naturaleza del yo, los otros y el mundo (ej. «Soy una presencia letal; las personas son frágiles; no se permiten muros privados»)."
          ]
        },
        {
          subtitle: "Las 4 Formas Universales de Coherencia del Síntoma",
          items: [
            "Tipo A (Función Directa): El síntoma mismo ejecuta un propósito protector apremiante o evita un malestar mayor.",
            "Tipo B (Subproducto Necesario): El síntoma carece de utilidad propia, pero deriva inevitablemente de cómo el cliente lleva a cabo otro propósito crucial.",
            "Tipo C (Supresión de Vivencia Existencial): Necesidad de bloquear un duelo, miedo o deseo existencialmente válido porque sentirlo conlleva significados peligrosos o humillación.",
            "Tipo D (Irrumpir de Memoria Traumática): El síntoma es un flashback emocional o somático de un trauma original (a menudo sin imágenes conscientes del evento)."
          ]
        },
        {
          subtitle: "Contraste: Posición Anti-Síntoma (ASP) vs. Pro-Síntoma (PSP)",
          items: [
            "ASP (Neocortical / Consciente al inicio): «Este síntoma es irracional, absurdo e involuntario; soy víctima de un defecto mío y solo quiero eliminarlo.» (No tiene control sobre la producción del síntoma).",
            "PSP (Subcortical-Límbica / Inconsciente al inicio): «Este síntoma tiene total sentido; lo produzco activamente porque es indispensable para protegerme de un sufrimiento todavía peor.» (Tiene el control real del síntoma)."
          ]
        }
      ]
    },
    {
      id: "depresion",
      icon: "cloud",
      title: "Guía Clínica: Depresión (3 Tipos Subyacentes)",
      badge: "Protocolo por Cuadro",
      summary: "Identificación experiencial de las tres configuraciones límbicas que generan y mantienen estados depresivos crónicos o recurrentes.",
      sections: [
        {
          subtitle: "Tipo A • Depresión que cumple directamente un propósito inconsciente",
          items: [
            "Dinámica: Permanecer abatido, culpable o apagado realiza una función vital (frecuente en duelos estancados o protección de vínculos).",
            "Caso guía: Madre deprimida 8 años tras la muerte accidental de su hijo: «Si me perdono y vuelvo a ser feliz, seguiré adelante sin Billy y perderé mi conexión con él. Prefiero ser miserable toda la vida que dejarlo atrás.»",
            "Acceso clínico: Privación del síntoma («Si hoy te permitieras sentirte feliz...») y completar oraciones sobre la culpa o lealtad."
          ]
        },
        {
          subtitle: "Tipo B • Depresión como subproducto de otro propósito protector",
          items: [
            "Dinámica: El cliente suprime todo interés, deseo o vitalidad para estar a salvo de invasión, robo psicológico, ataque o humillación; la «nube negra» de vacío y desesperanza es el costo inevitable de apagarse.",
            "Caso guía: Mujer con «nube negra» que descubre: «¡Mamá se apropia de todo lo que hago! Tengo que borrarme y quedar en blanco para que no me robe mi vida.» Descubrir la regla de «no se permiten muros» abrió la alternativa de privacidad con vitalidad.",
            "Acceso clínico: Privación del vacío (imaginar tener un entusiasmo apasionado frente a la familia) o Técnica de Dos Pasos."
          ]
        },
        {
          subtitle: "Tipo C • Depresión que expresa pena, derrota o desesperanza inconsciente",
          items: [
            "Dinámica: Un golpe relacional temprano dejó una convicción sellada («Se dieron por vencidos conmigo», «No importo en absoluto») cuyo dolor original permanece encapsulado y se manifiesta como caída depresiva.",
            "Acceso clínico: Rastrear frases discretas con carga tácita («como si yo no estuviera allí» → «¿Qué significa en tu corazón secreto que para él ni siquiera estés allí?»)."
          ]
        }
      ]
    },
    {
      id: "ansiedad-panico",
      icon: "pulse",
      title: "Guía Clínica: Ansiedad, Pánico y Fobias (4 Tipos)",
      badge: "Protocolo por Cuadro",
      summary: "Mapa diferencial para descubrir la coherencia exacta detrás de ansiedad generalizada, crisis de pánico, agorafobia e hipervigilancia.",
      sections: [
        {
          subtitle: "Tipo A • Ansiedad o Pánico con función protectora directa",
          items: [
            "Pantalla emocional: La preocupación ansiosa constante ocupa toda la atención para bloquear un dolor o rabia aún más insoportable (ej. angustia obsesiva por la salud ya resuelta de un bebé que protege de sentir el trauma paterno).",
            "Vigilancia o sufrimiento preventivo: «Si no sufro ni entro en pánico cuando mi esposo tarda, el universo nos castigará con una tragedia real; sufrir por adelantado nos protege.»"
          ]
        },
        {
          subtitle: "Tipo B • Ansiedad o Pánico como subproducto sin función",
          items: [
            "Subproducto de indefensión obligatoria: «Para seguir siendo una Buena Chica protegida jamás debo pelear ni volverme feroz, aunque me ataquen» → quedar indefensa ante agresiones reales dispara ansiedad paralizante.",
            "Subproducto de visibilidad prohibida: «Soy dañina; si influyo en otros puedo destruirlos, así que debo ser invisible» → ascender a un cargo con responsabilidad dispara ataques de pánico."
          ]
        },
        {
          subtitle: "Tipo C y Tipo D • Vulnerabilidad suprimida vs. Flashback somático",
          items: [
            "Tipo C (Miedo válido prohibido): Prohibición temprana de sentir miedo («sentir miedo es debilidad humillante»). Al normalizar y permitir sentir el temor real en privado, cesa la somatización tensional.",
            "Tipo D (Flashback implícito): El pánico reproduce la memoria somático-emocional de un trauma pasado sin recuerdo visual explícito. Requiere revisita estructurada / des-supresión gradual o técnicas focalizadas en trauma."
          ]
        }
      ]
    },
    {
      id: "baja-autoestima",
      icon: "shield",
      title: "Guía Clínica: Baja Autoestima (9 Pasos + 14 Propósitos)",
      badge: "Protocolo Completo",
      summary: "La autodevaluación nunca es un simple «error cognitivo»: es un acuerdo inconsciente protector que evita pruebas existenciales mucho más devastadoras.",
      sections: [
        {
          subtitle: "Procedimiento Experiencial en 9 Pasos",
          items: [
            "1. Orientación: Anticipar al cliente que atacarse a sí mismo siempre ocurre porque estar bien consigo mismo haría emerger algo que se siente aún peor.",
            "2. Detalles concretos: Evocar escena reciente donde surgió «soy indigno / fraude / estúpido».",
            "3. Mensaje recibido: «De niño, ¿qué gestos o conductas de tus padres te enviaron el mensaje de que eras indigno?» (Visualizar escena).",
            "4. Poseer el acuerdo: Mirar a los padres visualizados y probar decir en privado: «Ustedes creen que no valgo, y yo estoy de acuerdo con ustedes sobre mí.» (Usar «Odio admitirlo, pero...» si hay resistencia).",
            "5. Privación de la autodevaluación: Respirar, limpiar y mirarlos sabiendo con calma interior «Soy valioso y digno; están equivocados sobre mí». Registrar qué pérdida, vértigo o dolor surge al instante.",
            "6. Ciclismo: Alternar mirarlos sintiéndose indigno (el vínculo o seguridad vuelve) vs. sintiéndose digno (reaparece la distancia, orfandad o ira).",
            "7. Declaración abierta de integración: Verbalizar la verdad completa (ej. «Papá, si sé que estoy bien siento que nunca me conociste y me quedo aterradoramente solo; prefiero sentirme indigno para seguir en la misma realidad contigo»).",
            "8. Tarea entre sesiones: Tarjeta diaria + usar cada autocrítica como SEÑAL en vivo.",
            "9. Transformación: Acompañar paso a paso el duelo o dilema existencial evitado hasta que la autodevaluación deje de necesitarse (repetir para cada PSP co-existente)."
          ]
        },
        {
          subtitle: "Los 14 Propósitos Inconscientes de la Baja Autoestima (y la Prueba Evitada)",
          items: [
            "1. Mantener conexión con los padres compartiendo su visión → Evita orfandad emocional y no ser conocido por ellos.",
            "2. Sentir poder para frenar el maltrato («si es mi culpa, puedo corregirme») → Evita impotencia aterradora.",
            "3. Preservar seguridad anulando la protesta («merecía ese trato») → Evita ira explosiva que traería más castigo.",
            "4. Evitar conciencia de traición parental → Evita que se derrumbe la imagen buena de los padres.",
            "5. Ocultar el potencial no vivido → Evita el duelo desgarrador por décadas desperdiciadas.",
            "6. Protegerse de nuevos intentos y fracasos → Evita exposición, crítica y rechazo al arriesgarse.",
            "7. Eludir el peso de la autorresponsabilidad adulta → Evita la exigencia existencial de dirigir la propia vida.",
            "8. Conservar un mundo/Dios justo y ordenado → Evita crisis de sentido ante el maltrato inmerecido.",
            "9. Exigir reparación y remordimiento parental exhibiendo el daño → Evita soltar la esperanza de disculpa.",
            "10. Recaudar cuidado y rescate adeudados → Evita el duelo por la atención infantil no recibida.",
            "11. Recuperar una infancia libre de exigencias → Evita renunciar a la niñez sin presiones que fue robada.",
            "12. Pseudopenitencia (castigarse para permitirse actuar mal sintiéndose bueno) → Evita lucha ética real.",
            "13. Desidentificación («sentirme inseguro garantiza que no soy un monstruo arrogante como papá») → Evita terror a parecerse al agresor.",
            "14. Preservar identidad y roles familiares conocidos → Evita vértigo de pérdida radical del yo habitual."
          ]
        }
      ]
    },
    {
      id: "resistencia-transferencia",
      icon: "unlock",
      title: "Guía Clínica: Disipar la Resistencia y Usar la Transferencia",
      badge: "Desbloqueo en Sesión",
      summary: "Técnicas rápidas para resistencia consciente e inconsciente en las 3 fases, más protocolo de transferencia y trabajo con parejas/familias.",
      sections: [
        {
          subtitle: "5 Técnicas para la Resistencia Consciente",
          items: [
            "1. «Sé que esto es solo una parte de ti»: Validar que otras partes conscientes desaprueban ese sentir, pero necesitamos escuchar a la parte que hoy tiene el timón del síntoma.",
            "2. «Odio admitirlo, pero...»: Antepone explícitamente la desaprobación consciente para dar permiso de hablar a la verdad límbica.",
            "3. Mapa cognitivo sin jerga: Explicar en 30 segundos por qué combatir la parte falló y por qué conocerla abre el cambio.",
            "4. Pasos suficientemente pequeños: Acordar explícitamente dividir la aproximación en micro-pasos donde el cliente tiene control total del ritmo («¿Este paso que te propongo se siente suficientemente pequeño?»).",
            "5. Yuxtaposición inmediata ante protesta («¡Eso no vale la pena!»): Si al ver el costo de la PSP el cliente protesta espontáneamente, hacer explícito ese saber consciente junto a la PSP."
          ]
        },
        {
          subtitle: "Resistencia Inconsciente en las 3 Fases",
          items: [
            "En Descubrimiento (vacío súbito, cambio de tema, fatiga): Señalar con neutralidad («Noto que nos alejamos rápido de ese enojo, ¿lo notaste?») e indagar por qué es vital NO sentirlo, o aplicar Doble Disociación (pantalla de video).",
            "En Integración (la emoción vivida en sesión se apaga después): Descubrir la posición anti-integración (ej. «Si me quedo en contacto con esto, no soporto cuánta injusticia sufrió mi vida»).",
            "En Transformación (la yuxtaposición no borra el esquema): Indagar qué pérdida, desorientación o derrumbe de cosmovisión ocurriría si el viejo esquema dejara de ser verdad."
          ]
        },
        {
          subtitle: "Transferencia («¿Quién más?») y Parejas / Familias",
          items: [
            "Transferencia A (el síntoma ocurre hacia el terapeuta) y B (reacción que bloquea el trabajo): 1) Observar señales; 2) Reflejar sin interpretar; 3) Empatizar; 4) Invitar declaración abierta directa al terapeuta; 5) Asumir con humildad cualquier parte real; 6) Preguntar «¿A quién más en tu vida le encajaría decirle esto mismo?»; 7) Guiar declaración abierta a la figura original.",
            "Parejas y Familias: El sistema es una ecología de posiciones pro-síntoma entrelazadas. Cuando un miembro verbaliza su verdad emocional vulnerable frente al otro (autorrevelación), suele desconfirmar en vivo la atribución hostil que mantenía la reactividad de la pareja o familia."
          ]
        }
      ]
    },
    {
      id: "sos-terapeuta",
      icon: "compass",
      title: "Brújula S.O.S.: ¿Qué significa si el síntoma continúa?",
      badge: "Resolución de Problemas",
      summary: "Diagnóstico clínico diferencial cuando el síntoma reaparece o cuando el terapeuta siente que perdió el hilo a mitad de consulta.",
      sections: [
        {
          subtitle: "Las 5 Razones Clínicas cuando el Síntoma Persiste",
          items: [
            "Razón 1 • Trabajo no verdaderamente experiencial: El cliente habló acerca de su parte o esquema desde afuera (intelectualizando), en vez de habitarlo y hablar desde y en él en primera persona y presente.",
            "Razón 2 • Integración insuficiente o resistencia encubierta: No se «acampó» lo suficiente en la PSP en la vida diaria o hubo resistencia a la tarea entre sesiones no trabajada.",
            "Razón 3 • Falta de profundidad (sin llegar al 3.er orden): Se trabajó solo el marco superficial de 2.º orden sin alcanzar el propósito autoprotector apasionado de 3.er/4.º orden.",
            "Razón 4 • Existe una segunda PSP independiente: Un mismo síntoma puede cumplir dos o más funciones distintas en esquemas separados. Si la primera PSP ya no reactiva nada pero el síntoma sigue, inicia descubrimiento para hallar la siguiente PSP.",
            "Razón 5 • Trauma neuropsicológico estricto: La PSP contiene memoria traumática que requiere técnicas especializadas de reprocesamiento (recreación empoderada, des-supresión gradual, EMDR, TIR)."
          ]
        },
        {
          subtitle: "Postura Óptima Libre de Ansiedad de Desempeño",
          items: [
            "Abandona el rol de «médico-oráculo que ya sabe la causa»: en Terapia de Coherencia es normal y necesario explorar «a oscuras» durante el descubrimiento.",
            "Adopta la postura interna: «El saber de la causa y el poder de transformarla están dentro de ti; mi pericia consiste en acompañarte y guiarte experiencialmente para que choques con ella y la descubras.»"
          ]
        }
      ]
    }
  ],

  glossary: [
    {
      term: "Coherencia de síntomas",
      definition: "Principio rector según el cual todo síntoma clínico se produce únicamente porque resulta imperiosamente necesario y coherente dentro de al menos un esquema emocional adaptativo no consciente del individuo, cesando en cuanto ya no existe ningún esquema que lo requiera."
    },
    {
      term: "Posición Pro-Síntoma (PSP)",
      definition: "Módulo o esquema inconsciente de memoria implícita (subcortical/límbica) que define un sufrimiento grave a evitar y mantiene el síntoma como parte necesaria de su solución protectora o como subproducto inevitable de la misma."
    },
    {
      term: "Posición Anti-Síntoma (ASP)",
      definition: "Postura consciente inicial (neocortical) del consultante que percibe el síntoma como irracional, involuntario, defectuoso y puramente indeseable. Carece de control directo sobre la producción del síntoma."
    },
    {
      term: "Empatía de coherencia",
      definition: "Comprensión, validación y respeto genuinos expresados por el terapeuta hacia cómo y por qué resulta emocionalmente necesario para el cliente mantener el síntoma (distinta de empatizar solo con el sufrimiento causado por el síntoma)."
    },
    {
      term: "Cambio contrarrestante vs. Transformacional",
      definition: "El cambio contrarrestante entrena recursos o creencias nuevas para oponerse, regular o suprimir el síntoma dejando intacta la PSP (propenso a esfuerzo crónico y recaídas). El cambio transformacional disuelve y anula la PSP mediante reconsolidación, eliminando la raíz del síntoma sin esfuerzo posterior."
    },
    {
      term: "Trabajo experiencial",
      definition: "Modalidad en la que el cliente habita subjetivamente la realidad emocional de su esquema en tiempo presente y habla desde adentro de ella (no requiere catarsis dramática, pero sí inmersión afectiva y somática real en lugar de charla analítica)."
    },
    {
      term: "Investigación radical (Descubrimiento)",
      definition: "Primera fase metodológica: guía experiencial activa y no interpretativa mediante la cual el cliente choca subjetivamente con los temas y propósitos inconscientes que requieren su síntoma."
    },
    {
      term: "Experiencia de integración",
      definition: "Segunda fase metodológica: hacer que la PSP pase de inconsciente a rutinariamente consciente en la vida diaria, habitando su verdad emocional y su agencia personal sin intentar aún modificarla."
    },
    {
      term: "Pivote hacia la agencia («Conectar hacia arriba»)",
      definition: "Momento clave de integración en que el cliente vincula el propósito profundo recién descubierto con su síntoma concreto y pasa de sentirse víctima pasiva a experimentar que él mismo ejecuta el síntoma con un fin protector."
    },
    {
      term: "Síntesis Pro / Anti",
      definition: "Forma culminante de la integración donde el cliente sostiene simultáneamente el costo doloroso de tener el síntoma (ASP) y la necesidad urgente de conservarlo para evitar un sufrimiento aún peor (PSP)."
    },
    {
      term: "Experiencia de yuxtaposición",
      definition: "Tercera fase metodológica (Transformación): vivencia simultánea en el mismo campo de conciencia de la PSP reactivada (B) y un conocimiento vivo radicalmente incompatible (C), disparando el error de predicción que desbloquea y borra el aprendizaje implícito."
    },
    {
      term: "Reconsolidación de la memoria",
      definition: "Mecanismo neurobiológico innato mediante el cual una memoria emocional implícita reactivada ante una experiencia de discordancia (error de predicción) desbloquea sus sinapsis durante una ventana aproximada de 5 horas, permitiendo su actualización y anulación definitiva."
    },
    {
      term: "Constructo y Presuposición",
      definition: "Representación mental (perceptiva, emocional, somática o verbal) experimentada subjetivamente como «la realidad misma» acerca de cómo funciona el yo, el apego, el poder, el peligro o el deber."
    },
    {
      term: "Lenguaje límbico",
      definition: "Fraseo conciso, visceral, concreto, en primera persona («yo», «tú») y tiempo presente que conecta directamente con la memoria emocional subcortical para declaraciones abiertas y tarjetas entre sesiones."
    }
  ]
};
