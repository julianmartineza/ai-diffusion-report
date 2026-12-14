// Contenido único del informe. Lo usan construir_docx.js (Word) y construir_web.js (página).
// Marcas: [[n]] = nota al pie n; **texto** = negrita.

const INTERACTIVO = "https://claude.ai/artifact/M9V1QbaJCY7Ai3mchJq8dv";

const FUENTES = {
  1: "Microsoft AI Economy Institute. (2026). AI Diffusion Report: Q2 2026 [Informe y conjunto de datos]. Microsoft. https://www.microsoft.com/research/group/aiei/ai-diffusion/",
  2: "Misra, A., Wang, J., McCullers, S., White, K. y Lavista Ferres, J. (2025). Measuring AI diffusion: A population-normalized metric for tracking global AI usage. arXiv. https://doi.org/10.48550/arXiv.2511.02781",
  3: "Anthropic. (2026). Anthropic Economic Index [Datos por país, actualización del 26 de junio de 2026]. https://www.anthropic.com/economic-index",
  4: "Chatterji, A., Cunningham, T., Deming, D. J., Hitzig, Z., Johnston, D., Richmond, A. M., Ong, C., Shan, C. Y. y Wadman, K. (2026). OpenAI Signals v3.0 [Conjunto de datos]. OpenAI. https://openai.com/signals/data-download/",
  5: "Cristia, J. P., Keefer, P., Rocha, N. P. y Volpe Martincus, C. (Eds.). (2026). De la digitalización a la inteligencia artificial: cómo transformar las promesas en productividad. Banco Interamericano de Desarrollo. https://doi.org/10.18235/0014610",
  6: "Filippucci, F. et al. (2026). AI adoption is widespread but still shallow: Evidence from the new Global Economic Survey on AI (OECD Artificial Intelligence Papers, N.° 71). OECD Publishing. https://doi.org/10.1787/ab2795bf-en",
  7: "Our World in Data. (2024). CO2 and greenhouse gas emissions dataset [Variables de PIB y población, basadas en Maddison Project Database]. https://github.com/owid/co2-data",
  8: "La República. (2026, diciembre). Colombia es cuarta de la Ocde en el uso de inteligencia artificial en el trabajo. https://www.larepublica.co/globoeconomia/colombia-es-cuarta-de-la-ocde-en-el-uso-de-inteligencia-artificial-en-el-trabajo-4545387",
  9: "Ecosistema Startup. (2026). Colombia: solo 12,7 % de empresas usa IA, según ILIA 2026. https://ecosistemastartup.com/colombia-solo-127-de-empresas-usa-ia-segun-ilia-2026/",
  10: "Infobae. (2026, 3 de agosto). Colombia adopta IA a toda velocidad: una empresa cada cinco minutos se suma a esta tecnología. https://www.infobae.com/tecno/2026/08/03/colombia-adopta-ia-a-toda-velocidad-una-empresa-cada-cinco-minutos-se-suma-a-la-tendencia/",
};

const PORTADA = {
  titulo: "ANÁLISIS DE LA ADOPCIÓN DE INTELIGENCIA ARTIFICIAL GENERATIVA EN COLOMBIA",
  producto: "Informe de análisis.",
  descripcion: "Documento que reúne siete fuentes públicas sobre el uso de inteligencia artificial generativa (Microsoft, BID, OCDE, Anthropic, OpenAI y Our World in Data) para establecer dónde está Colombia, para qué usa esta tecnología y qué le falta a sus empresas para convertirla en productividad. Incluye el método, los hallazgos, las conclusiones y sus limitaciones.",
  autoria: "SURICATA LABS",
  fecha: "Diciembre 14 de 2026",
};

// Bloques: h2 (con num), h3 (con num), p, bullets, numbered, fig, table, note
const B = [];
const h2 = (num, text) => B.push({ t: "h2", num, text });
const h3 = (num, text) => B.push({ t: "h3", num, text });
const p = (text) => B.push({ t: "p", text });
const ul = (items) => B.push({ t: "bullets", items });
const ol = (items) => B.push({ t: "numbered", items });
const fig = (n, file, title, source) => B.push({ t: "fig", n, file, title, source });
const table = (n, title, head, rows, source, widths) => B.push({ t: "table", n, title, head, rows, source, widths });

