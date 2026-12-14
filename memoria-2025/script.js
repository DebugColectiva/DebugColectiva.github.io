const LADY = '<svg class="lady" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="9" r="6" fill="#d6213a"/><path d="M8 3v12" stroke="#000"/><circle cx="8" cy="3.5" r="2.4" fill="#000"/><circle cx="5.5" cy="8" r="1.2" fill="#000"/><circle cx="10.5" cy="8" r="1.2" fill="#000"/><circle cx="5.8" cy="11.8" r="1" fill="#000"/><circle cx="10.2" cy="11.8" r="1" fill="#000"/></svg>';
const FOLDER = '<svg viewBox="0 0 44 38" aria-hidden="true"><path d="M2 6h14l4 4h22v24H2z" fill="#c9a133" stroke="#6b5214"/><path d="M2 13h40v21H2z" fill="#f4cf5d" stroke="#6b5214"/><path d="M4 15h36" stroke="#fff3c4"/></svg>';
const DOC = '<svg viewBox="0 0 44 38" aria-hidden="true"><path d="M10 2h18l7 7v27H10z" fill="#fff" stroke="#333"/><path d="M28 2v7h7" fill="#ddd" stroke="#333"/><path d="M14 15h17M14 20h17M14 25h12" stroke="#7a1630"/></svg>';
const TERM = '<svg viewBox="0 0 44 38" aria-hidden="true"><rect x="3" y="4" width="38" height="28" fill="#000" stroke="#c3c3c3" stroke-width="2"/><path d="M8 12l5 4-5 4M16 21h8" stroke="#f4cf5d" stroke-width="2" fill="none"/></svg>';
const IMG = '<svg viewBox="0 0 44 38" aria-hidden="true"><rect x="4" y="5" width="36" height="28" fill="#fff" stroke="#333"/><path d="M7 30l10-12 7 8 5-5 8 9z" fill="#2b8a7e"/><circle cx="31" cy="12" r="3" fill="#f4cf5d"/></svg>';

/* ====== CONTENIDO: edita aquí cada carpeta ====== */
const PH = t => `<div class="todo">✎ Por completar: ${t}</div>`;
const gallery = (labels) => `<div class="grid">${labels.map((l,i)=>`<div class="card c${(i%4)+1}"><i>${l}</i></div>`).join('')}</div>`;

/* ficha de persona: [nombre, cargo, cargo en inglés, foto, linkedin]
   la foto va en img/equipo/ (cuadrada, ej. 'equipo/carolina.jpg'); si se deja '' se muestra la inicial */
const persona = en => ([n,r,re,foto,u]) => `<div class="person">
  <div class="avatar">${n[0]}${foto ? `<img src="img/${foto}" alt="${en?'Photo of':'Foto de'} ${n}" onerror="this.remove()">` : ''}</div>
  <b><a href="${u}" target="_blank" rel="noopener">${n}</a></b><small>${en?re:r}</small></div>`;

/* quienes sentaron las bases (se usa en español e inglés) */
const BASES = [['Carolina Saavedra','https://www.linkedin.com/in/carolina-saavedra-pena/'],
  ['Susana Chang','https://www.linkedin.com/in/susana-chang-97697424/'],
  ['Lesly Flores','https://www.linkedin.com/in/lesly-flores-008232114/'],
  ['Melissa Navarro','https://www.linkedin.com/in/melissanavarroreyes/'],
  ['Emily Saavedra','https://www.linkedin.com/in/emily-saave-dra/'],
  ['Sarita Cusi','https://www.linkedin.com/in/sarita-cusi-a9ab59139/'],
  ['Greta Góngora','https://www.linkedin.com/in/greta-gongora/']]
  .map(([n,u])=>`<li><a href="${u}" target="_blank" rel="noopener">${n}</a></li>`).join('');

/* participantes y mentoras del piloto (se usan en español e inglés) */
const lista = arr => arr.map(([n,u])=>`<li><a href="${u}" target="_blank" rel="noopener">${n}</a></li>`).join('');
const PARTICIPANTES = lista([['Alexandra Otero Flores','https://www.linkedin.com/in/alexandra-otero-flores-31937214a/'],
  ['Anny Pacheco','https://www.linkedin.com/in/anny-nohelia-pacheco-mollo-a50b52314/'],
  ['Antonella Guerrero','https://www.linkedin.com/in/antonella-guerrero/'],
  ['Marcia León Eulogio','https://www.linkedin.com/in/marcialeoneulogio/'],
  ['María Grazia Ruiz-Pasapera','https://www.linkedin.com/in/mariagraziaruiz/'],
  ['Rocio Silvero','https://www.linkedin.com/in/rocio-silvero/'],
  ['Zaragoza Limachi','https://www.linkedin.com/in/zaragozalimachioscco/']]);
const MENTORAS = lista([['Lesly Flores','https://www.linkedin.com/in/lesly-flores-008232114/'],
  ['Adriana Morales','https://www.linkedin.com/in/adriana-morales-tremolada/'],
  ['Aileen Agüero García','https://www.linkedin.com/in/aileen-ag%C3%BCero-garc%C3%ADa-24634a4/'],
  ['Ioanna Gallo','https://www.linkedin.com/in/ioannagallo/'],
  ['Yurfa Toralva','https://www.linkedin.com/in/yurfa-lizeth-toralva-ramos-06232000c/'],
  ['Karla Carrillo','https://www.linkedin.com/in/karla-carrillo/']]);

/* proyectos finales: [participante, título original, traducción al inglés, enlace] */
const PROYECTOS = [
  ['Antonella Guerrero','Evaluación de Impacto - Programa "Pásate a Led" (GCBA)','Impact Evaluation – "Pásate a Led" Program (GCBA)','https://lnkd.in/eiJWp4PJ'],
  ['Zaragoza Limachi','¿Afecta la Feminización del Trabajo el Crecimiento Económico?','Does the Feminization of Work Affect Economic Growth?','https://lnkd.in/eZ9Htfms'],
  ['Alexandra Otero Flores','ENARES: Indicadores del programa presupuestal de reducción de violencia contra la mujer','ENARES: Indicators for the budget program to reduce violence against women','https://lnkd.in/eazPU5Mi'],
  ['Rocio Silvero','Educación Técnica y Género en Paraguay','Technical Education and Gender in Paraguay','https://lnkd.in/ee5vy_Ud'],
  ['María Grazia Ruiz-Pasapera','Resúmenes liderazgo político','Political leadership summaries','https://lnkd.in/eyHbY3cM'],
  ['Marcia León Eulogio','Visualizador de Conflictos','Conflict Visualizer','https://lnkd.in/eNJYXWSN']];
const proyectosLista = en => PROYECTOS.map(([n,t,te,u])=>`<li style="margin-bottom:8px"><b>${n}</b><br><a href="${u}" target="_blank" rel="noopener">🔗 ${t}</a>${en ? `<br><small style="color:var(--muted)"><i>${te}</i></small>` : ''}</li>`).join('');

/* fichas de Equipo.exe: [nombre, cargo, cargo en inglés, foto, linkedin] */
const EQUIPO = [['Carolina Saavedra','Dirección general','Executive Director','equipo/carolina.jpg','https://www.linkedin.com/in/carolina-saavedra-pena/'],
           ['Susana Chang','Diseño del programa y asesoría','Program Design & Advisory','equipo/susana.jpg','https://www.linkedin.com/in/susana-chang-97697424/'],
           ['Melissa Navarro','Diseño del programa y enfoque de género','Program Design & Gender Approach','equipo/melissa.jpg','https://www.linkedin.com/in/melissanavarroreyes/'],
           ['Sarita Cusi','Facilitadora técnica','Technical Facilitator','equipo/sarita.jpg','https://www.linkedin.com/in/sarita-cusi-a9ab59139/'],
           ['Greta Góngora','Facilitadora técnica','Technical Facilitator','equipo/greta.jpg','https://www.linkedin.com/in/greta-gongora/'],
           ['Emily Saavedra','Apoyo en diseño y soporte técnico','Design & Technical Support','equipo/emily.jpg','https://www.linkedin.com/in/emily-saave-dra/'],
           ['Estelita Landa','Apoyo en diseño y soporte técnico','Design & Technical Support','equipo/estelita.jpg','https://www.linkedin.com/in/estelita-landa-oliva-43167b385/'],
           ['Lesly Flores','Coordinación y mentora','Coordinator & Mentor','equipo/lesly.jpg','https://www.linkedin.com/in/lesly-flores-008232114/']];