// ------------------------------------------------------------------ Resumen
h2("", "Resumen ejecutivo");
p("Este informe responde una pregunta concreta: ¿dónde está Colombia en la adopción de inteligencia artificial (IA) generativa, para qué la usa y qué le falta para convertirla en productividad? Suricata Labs lo preparó en diciembre de 2026 cruzando siete fuentes públicas, publicadas entre junio y diciembre de ese año. La respuesta tiene tres partes.");
ul([
  "**Cuántos la usan depende de cómo se mida.** La telemetría de Microsoft ubica a Colombia como el segundo país de América Latina, con 25,9 % de la población de 15 a 64 años.[[1]] La encuesta de hogares del Banco Interamericano de Desarrollo (BID) la deja en el promedio regional: 34 % de los adultos, puesto 8 de 16.[[5]] Entre los países de la Organización para la Cooperación y el Desarrollo Económicos (OCDE), está entre los últimos.",
  "**Para qué la usan es el hallazgo más sólido.** Tres fuentes independientes coinciden en que quien usa IA en Colombia la usa para trabajar más que en casi cualquier otro país. En ChatGPT, el 37,6 % de los mensajes enviados desde Colombia es de trabajo, el primer lugar de la OCDE (empatado con Australia), y el 53,2 % de esos mensajes le pide a la IA ejecutar una tarea.[[4]]",
  "**Las empresas son el cuello de botella.** Solo el 8 % de las empresas colombianas usaba IA en la última medición oficial, y la barrera principal para adoptarla es la falta de información, no el costo. Con una adopción amplia, Colombia sería el segundo país de la región que más crecería: 5,7 % más de producto interno bruto (PIB) en diez años.[[5]]",
]);
p("La lectura de conjunto es que los trabajadores colombianos ya adoptaron la IA por su cuenta y la usan de forma intensiva. El reto está en dos frentes: que las empresas la integren a sus procesos y que llegue a quienes todavía no la usan, que son sobre todo personas con menos educación formal, mayores de 35 años y trabajadores informales.");

// ------------------------------------------------------------------ 1
h2("1.", "Qué preguntamos y por qué");
h3("1.1", "La pregunta");
p("La conversación pública sobre IA en Colombia mezcla cifras que no se pueden comparar: porcentajes de empresas, de personas, de usuarios de una plataforma. Cada estudio responde una pregunta distinta, y los titulares suelen quedarse con la cifra más llamativa. Este análisis empezó con un solo conjunto de datos, el AI Diffusion Report de Microsoft, y fue sumando fuentes a medida que cada una abría una pregunta nueva. Las preguntas que guiaron el trabajo fueron cinco:");
ul([
  "Qué proporción de la población usa IA generativa y cómo se compara Colombia con la región y el mundo.",
  "Qué tan rápido crece ese uso.",
  "Para qué se usa.",
  "Con qué intensidad la usan quienes la usan.",
  "Qué pasa en las empresas y qué está en juego para la economía.",
]);
h3("1.2", "Cómo se fue construyendo la historia");
p("El análisis avanzó en cuatro etapas, y la última cambió el titular. Primero se leyeron los datos de Microsoft, que ubicaban a Colombia en el segundo lugar de América Latina. Después se cruzaron con los datos de uso de Claude y de ChatGPT, que mostraron un patrón de uso laboral muy marcado. Luego llegó la encuesta de la OCDE, que confirmó ese patrón. Por último, la encuesta de hogares del BID mostró que el segundo puesto regional no se sostiene con otra metodología.");
p("El informe conserva ese recorrido porque explica por qué ninguna fuente basta por sí sola, y porque lo que sobrevive a todas las mediciones es justamente lo más útil para tomar decisiones.");

// ------------------------------------------------------------------ 2
h2("2.", "Cómo lo hicimos");
h3("2.1", "Fuentes");
p("La Tabla 1 resume las siete fuentes. Todas son públicas y la mayoría tiene licencia abierta (Creative Commons Atribución 4.0), lo que permite reutilizarlas citándolas.");
table(1, "Fuentes utilizadas", ["Fuente", "Qué mide", "Cobertura", "Periodo"], [
  ["Microsoft, AI Diffusion Report", "% de personas de 15 a 64 años que usaron IA generativa, estimado con telemetría ajustada", "147 economías", "S1 2025 a T2 2026"],
  ["BID, encuesta LAPOP AmericasBarometer", "% de adultos y de trabajadores que usaron IA, encuesta presencial de hogares", "16 países de la región y Barbados", "Oct. 2025 a may. 2026"],
  ["OCDE, Global Economic Survey on AI", "% de adultos que usa IA, para trabajar y a diario", "62 países, 38 de la OCDE", "Feb. a jul. 2026"],
  ["Anthropic Economic Index", "Uso de Claude por persona y propósito de las conversaciones", "109 países en común", "Jun. 2026"],
  ["OpenAI Signals v3.0", "Uso de ChatGPT por persona, tema, propósito, edad y género (cuentas personales)", "136 países en común", "Abr. a sep. 2026"],
  ["BID, Desarrollo en las Américas 2026", "Exposición a la IA, potencial de PIB, adopción y barreras en empresas", "13 a 25 países", "2018 a 2026"],
  ["Our World in Data", "PIB per cápita (Maddison Project)", "139 países", "2022"],
], "Elaboración propia con base en las fuentes citadas.", [2300, 3200, 1900, 1600]);
h3("2.2", "Procesamiento");
p("Las fuentes se unieron por el código de tres letras de cada país (ISO 3166). Se excluyó la Guayana Francesa, que es territorio francés. Para Claude y ChatGPT se usaron los datos por país que publican Anthropic y OpenAI; en ChatGPT se promediaron los meses de abril a septiembre de 2026 para reducir el ruido.[[3]][[4]] Las cifras del BID y de la OCDE se transcribieron de sus tablas y gráficas, porque no hay microdatos públicos.[[5]][[6]]");
p("Para saber si Colombia está por encima o por debajo de lo esperado se usaron regresiones lineales simples. Por ejemplo, el uso de IA contra el logaritmo del PIB per cápita: la distancia de Colombia a esa línea indica cuánto se aparta de lo que predice su ingreso.[[7]] Para ubicarla dentro de la OCDE se calculó su percentil en cada indicador, de modo que medidas con unidades distintas se pudieran poner en una misma escala.");
h3("2.3", "Cómo leer las cifras");
ul([
  "Las fuentes miden cosas distintas. Microsoft registra si alguien usó IA desde un dispositivo; el BID y la OCDE le preguntan a las personas; Anthropic y OpenAI miden el uso de un solo producto. Ninguna es la cifra verdadera, por eso el informe compara posiciones y no suma valores.",
  "Los periodos de Microsoft no duran lo mismo: los dos primeros son semestres y los dos últimos, trimestres. Una ventana más larga capta más usuarios.",
  "Las encuestas tienen alrededor de 1.000 entrevistados por país. Diferencias de uno o dos puntos entre países no son concluyentes.",
  "Los datos y el procesamiento completos están en un informe interactivo con filtros y en un repositorio con los datos limpios (ver Anexo).",
]);