const MENTORAS_FICHAS = [['Lesly Flores','Mentora','Mentor','equipo/lesly.jpg','https://www.linkedin.com/in/lesly-flores-008232114/'],
           ['Adriana Morales','Mentora','Mentor','equipo/adriana.jpg','https://www.linkedin.com/in/adriana-morales-tremolada/'],
           ['Aileen Agüero García','Mentora','Mentor','equipo/mujer_alt.jpg','https://www.linkedin.com/in/aileen-ag%C3%BCero-garc%C3%ADa-24634a4/'],
           ['Ioanna Gallo','Mentora','Mentor','equipo/ioanna.jpg','https://www.linkedin.com/in/ioannagallo/'],
           ['Yurfa Toralva','Mentora','Mentor','equipo/yurfa.jpg','https://www.linkedin.com/in/yurtoralva/'],
           ['Karla Carrillo','Mentora y capacitadora en género','Mentor & Gender Trainer','equipo/karla.jpg','https://www.linkedin.com/in/karla-carrillo/']];

const ITEMS = [
  { id:'bienvenida', label:'Bienvenida.txt', icon:DOC, w:460, h:440, x:300, y:40,
    html:`<p class="kicker">MEMORIA 2025</p>
      <h1>hola, somos Debug Colectiva.</h1>
      <p>Somos una iniciativa y comunidad liderada por mujeres que busca visibilizar, documentar y fortalecer el trabajo de mujeres profesionales y estudiantes de Ciencias Sociales, especialmente de quienes hacen investigación aplicada en contextos reales, con enfoques cuantitativos, cualitativos y mixtos.</p>
      <p>Este escritorio es nuestra <b>Memoria 2025</b>: la historia de cómo empezó todo. Desde una pregunta (<i>¿dónde están los repositorios de las mujeres?</i>) hasta nuestro primer programa piloto.</p>
      <h3>📂 Ruta de lectura</h3>
      <ol>
        <li>Primeras reuniones</li>
        <li>Diagnóstico</li>
        <li>Grupo focal</li>
        <li>Webinar</li>
        <li>Diseño Debug Colectiva</li>
        <li>Piloto</li>
        <li>Proyectos destacados</li>
      </ol>
      <p>Y para conocernos más: <b>Recursos</b>, <b>Equipo.exe</b>, <b>MS-Dos Habilidades</b> y <b>contacto.txt</b>.</p>
      <p><i>Haz doble clic (o un toque, en el celular) en cada carpeta para abrirla.<span class="solo-pc"> Puedes arrastrar las ventanas por su barra de título.</span></i></p>` },

  { id:'reuniones', label:'Primeras reuniones', icon:FOLDER, w:540, h:440,
    html:`<p class="kicker">ETAPA 01 · MAYO 2025</p><h1>primeras reuniones</h1>
      <p><i>¿Cómo identificamos el problema y armamos la propuesta inicial?</i></p>
      <p>Todo empezó con una inquietud: al revisar perfiles en GitHub, notamos que las mujeres de Ciencias Sociales y Economía casi no compartían su trabajo. Esa conversación se convirtió en el impulso para organizarnos.</p>
      <p>Nos reuníamos de forma virtual, desde <b>Perú y México</b>. Al principio nos llamábamos <b>Women in GitHub</b>, y desde entonces teníamos un objetivo claro: que más mujeres ocupen espacios digitales.</p>
      <h3>Quienes sentaron las bases</h3>
      <ul>
        ${BASES}
      </ul>` },

  { id:'diagnostico', label:'Diagnóstico', icon:FOLDER, w:580, h:500,
    html:`<p class="kicker">ETAPA 02</p><h1>diagnóstico</h1>
      <h3>Problema identificado</h3>
      <ul>
        <li>Se revisaron 50 perfiles de GitHub entre hombres y mujeres con formación en Economía, Ciencias Sociales y Data Science.</li>
        <li>En GitHub, los hombres suelen publicar más repositorios de sus clases, trabajos de código y experiencias, mientras que las mujeres suelen publicar artículos.</li>
        <li>En LinkedIn, perfiles similares (Economía o Sociología cuantitativa) muestran la misma brecha en código, talleres y conferencias.</li>
        <li>La diferencia: los hombres comparten y visibilizan más su trabajo.</li>
        <li>Sí hay mujeres con repositorios, pero sobre todo en desarrollo web, casi no en Data Science, Economía u otras Ciencias Sociales.</li>
      </ul>
      <p><i>¿Por qué las mujeres no lo hacen? ¿Cuánto tiempo toma? ¿Se pierden oportunidades por no visibilizar su trabajo?</i></p>
      <h3>¿Qué podemos hacer?</h3>
      <ul>
        <li><b>Espacio 1:</b> recopilar experiencias y datos de por qué las mujeres no publican sus códigos (tiempo, manejo de GitHub, desconocimiento de su importancia). Dar ideas y herramientas gratuitas para crear su propio repositorio. Visibilizar referentes mujeres en el área.</li>
        <li><b>Espacio 2:</b> taller gratuito de 2 horas para 5 personas enseñando Git y GitHub, cómo armar un perfil atractivo y qué repositorios crear.</li>
      </ul>
      <h3>Beneficios de tener un portafolio</h3>
      <ul>
        ${['Visibilidad ante la comunidad','Aplicar a diferentes oportunidades laborales','Ser un referente para otros colegas','Networking','Perfeccionar habilidades','Compartir con la comunidad','Reconocimiento','Mantener la cancha equilibrada'].map(b=>`<li>${b}</li>`).join('')}
      </ul>` },

  { id:'webinar', label:'Webinar', icon:FOLDER, w:600, h:540,
    html:`<p class="kicker">ETAPA 04 · 18 DE SEPTIEMBRE DE 2025</p><h1>webinar</h1>
      <p><i>"Código y Análisis: Cómo GitHub impulsa tu investigación en Ciencias Sociales"</i></p>
      <img src="img/webinar_flyer.png" alt="Flyer del webinar Código y Análisis: ¿Cómo GitHub impulsa tu investigación en Ciencias Sociales? Jueves 18 de setiembre, 7:00 pm. Organizado por Debug Colectiva" style="width:100%;max-width:340px;height:auto;border:1px solid #333;display:block;margin:0 auto">
      <p style="margin-top:12px">Nuestro primer evento abierto. La convocatoria se hizo principalmente por LinkedIn y Twitter.</p>
      <h3>¿Qué vimos?</h3>
      <ul>
        <li><b>¿Por qué tener un portafolio?</b> Visibilidad profesional, status y confianza en espacios con pocos referentes femeninos, y una cultura de colaboración que forma redes.</li>
        <li><b>¿Qué son Git y GitHub?</b> Git es un sistema de control de versiones; GitHub, una plataforma para alojar código y proyectos. No es solo para "devs hardcore": sirve para scripts de análisis, informes reproducibles, visualizaciones y documentación de investigación.</li>
        <li><b>¿Qué podemos publicar?</b> Scripts y notebooks (R, Python, Stata, SPSS), informes reproducibles, dashboards con Shiny o Streamlit, guías paso a paso, materiales de enseñanza, papers reproducibles y diarios de investigación.</li>
        <li><b>Otras formas de publicar:</b> Google Sites, Notion, WordPress, Wix y LinkedIn.</li>
        <li><b>¿Dónde están los repositorios de las mujeres?</b> Presentamos Debug Colectiva: un espacio técnico y también emocional y comunitario, con mentorías para aprender Git y GitHub y perder el miedo a mostrar nuestro trabajo.</li>
      </ul>
      <p><i>"Publicar es poder. Mostrar lo que haces no es arrogancia: es construir camino para ti y para otras."</i></p>
      <div class="stats">
        <div class="stat"><b>108</b><small>personas inscritas</small></div>
        <div class="stat"><b>12</b><small>países</small></div>
        <div class="stat"><b>33</b><small>asistentes conectados</small></div>
      </div>
      <h3>¿Quiénes se inscribieron?</h3>
      <ul>
        <li><b>Género:</b> 56.5% hombres · 43.5% mujeres</li>
        <li><b>Países:</b> Perú 44% · México 28% · Colombia 7% · Argentina 5% · Ecuador 4% · Venezuela 3% · Brasil 3% · Chile 2% · España 2% · Panamá, Uruguay y Rep. Dominicana 1% c/u</li>
        <li><b>Carreras:</b> Economía 39% · Ciencia Política y Políticas Públicas 18% · Sociología 10% · otras áreas 33%</li>
        <li><b>Edad:</b> promedio 32 años; el grupo más grande, de 25 a 29 años</li>
        <li><b>Ocupación:</b> trabaja 54% · trabaja y estudia 24% · estudia 17% · no trabaja ni estudia 6%</li>
      </ul>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin:6px 0 12px">
        <img src="img/webinar_8.jpeg" alt="Captura de la sesión del webinar con participantes conectadas" style="width:100%;height:auto;border:1px solid #333;display:block">
        <img src="img/webinar_10.jpeg" alt="Lámina ¿Dónde están los repositorios de las mujeres? durante el webinar" style="width:100%;height:auto;border:1px solid #333;display:block">
      </div>
      <p>🔗 <a href="https://drive.google.com/drive/folders/16lFviEwpo58AqtC28-JUPQ5rSVQO4QP9" target="_blank" rel="noopener"><b>Ver diapositivas</b></a></p>` },

  { id:'grupo-focal', label:'Grupo focal', icon:FOLDER, w:580, h:520,
    html:`<p class="kicker">ETAPA 03 · 2 DE JULIO DE 2025</p><h1>grupo focal</h1>
      <p><b>Participantes:</b> se invitó a 12 mujeres profesionales de Ciencias Sociales de distintas partes de Latinoamérica (Colombia, México y, en su mayoría, Perú); asistieron 10. La mitad ya tenía cuenta o portafolio activo en GitHub, la otra mitad no.</p>
      <p><b>Uso de GitHub entre las asistentes:</b> de las 10, 5 tenían cuentas activas; varias de las que sí usaban GitHub lo conocieron por colegas varones.</p>
      <img src="img/grupo_focal.jpg" alt="Ilustración de una videollamada con seis mujeres sonriendo" style="width:100%;height:auto;border:1px solid #333;margin:6px 0 4px;display:block">
      <p style="font-size:12px;opacity:.75;margin:0 0 12px"><i>Ilustración generada con IA para resguardar la privacidad de las participantes.</i></p>
      <h3>Barreras identificadas</h3>
      <ul>
        <li><b>Tiempo y conocimiento:</b> armar un repositorio toma entre 4 y 8 horas; es la barrera más citada.</li>
        <li><b>Miedo al juicio y la exposición:</b> dudas sobre si lo que publican "vale la pena" o es suficientemente valioso.</li>
        <li><b>Presión de género:</b> exigencia constante de demostrar capacidad técnica por ser mujer; comentarios paternalistas de colegas hombres frente al manejo de datos.</li>
        <li><b>Restricciones institucionales:</b> quienes trabajan en el sector público no siempre pueden compartir su trabajo por temas legales o de las bases de datos que usan.</li>
        <li><b>Capa adicional para mujeres latinas</b>, según se comentó en la sesión.</li>
        <li><b>Falta de referentes:</b> pocas mujeres visibles en GitHub, lo que refuerza la sensación de aislamiento.</li>
      </ul>
      <h3>Lo que pidieron</h3>
      <ul>
        <li>Formar parte de una comunidad de apoyo y pertenencia, no solo un espacio técnico.</li>
        <li>Guías accesibles: manuales, tutoriales, videos paso a paso.</li>
        <li>Mentoría y espacios para consultas en tiempo real.</li>
        <li>Validación entre pares — grupos de apoyo con encuentros periódicos.</li>
      </ul>
      <p><b>Caso destacado:</b> una participante compartió videos pese al miedo inicial y recibió retroalimentación casi completamente positiva — se vuelve un caso inspirador citado por varias.</p>
      <p><b>Conclusión del grupo:</b> el factor clave a resolver es tiempo + conocimiento + confianza, y los programas de mentoría aparecen como la palanca más mencionada para cerrar la brecha.</p>` },

  { id:'piloto', label:'Piloto', icon:FOLDER, w:620, h:560, xr:60, y:230,
    html:`<p class="kicker">ETAPA 06 · SEPTIEMBRE – NOVIEMBRE 2025</p><h1>piloto</h1>
      <p><i>Programa Debug Colectiva. Nuestro primer programa gratuito, virtual y con enfoque de género, para mujeres de Latinoamérica.</i></p>
      <p><b>Dirección del programa:</b> <a href="https://www.linkedin.com/in/carolina-saavedra-pena/" target="_blank" rel="noopener">Carolina Saavedra</a></p>
      <p><b>Asesoría:</b> <a href="https://www.linkedin.com/in/susana-chang-97697424/" target="_blank" rel="noopener">Susana Chang</a></p>
      <p><b>Soporte técnico transversal:</b> <a href="https://www.linkedin.com/in/emily-saave-dra/" target="_blank" rel="noopener">Emily Saavedra</a> y <a href="https://www.linkedin.com/in/estelita-landa-oliva-43167b385/" target="_blank" rel="noopener">Estelita Landa</a></p>

      <h3>1. La convocatoria</h3>
      <img src="img/piloto_flyer.png" alt="Flyer de la convocatoria: GitHub para mujeres en Ciencias Sociales, programa gratuito. Postula hasta el 26 de setiembre" style="width:100%;max-width:340px;height:auto;border:1px solid #333;display:block;margin:0 auto 12px">
      <p>Al cierre del webinar abrimos la convocatoria, con postulaciones hasta el 26 de septiembre.</p>
      <div class="stats">
        <div class="stat"><b>45</b><small>postulaciones</small></div>
        <div class="stat"><b>7</b><small>países</small></div>
        <div class="stat"><b>7</b><small>participantes seleccionadas</small></div>
      </div>
      <ul>
        <li><b>Postulaciones por país:</b> Perú 34 · Chile 4 · Colombia 2 · Argentina 2 · Ecuador 1 · Paraguay 1 · Brasil 1</li>
        <li><b>Perfil:</b> en su mayoría economistas y sociólogas, con una edad promedio de 29 años; 2 de cada 3 trabajaban al postular.</li>
      </ul>

      <h3>2. La selección</h3>
      <ul>
        <li><b>Evaluación anónima:</b> las revisoras no tenían información identificable de las postulantes, solo un código. La selección se basó únicamente en el mérito y en el proyecto presentado.</li>
        <li>Cada postulación fue calificada por <b>dos revisoras</b> y se promediaron sus notas.</li>
        <li><b>No se necesitaba experiencia previa en programación:</b> no buscábamos que supieran programar, sino que tuvieran un proyecto que publicar.</li>
      </ul>
      <p><b>¿Qué evaluamos?</b> La motivación de cada postulante, el proyecto que quería publicar y su impacto social, su disponibilidad para asistir a las sesiones, su disposición a compartir su trabajo y enfrentar inseguridades, y los logros que esperaba alcanzar.</p>
      <p>Seleccionamos a <b>7 participantes</b> de <b>Lima y Cusco (Perú), Argentina y Paraguay</b>.</p>
      <p><b>Nuestras participantes:</b></p>
      <ul>
        ${PARTICIPANTES}
      </ul>

      <h3>3. Talleres técnicos</h3>
      <p><b>Facilitadoras:</b> <a href="https://www.linkedin.com/in/greta-gongora/" target="_blank" rel="noopener">Greta Góngora</a> y <a href="https://www.linkedin.com/in/sarita-cusi-a9ab59139/" target="_blank" rel="noopener">Sarita Cusi</a></p>
      <p>Dos talleres de 2 horas cada uno, con un producto final para cada participante: <b>un repositorio público que pueda mostrar como portafolio</b>.</p>
      <p><b>Taller 1: Introducción a Git y GitHub para ciencias sociales</b></p>
      <ul>
        <li>¿Por qué Git y GitHub en ciencias sociales? ¿Y dónde estamos las científicas sociales?</li>
        <li>Instalación de Git Bash y VS Code, y creación de la cuenta en GitHub.</li>
        <li>Conceptos clave en lenguaje sencillo: <i>repositorios</i> = carpetas inteligentes en la nube · <i>commits</i> = guardar cambios con historia · <i>push/pull</i> = sincronizar con la nube.</li>
        <li>Primeros comandos en la terminal y creación del token personal.</li>
        <li>Ejercicio guiado: crear un repositorio y subir el primer archivo.</li>
      </ul>
      <p><b>Taller 2: Aplicaciones prácticas en proyectos sociales</b></p>
      <ul>
        <li>Clonar repositorios y colaborar en equipo (pull requests, issues).</li>
        <li>Markdown y README.md para explicar nuestros proyectos.</li>
        <li>GitHub como portafolio: un perfil atractivo y un proyecto de investigación publicado (datos + scripts + informe).</li>
        <li>Extra: GitHub Pages para publicar un sitio sencillo.</li>
        <li>Cierre: networking entre participantes, que se siguieron mutuamente en GitHub.</li>
      </ul>
      <div style="background:#000;color:#f4cf5d;font-family:'IBM Plex Mono',monospace;font-size:12px;padding:8px 10px;margin:4px 0 12px;line-height:1.6">git init<br>git add .<br>git commit -m "mi primer commit"<br>git push</div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin:6px 0 12px">
        <img src="img/tallerG_1.jpeg" alt="Portada del Taller 1: Git y GitHub para Científicas Sociales" style="width:100%;height:auto;border:1px solid #333;display:block">
        <img src="img/tallerG_2.jpeg" alt="Lámina Nuestra Meta: aplicar Git y GitHub a cualquier proyecto" style="width:100%;height:auto;border:1px solid #333;display:block">
        <img src="img/tallerG_3.jpeg" alt="Lámina ¿Qué es Git Bash? durante el taller" style="width:100%;height:auto;border:1px solid #333;display:block">
        <img src="img/tallerG_4.jpeg" alt="Lámina Vamos a crear nuestro token durante el taller" style="width:100%;height:auto;border:1px solid #333;display:block">
      </div>
      <h3>4. Espacios colaborativos</h3>
      <p><b>Abriendo el Código y Código Abierto</b>, a cargo de <a href="https://www.linkedin.com/in/melissanavarroreyes/" target="_blank" rel="noopener">Melissa Navarro</a></p>
      <p>Fueron espacios seguros, donde las participantes compartieron cómo se sentían, sus miedos y sus expectativas, y construyeron juntas un pacto de cuidado. Cada una dejó su primer <i>commit</i>:</p>
      <div style="background:#000;color:#f4cf5d;font-family:'IBM Plex Mono',monospace;font-size:12px;padding:8px 10px;margin:4px 0 12px;line-height:1.6">commit -m "Tengo miedo, pero voy a intentarlo."</div>
      <p><b>Código en Marcha</b>, dirigido por <a href="https://www.linkedin.com/in/carolina-saavedra-pena/" target="_blank" rel="noopener">Carolina Saavedra</a> y diseñado por <a href="https://www.linkedin.com/in/melissanavarroreyes/" target="_blank" rel="noopener">Melissa Navarro</a></p>
      <p>Un espacio para practicar y darse feedback entre ellas. Trabajaron en sus README con Markdown, personalizaron su Octocat y revisaron juntas sus avances.</p>
      <img src="img/octocats/octocat_juntas.jpg" alt="Cuatro Octocats personalizados, juntos y abrazándose" style="width:100%;max-width:420px;height:auto;display:block;margin:6px auto 12px">
      <h3>5. Mentorías</h3>
      <p>Durante todo el programa, cada participante tuvo una <b>mentora</b> que la acompañó con <b>3 horas de mentoría personalizada</b>, agendadas a su ritmo. Las mentorías fueron un espacio para avanzar en su proyecto, resolver dudas y también trabajar la confianza para mostrar su trabajo. Además, cada participante estuvo acompañada por un miembro del equipo de Debug Colectiva. Las mentoras recibieron previamente la capacitación en género y coaching.</p>
      <p><b>Nuestras mentoras:</b></p>
      <ul>
        ${MENTORAS}
      </ul>
      <h3>6. Clausura</h3>
      <p>Cerramos el programa con la presentación de <b>6 proyectos finales</b>. Las participantes no solo mostraron sus proyectos: también compartieron cuáles fueron sus propios retos en el camino y qué aprendieron en Debug Colectiva.</p>
      <p>Puedes ver sus trabajos en la carpeta <b>📂 Proyectos destacados</b>.</p>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin:6px 0 12px">
        <img src="img/clausura_1.jpeg" alt="Foto grupal de la clausura en videollamada, con participantes, mentoras y equipo" style="width:100%;height:auto;border:1px solid #333;display:block">
        <img src="img/clausura_2.jpeg" alt="Una participante presenta cómo surgió su repositorio durante la clausura" style="width:100%;height:auto;border:1px solid #333;display:block">
      </div>` },

  { id:'proyectos', label:'Proyectos destacados', icon:FOLDER, w:560, h:480,
    html:`<p class="kicker">PROYECTOS</p><h1>proyectos destacados</h1>
      <p>Proyectos finales de las participantes del programa piloto.</p>
      <ul>
        ${proyectosLista(false)}
      </ul>` },

  { id:'diseno', label:'Diseño', icon:FOLDER, w:620, h:560,
    html:`<p class="kicker">ETAPA 05</p><h1>diseño debug colectiva</h1>
      <p><i>Diseño a cargo de <a href="https://www.linkedin.com/in/melissanavarroreyes/" target="_blank" rel="noopener">Melissa Navarro</a> y <a href="https://www.linkedin.com/in/susana-chang-97697424/" target="_blank" rel="noopener">Susana Chang</a>.</i></p>
      <h3>¿Qué es?</h3>
      <p>Debug Colectiva es una comunidad de mujeres profesionales de las ciencias sociales que trabajan con datos y programación, y que buscan acompañamiento, confianza y pertenencia al momento de compartir su trabajo en espacios digitales como GitHub. Más que un espacio técnico, somos una red de cuidado, aprendizaje compartido y visibilidad colectiva.</p>
      <p><i>En programación, debuguear es encontrar y corregir errores en un código. Para nosotras, debug es también revisar juntas lo que no está fluyendo: nuestros bloqueos técnicos, emocionales o estructurales, y acompañarnos para transformarlos.</i></p>
      <h3>¿A quién está dirigida?</h3>
      <ul>
        <li>A mujeres de las ciencias sociales que trabajan con datos y programación, o que están empezando a hacerlo.</li>
        <li>A quienes se han sentido solas, inseguras o fuera de lugar en espacios digitales o técnicos.</li>
        <li>A quienes dudan si su trabajo "merece" ser compartido.</li>
        <li>A quienes buscan combinar aprendizaje técnico con acompañamiento emocional.</li>
      </ul>
      <h3>Tipos de encuentro</h3>
      <p><b>1. Abriendo el Código</b> (sesión única, 2 h): un espacio seguro para llegar como somos y tejer un pacto comunitario de cuidado.</p>
      <p><b>2. Código Abierto</b> (mentoría mensual, 2 h): revisamos avances técnicos y emocionales, identificamos bloqueos y celebramos logros. Al cerrar, cada una deja su <i>commit</i>:</p>
      <div style="background:#000;color:#f4cf5d;font-family:'IBM Plex Mono',monospace;font-size:12px;padding:8px 10px;margin:4px 0 12px;line-height:1.6">commit -m "Me sentí menos sola hoy."<br>commit -m "Aprendí que puedo preguntar sin saber todo."<br>commit -m "No avancé en Git, pero avancé en mí."</div>
      <p><b>3. Código en Marcha</b> (encuentro mensual sin facilitación, 2 h): trabajo sincrónico y libre en nuestros portafolios, acompañadas. Al cerrar, cada una deja un <i>pull request</i> a otra compañera o al grupo:</p>
      <div style="background:#000;color:#f4cf5d;font-family:'IBM Plex Mono',monospace;font-size:12px;padding:8px 10px;margin:4px 0 12px;line-height:1.6">pull_request -m "Propongo que celebremos el primer README de cada una."<br>pull_request -m "Gracias por el cuidado hoy. Me fui más liviana."</div>
      <h3>Valores</h3>
      <ul>
        <li><b>Cuidado mutuo y escucha activa:</b> escuchar sin juicio y acompañar sin imponer.</li>
        <li><b>El error como parte del camino:</b> equivocarse no es fallar, es aprender.</li>
        <li><b>Validación de lo que sentimos:</b> lo emocional también es parte del proceso técnico.</li>
        <li><b>Respeto por los ritmos de cada una:</b> distinto paso, misma dirección.</li>
        <li><b>Valor de lo que hacemos:</b> mostrar nuestro trabajo es un acto político.</li>
        <li><b>Autonomía acompañada:</b> independencia técnica, pero no soledad.</li>
      </ul>
      <h3>Estructura</h3>
      <img src="img/diseno_piramide.png" alt="Pirámide: las capacitadoras sostienen a las mentoras, y las mentoras a las participantes" style="width:100%;max-width:340px;height:auto;display:block;margin:0 auto">
      <ul>
        <li><b>Capacitadoras:</b> forman a las mentoras en género y coaching.</li>
        <li><b>Mentoras:</b> sostienen un espacio seguro y facilitan la reflexión compartida.</li>
        <li><b>Participantes:</b> comparten sus experiencias y construyen su portafolio.</li>
      </ul>
      <h3>Lo que hicimos en el piloto</h3>
      <div class="stats">
        <div class="stat"><b>7</b><small>participantes</small></div>
        <div class="stat"><b>6</b><small>mentoras</small></div>
        <div class="stat"><b>3 h</b><small>de mentoría por participante</small></div>
      </div>
      <ul>
        <li>2 capacitaciones técnicas</li>
        <li>2 espacios colaborativos</li>
        <li>Asesorías libres para los trabajos finales</li>
        <li>Capacitación en género para las mentoras: <b>"Mentoring y Coaching para la Equidad"</b>, dictada por <a href="https://www.linkedin.com/in/karla-carrillo/" target="_blank" rel="noopener">Karla Carrillo</a> 💜</li>
      </ul>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin:6px 0 12px">
        <img src="img/capacitacion_genero_1.jpeg" alt="Mentoras y equipo en la capacitación en género, en videollamada" style="width:100%;height:auto;border:1px solid #333;display:block">
        <img src="img/capacitacion_genero_2.jpeg" alt="Lámina ¿Mentoría y Coaching son lo mismo? de la capacitación" style="width:100%;height:auto;border:1px solid #333;display:block">
      </div>` },

  { id:'recursos', label:'Recursos', icon:FOLDER, w:540, h:690,
    html:`<p class="kicker">RECURSOS</p><h1>recursos</h1>
      <h3>Guía introductoria para subir tus proyectos a GitHub</h3>
      <p>Esta guía práctica está diseñada especialmente para profesionales en ciencias sociales que deseen iniciar, estructurar y publicar sus proyectos (el avance de alguna investigación, una clase, etc.) en GitHub. Aquí encontrarás los primeros pasos para compartir tu trabajo de forma segura, organizada y colaborativa.</p>
      <p><i>Desarrollada por <a href="https://www.linkedin.com/in/greta-gongora/" target="_blank" rel="noopener">Greta Góngora</a>.</i></p>
      <p>🔗 <a href="https://github.com/DebugColectiva/Gu-a_Introductoria_GitHub" target="_blank" rel="noopener"><b>Ver la guía en GitHub</b></a></p>
      <hr>
      <h3>Networkear con Confianza</h3>
      <p>En el trabajo, es menos probable que las mujeres hablemos de nuestras experiencias y conocimientos que nuestros pares hombres, aun con la misma experiencia y calificaciones (Exley y Kessler, 2022). Esta guía práctica te ayuda a compartir lo que sabes con confianza y propósito, hasta lograr espacios de colaboración conjunta.</p>
      <p><i>Por <a href="https://www.linkedin.com/in/ioannagallo/" target="_blank" rel="noopener">Ioanna Gallo</a>, mentora de la edición piloto.</i></p>
      <p>🔗 <a href="https://www.linkedin.com/feed/update/urn:li:activity:7430378153556107264" target="_blank" rel="noopener"><b>Ver la guía en LinkedIn</b></a></p>` },

  { id:'equipo', label:'Equipo.exe', icon:FOLDER, w:620, h:560,
    html:`<p class="kicker">QUIÉNES SOMOS</p><h1>el equipo</h1>
      <div class="team">
        ${EQUIPO.map(persona(false)).join('')}
      </div>
      <h3 style="margin-top:22px">Mentoras 2025</h3>
      <div class="team">
        ${MENTORAS_FICHAS.map(persona(false)).join('')}
      </div>` },

  { id:'habilidades', label:'MS-Dos Habilidades', icon:TERM, w:480, h:280, cls:'term', xr:30, y:20,
    title:'C:\\DEBUG\\habilidades.exe',
    html:`<p>Debug Colectiva [Versión 2025]</p><p>C:\\DEBUG&gt; dir habilidades</p>
      <div class="cols">${['Git','GitHub','Portafolio','LinkedIn','Redes de apoyo','Storytelling','VS Code','Confianza'].map(s=>`<div>${s}</div>`).join('')}</div>` },

  { id:'contacto', label:'contacto.txt', icon:DOC, w:400, h:260,
    html:`<p class="kicker">ESCRÍBENOS</p><h1>contacto</h1>
      <p><b>Correo:</b> <a href="mailto:womeningithub@gmail.com">womeningithub@gmail.com</a></p>
      <p><b>LinkedIn:</b> <a href="https://www.linkedin.com/company/debug-colectiva/" target="_blank" rel="noopener">Debug Colectiva</a></p>
      <p><b>Facebook:</b> <a href="https://www.facebook.com/profile.php?id=61590400661060" target="_blank" rel="noopener">Debug Colectiva</a></p>` },

];