// ------------------------------------------------------------------ 3
h2("3.", "Primera lectura: Colombia en el grupo de cabeza");
h3("3.1", "Lo que dice Microsoft");
p("Según el AI Diffusion Report, el 25,9 % de los colombianos de 15 a 64 años usó una herramienta de IA generativa en el segundo trimestre de 2026.[[1]] El promedio mundial es 18,8 % y el del Sur Global, 16,2 %. En América Latina solo Costa Rica (29,7 %) aparece por encima, y República Dominicana (25,8 %) y Uruguay (25,7 %) están a décimas. En el mundo, Colombia ocupa el puesto 39 de 147 economías.");
fig(1, "g01_ranking_microsoft", "Uso de IA generativa en América Latina y el Caribe, segundo trimestre de 2026", "Microsoft AI Economy Institute (2026). Elaboración propia.");
p("Microsoft estima esta cifra a partir de telemetría anónima de sus productos, ajustada por la participación de mercado de dispositivos y sistemas operativos, la penetración de internet y la población de cada país.[[2]] Con ese ajuste, Colombia aparece incluso por encima de lo que predice su ingreso: por su PIB per cápita se esperaría 23,2 %, y está 2,7 puntos arriba.[[7]]");
h3("3.2", "Y crece rápido");
p("Entre el primer semestre de 2025 y el segundo trimestre de 2026, el uso en Colombia subió 5,5 puntos, el puesto 28 de 146 en crecimiento. En el último trimestre sumó 1,4 puntos, el doble de la mediana mundial (0,7). La distancia con Costa Rica, que lidera la región, bajó de 4,7 a 3,8 puntos en cuatro mediciones.");
fig(2, "g02_trayectoria", "Evolución del uso de IA generativa en países seleccionados", "Microsoft AI Economy Institute (2026). Elaboración propia. Los dos primeros periodos son semestres y los dos últimos, trimestres.");
p("Con estos datos, el titular parecía claro: Colombia es el segundo país de la región en uso de IA y se acerca al primero. La siguiente fuente lo puso en duda.");

// ------------------------------------------------------------------ 4
h2("4.", "El giro: depende de cómo se mida");
h3("4.1", "La encuesta de hogares del BID");
p("Para su informe Desarrollo en las Américas 2026, el BID incluyó preguntas sobre IA generativa en la encuesta LAPOP AmericasBarometer, que se hace en persona, en los hogares, con unas 1.000 personas por país.[[5]] En ella, el 34 % de los adultos colombianos de 18 a 64 años usó IA generativa en los tres meses previos, frente a un promedio regional de 35 %. Colombia queda en el puesto 8 de 16. Entre los trabajadores, el 25 % la usa para trabajar (puesto 9; promedio 26 %). Argentina (54 %), Chile (52 %) y Uruguay (51 %) encabezan la lista.");
p("Las dos fuentes se parecen poco: la correlación entre sus cifras por país es de apenas 0,48. Microsoft favorece a Colombia, República Dominicana y Panamá; la encuesta del BID favorece al Cono Sur y a Bolivia (Figura 3).");
fig(3, "g03_microsoft_vs_bid", "Uso de IA según Microsoft y según la encuesta de hogares del BID", "Microsoft AI Economy Institute (2026) y BID (2026), Figura 3.9. Elaboración propia.");
h3("4.2", "Qué concluimos");
p("No es posible afirmar que Colombia lidere la región en cuántas personas usan IA. Lo que resiste ambas mediciones es más modesto: Colombia está por encima del promedio mundial y en la mitad alta o media de América Latina, según el método. Por eso el resto del informe deja de lado el ranking y se concentra en una pregunta que sí tiene una respuesta consistente: para qué se usa.");
h3("4.3", "Y en la OCDE, entre los últimos");
p("La encuesta de la OCDE, hecha en 62 países entre febrero y julio de 2026, refuerza la cautela.[[6]] En ella, el 66,9 % de los colombianos encuestados ha usado IA, una cifra en línea con la mayoría de los miembros (60 % a 75 %). Pero solo el 26,6 % la usa para trabajar, el décimo valor más bajo entre los 38 miembros.[[8]] En la telemetría de Microsoft, Colombia es la 28 de los 34 miembros con dato. Entre países más ricos, la adopción colombiana se ve baja.");

// ------------------------------------------------------------------ 5
h2("5.", "Lo que se sostiene: quien usa IA en Colombia la usa para trabajar");
h3("5.1", "Claude: poco uso personal");
p("En las conversaciones con Claude, el asistente de Anthropic, los colombianos dedican el 45,4 % al trabajo, el 30,1 % al estudio y solo el 24,5 % a temas personales.[[3]] Ese uso personal es el séptimo más bajo de 109 países y queda 11,7 puntos por debajo de lo que predice el ingreso del país. Perú, Ecuador y Bolivia muestran el mismo patrón.");
fig(4, "g04_claude_mezcla", "Propósito de las conversaciones con Claude en América Latina", "Anthropic (2026). Elaboración propia. Países ordenados de menor a mayor uso personal.");
h3("5.2", "ChatGPT: trabajo y delegación de tareas");
p("En octubre de 2026, OpenAI publicó datos de uso de ChatGPT por país, a partir de una muestra de un millón de mensajes por mes de cuentas personales.[[4]] Entre abril y septiembre de 2026, el 37,6 % de los mensajes enviados desde Colombia fue de trabajo: puesto 9 de 131 en el mundo, primero de la OCDE (empatado con Australia) y segundo de la región después de Perú. La mediana mundial es 28,4 %.");
p("Cuando los colombianos usan ChatGPT para trabajar, le piden que haga algo, como redactar un texto, programar o armar un documento, en el 53,2 % de los mensajes. La mediana mundial es 45,6 % y Colombia ocupa el puesto 9 de 115. El perfil se completa con dos rasgos: el 59,9 % de los mensajes viene de personas con nombres femeninos (puesto 11 de 123) y el 39,5 % de personas de 25 a 34 años.");
fig(5, "g05_chatgpt_perfil", "Perfil de uso de ChatGPT: Colombia frente a la región y el mundo", "OpenAI Signals v3.0 (2026), promedio de abril a septiembre. Elaboración propia. El género se infiere del nombre.");
p("Algunos de estos rasgos son regionales. Delegar tareas y la mayor presencia femenina aparecen en casi toda América Latina (la mediana regional es 52,8 % y 58,3 %, respectivamente). El peso del trabajo, en cambio, es más propio de Colombia: la mediana de la región es 31,6 %.");
h3("5.3", "La encuesta de la OCDE lo confirma");
p("La OCDE encontró que el 7,46 % de los colombianos usa IA todos los días para trabajar, el cuarto lugar entre 38 países y por encima del promedio de 6 %.[[6]][[8]] Ese puesto tiene un margen de error amplio, porque la muestra colombiana es de unas 1.000 personas encuestadas en línea, en un país donde el 79 % de la población usa internet. Aun así, es la tercera fuente independiente que apunta en la misma dirección: hay relativamente pocos usuarios laborales, pero los que hay usan la IA con frecuencia y para tareas concretas.");

// ------------------------------------------------------------------ 6
h2("6.", "Muchos usuarios, intensidad media");
p("Si la base de usuarios es amplia, ¿la usan con la misma intensidad que en otros países? Los datos sugieren que no del todo. En el ranking de uso de ChatGPT por persona, Colombia ocupa el puesto 56 de 136; por su nivel de adopción se esperaría el 44.[[4]] Queda 12 puestos por debajo. En Claude, en cambio, está donde se espera: tiene un índice de 1,18, es decir, 18 % más uso del que le correspondería por su población en edad de trabajar.[[3]]");
fig(6, "g06_chatgpt_intensidad", "Uso de ChatGPT por persona frente a lo que predice la adopción de cada país", "OpenAI Signals v3.0 (2026) y Microsoft AI Economy Institute (2026). Elaboración propia. Se excluyen Surinam y Guyana, cuyas cifras de Microsoft parecen estimadas.");
p("Uruguay, Chile y Argentina muestran el patrón opuesto: menos usuarios según Microsoft, pero más uso por persona. Dentro de la OCDE el contraste de Colombia es todavía más nítido. Queda en el percentil 24 o menos en todas las medidas de cuántos usan IA y con qué intensidad, y en el percentil 92 o más en todas las de para qué la usan (Figura 7).");
fig(7, "g07_ocde_percentiles", "Posición de Colombia dentro de la OCDE en ocho indicadores", "Microsoft (2026), Anthropic (2026), OpenAI (2026) y OCDE (2026). Elaboración propia. Percentil = 100 × (N − puesto) / (N − 1).");
p("La OCDE tituló su estudio \"la adopción de IA es amplia, pero todavía superficial\". Colombia es un caso particular dentro de ese diagnóstico: la adopción laboral es estrecha, pero quienes la usan lo hacen a fondo.");