/* ====== IDIOMA (ES / EN) ======
   Traducciones al inglés de cada carpeta: EN[id] = { label, title, html }.
   Si a una carpeta le falta algo en EN, se muestra en español. */
const EN = {
  bienvenida:  { label:'Welcome.txt',
    html:`<p class="kicker">2025 ANNUAL REPORT</p>
      <h1>hi, we are Debug Colectiva.</h1>
      <p>We are a women-led initiative and community that seeks to make visible, document and strengthen the work of women professionals and students in the Social Sciences, especially those doing applied research in real-world contexts, using quantitative, qualitative and mixed-methods approaches.</p>
      <p>This desktop is our <b>2025 Annual Report</b>: the story of how it all began. From a question (<i>where are women's repositories?</i>) to our first pilot program.</p>
      <h3>📂 Reading path</h3>
      <ol>
        <li>First meetings</li>
        <li>Diagnosis</li>
        <li>Focus group</li>
        <li>Webinar</li>
        <li>Design</li>
        <li>Pilot</li>
        <li>Featured projects</li>
      </ol>
      <p>And to get to know us better: <b>Resources</b>, <b>Team.exe</b>, <b>MS-Dos Skills</b> and <b>contact.txt</b>.</p>
      <p><i>Double-click (or tap, on your phone) any folder to open it.<span class="solo-pc"> You can drag windows by their title bar.</span></i></p>` },
  reuniones:   { label:'First meetings',
    html:`<p class="kicker">STAGE 01 · MAY 2025</p><h1>first meetings</h1>
      <p><i>How did we identify the problem and build our initial proposal?</i></p>
      <p>It all started with a concern: while reviewing GitHub profiles, we noticed that women in the Social Sciences and Economics barely shared their work. That conversation became the drive to organize ourselves.</p>
      <p>We met virtually, from <b>Peru and Mexico</b>. At first we called ourselves <b>Women in GitHub</b>, and from the very beginning we had a clear goal: for more women to take up digital spaces.</p>
      <h3>Those who laid the first stone</h3>
      <ul>
        ${BASES}
      </ul>` },
  diagnostico: { label:'Diagnosis',
    html:`<p class="kicker">STAGE 02</p><h1>diagnosis</h1>
      <h3>The problem we identified</h3>
      <ul>
        <li>We reviewed 50 GitHub profiles of men and women with backgrounds in Economics, Social Sciences and Data Science.</li>
        <li>On GitHub, men tend to publish more repositories from their classes, coding work and experiences, while women tend to publish articles.</li>
        <li>On LinkedIn, similar profiles (Economics or quantitative Sociology) show the same gap in code, workshops and conferences.</li>
        <li>The difference: men share their work and make it visible more often.</li>
        <li>There are women with repositories, but mostly in web development, and hardly any in Data Science, Economics or other Social Sciences.</li>
      </ul>
      <p><i>Why don't women do it? How much time does it take? Are opportunities being lost by not making their work visible?</i></p>
      <h3>What can we do?</h3>
      <ul>
        <li><b>Space 1:</b> gather experiences and data on why women don't publish their code (time, GitHub skills, not knowing why it matters). Share ideas and free tools to create their own repository. Highlight women role models in the field.</li>
        <li><b>Space 2:</b> a free 2-hour workshop for 5 people teaching Git and GitHub, how to build an attractive profile and what repositories to create.</li>
      </ul>
      <h3>Benefits of having a portfolio</h3>
      <ul>
        ${['Visibility in the community','Applying to different job opportunities','Being a role model for colleagues','Networking','Sharpening skills','Sharing with the community','Recognition','Leveling the playing field'].map(b=>`<li>${b}</li>`).join('')}
      </ul>` },
  webinar:     { label:'Webinar',
    html:`<p class="kicker">STAGE 04 · SEPTEMBER 18, 2025</p><h1>webinar</h1>
      <p><i>"Código y Análisis: Cómo GitHub impulsa tu investigación en Ciencias Sociales"</i><br><i>(Code and Analysis: How GitHub Boosts Your Social Science Research)</i></p>
      <img src="img/webinar_flyer.png" alt="Flyer for the webinar Código y Análisis (Code and Analysis): How GitHub boosts your Social Science research. Thursday, September 18, 7:00 pm. Organized by Debug Colectiva" style="width:100%;max-width:340px;height:auto;border:1px solid #333;display:block;margin:0 auto">
      <p style="margin-top:12px">Our first open event. The call was mainly promoted through LinkedIn and Twitter.</p>
      <h3>What did we cover?</h3>
      <ul>
        <li><b>Why have a portfolio?</b> Professional visibility, status and confidence in spaces with few female role models, and a culture of collaboration that builds networks.</li>
        <li><b>What are Git and GitHub?</b> Git is a version control system; GitHub is a platform to host code and projects. It's not just for "hardcore devs": it's useful for analysis scripts, reproducible reports, visualizations and research documentation.</li>
        <li><b>What can we publish?</b> Scripts and notebooks (R, Python, Stata, SPSS), reproducible reports, dashboards with Shiny or Streamlit, step-by-step guides, teaching materials, reproducible papers and research journals.</li>
        <li><b>Other ways to publish:</b> Google Sites, Notion, WordPress, Wix and LinkedIn.</li>
        <li><b>Where are women's repositories?</b> We introduced Debug Colectiva: a technical space that is also emotional and community-based, with mentoring to learn Git and GitHub and lose the fear of showing our work.</li>
      </ul>
      <p><i>"Publishing is power. Showing what you do is not arrogance: it's paving the way for yourself and for others."</i></p>
      <div class="stats">
        <div class="stat"><b>108</b><small>registrants</small></div>
        <div class="stat"><b>12</b><small>countries</small></div>
        <div class="stat"><b>33</b><small>attendees connected</small></div>
      </div>
      <h3>Who registered?</h3>
      <ul>
        <li><b>Gender:</b> 56.5% men · 43.5% women</li>
        <li><b>Countries:</b> Peru 44% · Mexico 28% · Colombia 7% · Argentina 5% · Ecuador 4% · Venezuela 3% · Brazil 3% · Chile 2% · Spain 2% · Panama, Uruguay and Dominican Rep. 1% each</li>
        <li><b>Fields of study:</b> Economics 39% · Political Science and Public Policy 18% · Sociology 10% · other fields 33%</li>
        <li><b>Age:</b> average 32 years; the largest group, 25 to 29 years old</li>
        <li><b>Occupation:</b> working 54% · working and studying 24% · studying 17% · neither working nor studying 6%</li>
      </ul>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin:6px 0 12px">
        <img src="img/webinar_8.jpeg" alt="Screenshot of the webinar session with participants connected" style="width:100%;height:auto;border:1px solid #333;display:block">
        <img src="img/webinar_10.jpeg" alt="Slide: Where are women's repositories? during the webinar" style="width:100%;height:auto;border:1px solid #333;display:block">
      </div>
      <p>🔗 <a href="https://drive.google.com/drive/folders/16lFviEwpo58AqtC28-JUPQ5rSVQO4QP9" target="_blank" rel="noopener"><b>View slides</b></a></p>` },
  'grupo-focal':{ label:'Focus group',
    html:`<p class="kicker">STAGE 03 · JULY 2, 2025</p><h1>focus group</h1>
      <p><b>Participants:</b> we invited 12 women professionals in the Social Sciences from different parts of Latin America (Colombia, Mexico and, mostly, Peru); 10 attended. Half of them already had an active GitHub account or portfolio; the other half did not.</p>
      <p><b>GitHub use among attendees:</b> of the 10, 5 had active accounts; several of those who did use GitHub had learned about it from male colleagues.</p>
      <img src="img/grupo_focal.jpg" alt="Illustration of a video call with six smiling women" style="width:100%;height:auto;border:1px solid #333;margin:6px 0 4px;display:block">
      <p style="font-size:12px;opacity:.75;margin:0 0 12px"><i>AI-generated illustration to protect the participants' privacy.</i></p>
      <h3>Barriers identified</h3>
      <ul>
        <li><b>Time and knowledge:</b> setting up a repository takes between 4 and 8 hours; this was the most frequently cited barrier.</li>
        <li><b>Fear of judgment and exposure:</b> doubts about whether what they publish is "worth it" or valuable enough.</li>
        <li><b>Gender pressure:</b> a constant demand to prove their technical ability as women; patronizing comments from male colleagues about their data skills.</li>
        <li><b>Institutional restrictions:</b> those working in the public sector can't always share their work due to legal issues or the databases they use.</li>
        <li><b>An additional layer for Latin American women</b>, as mentioned during the session.</li>
        <li><b>Lack of role models:</b> few women are visible on GitHub, which reinforces a sense of isolation.</li>
      </ul>
      <h3>What they asked for</h3>
      <ul>
        <li>To be part of a supportive community with a sense of belonging, not just a technical space.</li>
        <li>Accessible guides: manuals, tutorials, step-by-step videos.</li>
        <li>Mentoring and spaces for real-time questions.</li>
        <li>Peer validation: support groups with regular meetings.</li>
      </ul>
      <p><b>Highlighted case:</b> one participant shared videos despite her initial fear and received almost entirely positive feedback, becoming an inspiring example cited by several others.</p>
      <p><b>The group's conclusion:</b> the key factor to address is time + knowledge + confidence, and mentoring programs emerged as the most frequently mentioned lever to close the gap.</p>` },
  piloto:      { label:'Pilot',
    html:`<p class="kicker">STAGE 06 · SEPTEMBER – NOVEMBER 2025</p><h1>pilot</h1>
      <p><i>Debug Colectiva Program. Our first free, virtual, gender-focused program for women in Latin America.</i></p>
      <p><b>Program director:</b> <a href="https://www.linkedin.com/in/carolina-saavedra-pena/" target="_blank" rel="noopener">Carolina Saavedra</a></p>
      <p><b>Advisor:</b> <a href="https://www.linkedin.com/in/susana-chang-97697424/" target="_blank" rel="noopener">Susana Chang</a></p>
      <p><b>Cross-cutting technical support:</b> <a href="https://www.linkedin.com/in/emily-saave-dra/" target="_blank" rel="noopener">Emily Saavedra</a> and <a href="https://www.linkedin.com/in/estelita-landa-oliva-43167b385/" target="_blank" rel="noopener">Estelita Landa</a></p>

      <h3>1. The call for applications</h3>
      <img src="img/piloto_flyer.png" alt="Call for applications flyer: GitHub for women in the Social Sciences, free program. Apply by September 26" style="width:100%;max-width:340px;height:auto;border:1px solid #333;display:block;margin:0 auto 12px">
      <p>At the close of the webinar, we opened the call for applications, which ran until September 26.</p>
      <div class="stats">
        <div class="stat"><b>45</b><small>applications</small></div>
        <div class="stat"><b>7</b><small>countries</small></div>
        <div class="stat"><b>7</b><small>selected participants</small></div>
      </div>
      <ul>
        <li><b>Applications by country:</b> Peru 34 · Chile 4 · Colombia 2 · Argentina 2 · Ecuador 1 · Paraguay 1 · Brazil 1</li>
        <li><b>Profile:</b> mostly economists and sociologists, with an average age of 29; 2 out of 3 were working when they applied.</li>
      </ul>

      <h3>2. The selection</h3>
      <ul>
        <li><b>Blind review:</b> reviewers had no identifying information about applicants, only a code. Selection was based solely on merit and the proposed project.</li>
        <li>Each application was scored by <b>two reviewers</b> and their scores were averaged.</li>
        <li><b>No prior programming experience was required:</b> we weren't looking for people who knew how to code, but for people who had a project to publish.</li>
      </ul>
      <p><b>What did we assess?</b> Each applicant's motivation, the project she wanted to publish and its social impact, her availability to attend the sessions, her willingness to share her work and face insecurities, and the goals she hoped to achieve.</p>
      <p>We selected <b>7 participants</b> from <b>Lima and Cusco (Peru), Argentina and Paraguay</b>.</p>
      <p><b>Our participants:</b></p>
      <ul>
        ${PARTICIPANTES}
      </ul>

      <h3>3. Technical workshops</h3>
      <p><b>Facilitators:</b> <a href="https://www.linkedin.com/in/greta-gongora/" target="_blank" rel="noopener">Greta Góngora</a> and <a href="https://www.linkedin.com/in/sarita-cusi-a9ab59139/" target="_blank" rel="noopener">Sarita Cusi</a></p>
      <p>Two 2-hour workshops, each with a final product for every participant: <b>a public repository she can show as a portfolio</b>.</p>
      <p><b>Workshop 1: Introduction to Git and GitHub for the social sciences</b></p>
      <ul>
        <li>Why Git and GitHub in the social sciences? And where are we, women social scientists?</li>
        <li>Installing Git Bash and VS Code, and creating a GitHub account.</li>
        <li>Key concepts in plain language: <i>repositories</i> = smart folders in the cloud · <i>commits</i> = saving changes with history · <i>push/pull</i> = syncing with the cloud.</li>
        <li>First terminal commands and creating a personal token.</li>
        <li>Guided exercise: create a repository and upload the first file.</li>
      </ul>
      <p><b>Workshop 2: Practical applications in social projects</b></p>
      <ul>
        <li>Cloning repositories and teamwork (pull requests, issues).</li>
        <li>Markdown and README.md to explain our projects.</li>
        <li>GitHub as a portfolio: an attractive profile and a published research project (data + scripts + report).</li>
        <li>Bonus: GitHub Pages to publish a simple website.</li>
        <li>Closing: networking among participants, who followed each other on GitHub.</li>
      </ul>
      <div style="background:#000;color:#f4cf5d;font-family:'IBM Plex Mono',monospace;font-size:12px;padding:8px 10px;margin:4px 0 12px;line-height:1.6">git init<br>git add .<br>git commit -m "my first commit"<br>git push</div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin:6px 0 12px">
        <img src="img/tallerG_1.jpeg" alt="Workshop 1 cover: Git and GitHub for Women Social Scientists" style="width:100%;height:auto;border:1px solid #333;display:block">
        <img src="img/tallerG_2.jpeg" alt="Slide: Our goal, applying Git and GitHub to any project" style="width:100%;height:auto;border:1px solid #333;display:block">
        <img src="img/tallerG_3.jpeg" alt="Slide: What is Git Bash? during the workshop" style="width:100%;height:auto;border:1px solid #333;display:block">
        <img src="img/tallerG_4.jpeg" alt="Slide: Let's create our token, during the workshop" style="width:100%;height:auto;border:1px solid #333;display:block">
      </div>
      <h3>4. Collaborative spaces</h3>
      <p><b>Abriendo el Código – Opening the Code</b> and <b>Código Abierto – Open Code</b>, led by <a href="https://www.linkedin.com/in/melissanavarroreyes/" target="_blank" rel="noopener">Melissa Navarro</a></p>
      <p>These were safe spaces where participants shared how they felt, their fears and expectations, and built a pact of care together. Each one left her first <i>commit</i>:</p>
      <div style="background:#000;color:#f4cf5d;font-family:'IBM Plex Mono',monospace;font-size:12px;padding:8px 10px;margin:4px 0 12px;line-height:1.6">commit -m "I'm scared, but I'm going to try."</div>
      <p><b>Código en Marcha – Code in Motion</b>, led by <a href="https://www.linkedin.com/in/carolina-saavedra-pena/" target="_blank" rel="noopener">Carolina Saavedra</a> and designed by <a href="https://www.linkedin.com/in/melissanavarroreyes/" target="_blank" rel="noopener">Melissa Navarro</a></p>
      <p>A space to practice and give each other feedback. They worked on their READMEs with Markdown, customized their Octocat and reviewed their progress together.</p>
      <img src="img/octocats/octocat_juntas.jpg" alt="Four customized Octocats, together and hugging" style="width:100%;max-width:420px;height:auto;display:block;margin:6px auto 12px">
      <h3>5. Mentoring</h3>
      <p>Throughout the program, each participant had a <b>mentor</b> who supported her with <b>3 hours of personalized mentoring</b>, scheduled at her own pace. Mentoring sessions were a space to move forward on her project, solve doubts and also build confidence to show her work. In addition, each participant was supported by a member of the Debug Colectiva team. Mentors had previously received the gender and coaching training.</p>
      <p><b>Our mentors:</b></p>
      <ul>
        ${MENTORAS}
      </ul>
      <h3>6. Closing</h3>
      <p>We closed the program with the presentation of <b>6 final projects</b>. Participants didn't just present their projects: they also shared their own challenges along the way and what they learned at Debug Colectiva.</p>
      <p>You can see their work in the <b>📂 Featured projects</b> folder.</p>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin:6px 0 12px">
        <img src="img/clausura_1.jpeg" alt="Group photo of the closing session on a video call, with participants, mentors and team" style="width:100%;height:auto;border:1px solid #333;display:block">
        <img src="img/clausura_2.jpeg" alt="A participant presents how her repository came about during the closing session" style="width:100%;height:auto;border:1px solid #333;display:block">
      </div>` },
  proyectos:   { label:'Featured projects',
    html:`<p class="kicker">PROJECTS</p><h1>featured projects</h1>
      <p>Final projects by the participants of the pilot program.</p>
      <ul>
        ${proyectosLista(true)}
      </ul>` },
  diseno:      { label:'Design',
    html:`<p class="kicker">STAGE 05</p><h1>debug colectiva design</h1>
      <p><i>Designed by <a href="https://www.linkedin.com/in/melissanavarroreyes/" target="_blank" rel="noopener">Melissa Navarro</a> and <a href="https://www.linkedin.com/in/susana-chang-97697424/" target="_blank" rel="noopener">Susana Chang</a>.</i></p>
      <h3>What is it?</h3>
      <p>Debug Colectiva is a community of women professionals in the social sciences who work with data and programming, and who seek support, confidence and belonging when sharing their work in digital spaces like GitHub. More than a technical space, we are a network of care, shared learning and collective visibility.</p>
      <p><i>In programming, debugging means finding and fixing errors in code. For us, debug also means reviewing together what isn't flowing: our technical, emotional or structural blocks, and supporting each other to transform them.</i></p>
      <h3>Who is it for?</h3>
      <ul>
        <li>Women in the social sciences who work with data and programming, or who are just starting to.</li>
        <li>Those who have felt alone, insecure or out of place in digital or technical spaces.</li>
        <li>Those who doubt whether their work "deserves" to be shared.</li>
        <li>Those who want to combine technical learning with emotional support.</li>
      </ul>
      <h3>Types of gatherings</h3>
      <p><b>1. Abriendo el Código – Opening the Code</b> (one-time session, 2 h): a safe space to arrive as we are and weave a community pact of care.</p>
      <p><b>2. Código Abierto – Open Code</b> (monthly mentoring, 2 h): we review technical and emotional progress, identify blocks and celebrate achievements. At the end, each one leaves her <i>commit</i>:</p>
      <div style="background:#000;color:#f4cf5d;font-family:'IBM Plex Mono',monospace;font-size:12px;padding:8px 10px;margin:4px 0 12px;line-height:1.6">commit -m "I felt less alone today."<br>commit -m "I learned I can ask without knowing everything."<br>commit -m "I didn't move forward in Git, but I moved forward in myself."</div>
      <p><b>3. Código en Marcha – Code in Motion</b> (monthly unfacilitated session, 2 h): free, synchronous work on our portfolios, together. At the end, each one leaves a <i>pull request</i> to a peer or the group:</p>
      <div style="background:#000;color:#f4cf5d;font-family:'IBM Plex Mono',monospace;font-size:12px;padding:8px 10px;margin:4px 0 12px;line-height:1.6">pull_request -m "I propose we celebrate everyone's first README."<br>pull_request -m "Thank you for the care today. I left feeling lighter."</div>
      <h3>Values</h3>
      <ul>
        <li><b>Mutual care and active listening:</b> listening without judgment and supporting without imposing.</li>
        <li><b>Mistakes as part of the journey:</b> getting it wrong isn't failing, it's learning.</li>
        <li><b>Validating what we feel:</b> emotions are also part of the technical process.</li>
        <li><b>Respect for each one's pace:</b> different steps, same direction.</li>
        <li><b>The value of what we do:</b> showing our work is a political act.</li>
        <li><b>Supported autonomy:</b> technical independence, but not loneliness.</li>
      </ul>
      <h3>Structure</h3>
      <img src="img/diseno_piramide.png" alt="Pyramid: trainers support mentors, and mentors support participants" style="width:100%;max-width:340px;height:auto;display:block;margin:0 auto">
      <ul>
        <li><b>Trainers:</b> train mentors in gender and coaching.</li>
        <li><b>Mentors:</b> hold a safe space and facilitate shared reflection.</li>
        <li><b>Participants:</b> share their experiences and build their portfolio.</li>
      </ul>
      <h3>What we did in the pilot</h3>
      <div class="stats">
        <div class="stat"><b>7</b><small>participants</small></div>
        <div class="stat"><b>6</b><small>mentors</small></div>
        <div class="stat"><b>3 h</b><small>of mentoring per participant</small></div>
      </div>
      <ul>
        <li>2 technical trainings</li>
        <li>2 collaborative spaces</li>
        <li>Open advising sessions for final projects</li>
        <li>Gender training for mentors: <b>"Mentoring y Coaching para la Equidad" (Mentoring and Coaching for Equity)</b>, led by <a href="https://www.linkedin.com/in/karla-carrillo/" target="_blank" rel="noopener">Karla Carrillo</a> 💜</li>
      </ul>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin:6px 0 12px">
        <img src="img/capacitacion_genero_1.jpeg" alt="Mentors and team at the gender training, on a video call" style="width:100%;height:auto;border:1px solid #333;display:block">
        <img src="img/capacitacion_genero_2.jpeg" alt="Slide: Are mentoring and coaching the same? from the training" style="width:100%;height:auto;border:1px solid #333;display:block">
      </div>` },
  recursos:    { label:'Resources',
    html:`<p class="kicker">RESOURCES</p><h1>resources</h1>
      <h3>Introductory guide to uploading your projects to GitHub</h3>
      <p>This practical guide is designed especially for social science professionals who want to start, structure and publish their projects (a research progress update, a class, etc.) on GitHub. Here you'll find the first steps to share your work safely, in an organized and collaborative way.</p>
      <p><i>Developed by <a href="https://www.linkedin.com/in/greta-gongora/" target="_blank" rel="noopener">Greta Góngora</a>.</i></p>
      <p>🔗 <a href="https://github.com/DebugColectiva/Gu-a_Introductoria_GitHub" target="_blank" rel="noopener"><b>View the guide on GitHub</b></a> <small>(guide in Spanish)</small></p>
      <hr>
      <h3>Networking with Confidence</h3>
      <p>At work, women are less likely than their male peers to talk about their experience and knowledge, even with the same experience and qualifications (Exley &amp; Kessler, 2022). This practical guide helps you share what you know with confidence and purpose, and build spaces for collaboration.</p>
      <p><i>By <a href="https://www.linkedin.com/in/ioannagallo/" target="_blank" rel="noopener">Ioanna Gallo</a>, mentor in the pilot edition.</i></p>
      <p>🔗 <a href="https://www.linkedin.com/feed/update/urn:li:activity:7430378153556107264" target="_blank" rel="noopener"><b>View the guide on LinkedIn</b></a> <small>(guide in Spanish)</small></p>` },
  equipo:      { label:'Team.exe',
    html:`<p class="kicker">WHO WE ARE</p><h1>the team</h1>
      <div class="team">
        ${EQUIPO.map(persona(true)).join('')}
      </div>
      <h3 style="margin-top:22px">2025 Mentors</h3>
      <div class="team">
        ${MENTORAS_FICHAS.map(persona(true)).join('')}
      </div>` },
  habilidades: { label:'MS-Dos Skills', title:'C:\\DEBUG\\skills.exe',
    html:`<p>Debug Colectiva [Version 2025]</p><p>C:\\DEBUG&gt; dir skills</p>
      <div class="cols">${['Git','GitHub','Portfolio','LinkedIn','Support networks','Storytelling','VS Code','Confidence'].map(s=>`<div>${s}</div>`).join('')}</div>` },
  contacto:    { label:'contact.txt',
    html:`<p class="kicker">WRITE TO US</p><h1>contact</h1>
      <p><b>Email:</b> <a href="mailto:womeningithub@gmail.com">womeningithub@gmail.com</a></p>
      <p><b>LinkedIn:</b> <a href="https://www.linkedin.com/company/debug-colectiva/" target="_blank" rel="noopener">Debug Colectiva</a></p>
      <p><b>Facebook:</b> <a href="https://www.facebook.com/profile.php?id=61590400661060" target="_blank" rel="noopener">Debug Colectiva</a></p>` },
};
const UI = {
  es:{ start:'Inicio', startAria:'Inicio: abrir bienvenida', min:'Minimizar', close:'Cerrar', status:'Memoria 2025',
       objs:n=>n+' objeto(s)', langAria:'Cambiar idioma a inglés',
       menu:'<span><u>A</u>rchivo</span><span><u>E</u>dición</span><span><u>V</u>er</span><span>Ay<u>u</u>da</span>' },
  en:{ start:'Start', startAria:'Start: open welcome', min:'Minimize', close:'Close', status:'2025 Annual Report',
       objs:n=>n+' object(s)', langAria:'Switch language to Spanish',
       menu:'<span><u>F</u>ile</span><span><u>E</u>dit</span><span><u>V</u>iew</span><span><u>H</u>elp</span>' },
};
let LANG = localStorage.getItem('debug-lang') === 'en' ? 'en' : 'es';
const T = (it,k) => (LANG==='en' && EN[it.id] && EN[it.id][k]!=null) ? EN[it.id][k] : it[k];