// ------------------------------------------------------------------ 7
h2("7.", "Las empresas: el cuello de botella");
h3("7.1", "Lo que está en juego");
p("El BID estimó cuánto crecería el PIB de cada país si la IA se adoptara de forma amplia.[[5]] En su escenario alto, en el que la IA se usa en el 80 % de las tareas expuestas y eleva en 40 % su productividad, Colombia ganaría 5,7 % de PIB acumulado en diez años. Sería la segunda de 13 países, detrás de Argentina (6,1 %). En el escenario bajo, la ganancia sería de apenas 0,3 %.");
fig(8, "g08_pib_potencial", "Aumento acumulado del PIB en diez años con adopción alta de IA", "BID (2026), Tabla 1.1, con base en Douenne, Pedroni y Schweitzer (en preparación). Elaboración propia.");
p("La razón está en la estructura del empleo. El 17,3 % de la masa salarial colombiana está en tareas expuestas a la IA, la quinta proporción más alta de 17 países, por el peso de los empleos profesionales, técnicos y administrativos. El freno es la informalidad: el 60,8 % de los trabajadores no cotiza a la seguridad social, y en esos empleos la exposición a la IA cae a 13,2 %, frente a 20,2 % en el empleo formal.[[5]] La distancia entre 0,3 % y 5,7 % no la decide la tecnología, sino cuánto y qué tan bien se adopte.");
h3("7.2", "La escalera digital");
p("La cifra oficial más reciente sobre empresas viene de la Encuesta de Tecnologías de la Información y las Comunicaciones en Empresas (ENTIC) del Departamento Administrativo Nacional de Estadística (DANE), de 2020, con 21.630 empresas. El 95 % usaba tecnologías digitales básicas, el 13 % intermedias, el 8 % IA y el 4 % big data.[[5]] Las grandes empresas usaban IA hasta tres veces más que las micro, pequeñas y medianas (mipymes), y en servicios la usaba el 14 %, frente a menos del 7 % en manufactura y comercio.");
fig(9, "g09_escalera_digital", "Uso de tecnologías digitales en las empresas colombianas", "DANE, ENTIC 2020, citado en BID (2026), capítulo 13. Elaboración propia.");
p("La IA no se adopta aislada. El BID encuentra que las empresas bien digitalizadas tienen 4,5 veces más probabilidad de usarla, porque llega a las que ya tienen datos, sistemas integrados y rutinas digitales.[[5]] El dato del DANE es anterior a ChatGPT, así que la adopción actual es mayor: encuestas privadas de 2026 la ubican entre 12,7 % y 42 %, según cómo se defina,[[9]][[10]] y solo el 18 % de las empresas tiene una estrategia completa de IA.[[10]]");
h3("7.3", "La barrera es de conocimiento");
p("En la encuesta del BID a 1.549 empresas de la región, el principal obstáculo para adoptar IA es la falta de información (42 %), muy por encima de los costos (24 %), la conectividad o la calidad de los datos (15 %) y las habilidades técnicas (12 %).[[5]] Entre las personas que no usan IA ocurre algo parecido: el 41 % dice que no la necesita, el 25 % que no sabe usarla y el 14 % que no sabía que existía. Ocho de cada diez personas que no la usan tienen un problema de conocimiento, no de acceso ni de rechazo.");
fig(10, "g10_barreras", "Barreras para adoptar IA: empresas y personas", "BID (2026), Figuras 13.7 (ConnectAmericas, 2025) y 3.13 (LAPOP 2025-26). Promedios regionales. En rosa, las barreras de conocimiento.");
p("La brecha también es demográfica. En la región, el 62 % de los adultos con educación universitaria usa IA, frente al 6 % de quienes tienen primaria o menos. Entre los jóvenes de 18 a 34 años la usa el 50 %; entre los mayores de 55, el 12 %.[[5]]");

// ------------------------------------------------------------------ 8
h2("8.", "Conclusiones");
ol([
  "**El puesto de Colombia en la región no es un dato firme.** Según el método, va del segundo lugar (Microsoft) al octavo (encuesta del BID), y en la OCDE está entre los últimos. Cualquier comunicación que afirme que Colombia lidera la adopción de IA en América Latina debería matizarse.",
  "**El uso laboral intensivo sí es un dato firme.** ChatGPT, Claude y la encuesta de la OCDE coinciden: quien usa IA en Colombia la usa para trabajar, y para delegar tareas, más que en casi cualquier otro país. Es el rasgo distintivo del país y el punto de partida más útil para cualquier estrategia.",
  "**La brecha está entre las personas y las empresas.** Los trabajadores adoptaron la IA por su cuenta; las empresas, en su mayoría, no la han integrado a sus procesos ni tienen una estrategia para hacerlo. Los datos de ChatGPT, que solo cubren cuentas personales, sugieren que buena parte de ese uso laboral ocurre fuera de las herramientas y reglas de la organización.",
  "**La barrera principal es de conocimiento, no de costo.** Falta información sobre para qué sirve la IA y cómo usarla, tanto en empresas como en personas. Es la barrera más barata de bajar.",
  "**Hay mucho en juego y la informalidad lo limita.** Colombia tiene la estructura de empleo para ganar más que casi todos sus vecinos, pero la mayoría de sus trabajadores está en empleos informales poco expuestos a la IA.",
  "**El margen está en profundizar y en ampliar.** Profundizar es llevar el uso individual a procesos de empresa. Ampliar es llegar a quienes hoy no usan IA: personas con menos educación formal, mayores de 35 años, población rural y mipymes.",
]);

// ------------------------------------------------------------------ 9
h2("9.", "Qué hacer con estos hallazgos");
p("Las conclusiones sugieren líneas de acción distintas según quién las tome.");
ul([
  "**Empresas.** Partir de lo que los empleados ya hacen con IA: identificar esos usos, llevarlos a herramientas corporativas con reglas claras de privacidad y convertir los más frecuentes en procesos. Antes de comprar soluciones avanzadas, revisar los escalones digitales intermedios (datos ordenados, sistemas integrados), que son la condición para que la IA rinda.",
  "**Gremios, cámaras de comercio y entidades públicas.** Atacar la barrera de información con casos de uso concretos por sector y demostraciones prácticas, sobre todo para mipymes. Medir la adopción empresarial con más frecuencia: el último dato oficial es de 2020.",
  "**Programas de formación.** Diseñar para un usuario que ya trabaja con IA y quiere profundizar, y en paralelo para quien no sabe por dónde empezar. El primero necesita integración a procesos; el segundo, alfabetización básica.",
]);
p("Para Suricata Labs, el hallazgo central orienta su oferta: el mercado colombiano no necesita que le expliquen qué es la IA, sino ayuda para pasar del uso individual a la adopción organizada.");

// ------------------------------------------------------------------ 10
h2("10.", "Limitaciones");
ul([
  "No hay datos de uso de IA por departamento ni por ciudad. Microsoft publica cifras subnacionales solo para Estados Unidos.",
  "Las cifras de uso no miden la frecuencia ni la calidad, salvo la encuesta de la OCDE. \"Usó IA\" cuenta igual a quien la usa a diario y a quien la probó una vez.",
  "Claude y ChatGPT son productos con públicos propios. Sus datos describen a sus usuarios, no a todos los usuarios de IA del país, y ChatGPT excluye las cuentas empresariales.",
  "Las cifras del BID y de la OCDE se transcribieron de sus publicaciones. Los puestos de la OCDE se tomaron del orden de sus gráficas, y las cifras exactas de Colombia, de la prensa.",
  "El dato oficial de empresas es de 2020 y las barreras son promedios regionales, sin desagregación para Colombia.",
  "Las estimaciones de PIB son simulaciones con supuestos, no pronósticos. Las relaciones entre variables son correlaciones y no prueban causalidad.",
]);

// ------------------------------------------------------------------ Anexo
h2("", "Anexo. Datos e informe interactivo");
p("Todos los gráficos de este documento se construyeron con datos públicos procesados por Suricata Labs. El informe interactivo permite filtrar por región, nivel de ingreso y pertenencia a la OCDE, cambiar de métrica y consultar las tablas completas de cada gráfica: " + INTERACTIVO);
p("Los datos limpios (146 países, 29 variables), las fuentes originales en PDF y el código están en el repositorio del proyecto, en la carpeta analisis_colombia.");

module.exports = { B, FUENTES, PORTADA, INTERACTIVO };