/* ====== motor del escritorio ====== */
const desk = document.getElementById('desktop');
const iconsEl = document.getElementById('icons');
const tasks = document.getElementById('tasks');
const open = new Map();
let z = 10, cascade = 0;

ITEMS.forEach(it=>{
  const b = document.createElement('button');
  b.className='icon'; b.type='button'; b.id='ic-'+it.id;
  b.innerHTML = it.icon + `<span>${T(it,'label')}</span>`;
  b.addEventListener('click', ()=>{
    document.querySelectorAll('.icon.sel').forEach(x=>x.classList.remove('sel'));
    b.classList.add('sel');
    if (matchMedia('(pointer:coarse)').matches) activate(it);
  });
  b.addEventListener('dblclick', ()=>activate(it));
  b.addEventListener('keydown', e=>{ if(e.key==='Enter'){ e.preventDefault(); activate(it);} });
  iconsEl.appendChild(b);
});

function activate(it){
  if (open.has(it.id)){ const o=open.get(it.id); o.win.hidden=false; focusWin(it.id); return; }
  const win = document.createElement('section');
  win.className = 'win opening ' + (it.cls||'');
  const vw = innerWidth, vh = innerHeight - 50;
  const w = Math.min(it.w, vw-24), h = Math.min(it.h, vh-24);
  const x = it.xr!=null ? Math.max(110, vw-w-it.xr) : it.x ?? Math.max(110, Math.min(vw-w-12, 160 + cascade*34));
  const y = it.y ?? Math.max(10, Math.min(vh-h-10, 30 + cascade*28));
  cascade = (cascade+1)%7;
  Object.assign(win.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'});
  fillWin(win,it);
  desk.appendChild(win);
  win.addEventListener('animationend', ()=>win.classList.remove('opening'), {once:true});

  const tb = document.createElement('button');
  tb.className='tb'; tb.type='button';
  tb.innerHTML = it.icon.replace('viewBox','width="16" height="14" viewBox') + `<span>${T(it,'label')}</span>`;
  tb.addEventListener('click', ()=>{
    if (!win.hidden && win.style.zIndex==z){ win.hidden=true; refresh(); }
    else { win.hidden=false; focusWin(it.id); }
  });
  tasks.appendChild(tb);

  win.addEventListener('pointerdown', ()=>focusWin(it.id));
  wireWin(win,tb,it);
  open.set(it.id,{win,tb,it});
  focusWin(it.id);
}


/* contenido de una ventana según el idioma actual */
function fillWin(win,it){
  const u = UI[LANG], label = T(it,'label'), html = T(it,'html');
  const count = (html.match(/class="card/g)||[]).length;
  win.setAttribute('aria-label', label);
  win.innerHTML = `
    <div class="bar">${LADY}<b>${T(it,'title') || label.toLowerCase()}</b>
      <button class="btn" data-a="min" aria-label="${u.min}">_</button>
      <button class="btn" data-a="close" aria-label="${u.close}">×</button></div>
    <div class="menu">${u.menu}</div>
    <div class="body">${html}</div>
    <div class="status"><span>${count ? u.objs(count) : ''}</span><span>${u.status}</span></div>`;
}

/* cambiar idioma: actualiza íconos, ventanas abiertas y barra de tareas */
function setLang(l){
  LANG = l; localStorage.setItem('debug-lang', l);
  document.documentElement.lang = l;
  const u = UI[l];
  ITEMS.forEach(it=>{ const s=document.querySelector('#ic-'+it.id+' span'); if(s) s.textContent=T(it,'label'); });
  open.forEach(({win,tb,it})=>{
    fillWin(win,it); wireWin(win,tb,it);
    tb.querySelector('span').textContent = T(it,'label');
  });
  document.getElementById('start-label').textContent = u.start;
  document.getElementById('start').setAttribute('aria-label', u.startAria);
  const lb = document.getElementById('lang');
  lb.innerHTML = l==='es' ? '<b>ES</b> | EN' : 'ES | <b>EN</b>';
  lb.setAttribute('aria-label', u.langAria);
  refresh();
}

function wireWin(win,tb,it){
  win.querySelector('[data-a=close]').addEventListener('click', e=>{ e.stopPropagation(); win.remove(); tb.remove(); open.delete(it.id); refresh(); });
  win.querySelector('[data-a=min]').addEventListener('click', e=>{ e.stopPropagation(); win.hidden=true; refresh(); });
  drag(win, win.querySelector('.bar'));
}

function focusWin(id){
  const o = open.get(id); if(!o) return;
  o.win.style.zIndex = ++z; refresh();
}
function refresh(){
  let top=null, topZ=-1;
  open.forEach((o,id)=>{ if(!o.win.hidden && +o.win.style.zIndex>topZ){topZ=+o.win.style.zIndex; top=id;} });
  open.forEach((o,id)=>{ o.win.classList.toggle('inactive', id!==top); o.tb.classList.toggle('on', id===top); });
}
function drag(win, handle){
  let sx, sy, ox, oy, on=false;
  handle.addEventListener('pointerdown', e=>{
    if (e.target.closest('.btn') || innerWidth<=640) return;
    on=true; sx=e.clientX; sy=e.clientY; ox=win.offsetLeft; oy=win.offsetTop;
    handle.setPointerCapture(e.pointerId);
  });
  handle.addEventListener('pointermove', e=>{
    if(!on) return;
    const nx = Math.max(-win.offsetWidth+80, Math.min(innerWidth-80, ox+e.clientX-sx));
    const ny = Math.max(0, Math.min(innerHeight-80, oy+e.clientY-sy));
    win.style.left=nx+'px'; win.style.top=ny+'px';
  });
  ['pointerup','pointercancel'].forEach(t=>handle.addEventListener(t,()=>on=false));
}

document.getElementById('start').addEventListener('click', ()=>activate(ITEMS[0]));
document.getElementById('lang').addEventListener('click', ()=>setLang(LANG==='es'?'en':'es'));


/* al abrir: habilidades arriba a la derecha (sobre las chicas del fondo) y la bienvenida al frente.
   En celular solo la bienvenida, para no apilar ventanas */
setLang(LANG);

if (!matchMedia('(max-width:640px)').matches) activate(ITEMS.find(i=>i.id==='habilidades'));
activate(ITEMS[0]);
