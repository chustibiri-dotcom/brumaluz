// La última noche de Brumaluz: el juego que manejan los niños.
// Los textos hablados están en textos.js, los dibujos de las piezas en piezas.js y la bruma en ambiente.js.
{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const espera = ms => new Promise(r => setTimeout(r, ms));
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const UI = $('#ui'), SUBT = $('#sub'), PUERTA = $('#puerta'), FAROL = $('#farol');
  const vid = $('#vid'), voz = $('#voz'), mus = $('#mus'), [V1, V2] = $$('#puerta video');
  const QUIETO = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const { bruma, ascuas, estalla } = AMBIENTE;

  /* ================= la historia ================= */
  const PASOS = ['inicio', 'intro', 'dones', 't1', 't2', 't3', 't4', 't5', 'orden', 'sellos', 'fin'];
  const TROZO = ['BRA', 'NO', 'A', 'CHE', 'LUM'];              // en el orden en que se ganan
  const PALABRA = ['A', 'LUM', 'BRA', 'NO', 'CHE'];
  const DON = [
    { id: 'lince', art: 'el', n: 'Lince', que: 'Encuentra lo escondido', x: 30.5, y: 31, tecla: 'A' },
    { id: 'murcielago', art: 'el', n: 'Murciélago', que: 'Oye lo que nadie oye', x: 69.6, y: 31, tecla: 'J' },
    { id: 'salamandra', art: 'la', n: 'Salamandra', que: 'Maneja el fuego y las pócimas', x: 30.5, y: 69, tecla: 'F' },
    { id: 'zorro', art: 'el', n: 'Zorro', que: 'Descifra palabras y números', x: 69.6, y: 69, tecla: 'L' }
  ];
  // «cine» es la escena de después de cada cerradura, en segundos de su voz: cuándo se cruza la puerta, cuándo sale la ley, cuándo el trozo
  // y cuándo, y a dónde, se pasa al sitio siguiente.
  const PRUEBAS = {
    t1: { titulo: 'Las runas partidas', lider: 0, foto: 'salon', video: 'salon', amb: 'viento', cara: 'tiberio', ok: 't1ok', ley: 'La luz rebota.', cine: { entra: 2.5, ley: 5.6, trozo: 7.6, luego: [12.9, 'alquimista', 'alquimista'] }, fases: [
      { voz: 't1', pistas: ['t1h1', 't1h2', 't1h3'], candado: 'runas', boton: 'Ya sabemos la palabra', pide: 'Tocad las runas enteras, en orden.',
        texto: 'Encontrad las cuatro runas. A todas les falta la mitad, y la guarda quien siempre os imita.' }] },
    t2: { titulo: 'Un amanecer en un vaso', lider: 2, foto: 'alquimista', video: 'alquimista', peli: true, amb: 'caldera', cara: 'alquimista', ok: 't2ok', ley: 'La luz cambia de color cuando cambia lo que toca.', cine: { entra: 4.45, ley: 6.2, trozo: 9.4, luego: [17.2, 'patio'] }, fases: [
      { voz: 't2', pistas: ['t2h1', 't2h2', 't2h3'], candado: 'frascos', boton: 'Ya hemos visto los colores', pide: '¿De qué color se puso el vaso cada vez? Tocad los frascos.',
        texto: 'Agua, polvo de sol, polvo de luna y lágrimas ácidas. Fijaos en el color después de cada paso.' }] },
    t3: { titulo: 'Las bestias de la Bruma', lider: 1, foto: 'patio', amb: 'nieve', cara: 'tiberio', ok: 't3ok', ley: 'La luz se dobla cuando cruza el agua.', cine: { entra: .7, ley: 2.5, trozo: 8.1, luego: [10.4, 'archivo', 'archivo'] }, fases: [
      { voz: 't3a', pistas: ['t3h1'], boton: 'Ya tenemos las cuatro',
        texto: 'Buscad las cuatro huellas por toda la casa y traedlas aquí.' },
      { voz: 't3b', pistas: ['t3h2'], candado: 'huellas', boton: 'Ya están en orden', pide: 'Tocad las huellas en el orden en que han sonado.', sonidos: true,
        texto: 'Escuchad a las bestias y poned las huellas en el mismo orden.' },
      { voz: 't3c', pistas: ['t3h3', 't3h4'], candado: 'flechas', boton: 'Ya hemos visto las flechas', pide: '¿Hacia dónde apuntan de verdad? Seguid el orden de las bestias.',
        texto: 'Dad la vuelta a las huellas y mirad cada flecha a través de un vaso con agua. La raya gruesa es el suelo.' }] },
    t4: { titulo: 'El número partido', lider: 3, foto: 'archivo', video: 'archivo', amb: 'reloj', cara: 'tiberio', ok: 't4ok', ley: 'La luz atraviesa lo que parecía cerrado.', cine: { entra: .05, ley: 1, trozo: 5.2, luego: [7.6, 'observatorio', 'observatorio'] }, fases: [
      { voz: 't4', pistas: ['t4h1', 't4h2', 't4h3'], candado: 'ruedas', boton: 'Ya sabemos el número', pide: 'Girad las ruedas hasta formar el número.',
        texto: 'Buscad las dos mitades donde guardáis los sueños. Juntas, y con una luz detrás, lo dicen todo.' }] },
    t5: { titulo: 'El ojo del observatorio', lider: -1, foto: 'observatorio', video: 'observatorio', amb: 'engranajes', cara: 'tiberio', ok: 't5ok', ley: 'La luz llega, por muy lejos que esté.', cine: { entra: 0, ley: 2.1, trozo: 5, luego: [7.4, 'torre_muerta'] }, fases: [
      { voz: 't5', pistas: ['t5h1', 't5h2', 't5h3'], candado: 'cielo', boton: 'Ya hemos visto las estrellas', pide: 'Tocad en el cielo la constelación del telescopio.',
        texto: 'Mirad por el telescopio hacia una lámpara, nunca hacia el sol. Fijaos bien en el dibujo de las estrellas.' }] }
  };

  const POCIMA = ['Agua', 'Polvo de sol', 'Polvo de luna', 'Lágrimas ácidas'];
  const QUIEN = clip => clip.startsWith('t2') ? 'alquimista' : 'tiberio';      // de quién es cada voz
  const frase = clip => SUB[clip].map(l => l[1]).join(' ');

  /* ================= la partida, guardada solo en este aparato ================= */
  const CLAVE = 'brumaluz-juego-2';
  const nueva = () => ({ paso: 'inicio', fase: 0, nombres: ['', '', '', ''], seg: 0, sin: false, musica: true, labios: 0 });
  let E = nueva(), turno = 0, enPanel = false;
  const otraVez = () => ({ ...nueva(), nombres: E.nombres, sin: E.sin, musica: E.musica, labios: E.labios });      // partida nueva, mismos ajustes
  const guarda = () => { try { localStorage.setItem(CLAVE, JSON.stringify(E)); } catch {} };
  const ganados = () => Math.max(0, Math.min(5, PASOS.indexOf(E.paso) - 3));
  const niebla = () => .82 - ganados() * .08;
  setInterval(() => { if (!document.hidden && !enPanel && !['inicio', 'fin'].includes(E.paso)) { E.seg += 5; guarda(); } }, 5000);

  /* ================= cargar los medios ================= */
  const U = {}, BL = {}, HECHO = {}, PROM = {};
  const TIPO = { mp3: 'audio/mpeg', mp4: 'video/mp4' };
  const url = r => U[r] || r;
  const foto = ruta => new Promise((si, no) => { const i = new Image(); i.onload = si; i.onerror = no; i.src = ruta; });
  function trae(ruta) {
    return PROM[ruta] ??= (async () => {
      for (let vez = 1; vez < 5; vez++) {
        try {
          if (ruta.endsWith('.webp')) await foto(ruta);
          else {
            const r = await fetch(ruta); if (!r.ok) throw new Error(r.status);
            const partes = []; let n = 0;
            if (r.body?.getReader) { const l = r.body.getReader(); for (;;) { const { done, value } = await l.read(); if (done) break; partes.push(value); HECHO[ruta] = n += value.length; } }
            else partes.push(await r.arrayBuffer());
            BL[ruta] = new Blob(partes, { type: TIPO[ruta.split('.').pop()] });
            U[ruta] = URL.createObjectURL(BL[ruta]);
          }
          break;
        } catch { await espera(500 * vez); }
      }
      HECHO[ruta] = PESO[ruta];                               // si no ha podido ser, se pedirá directamente al usarlo
      if (ruta.startsWith('a/')) descifra(ruta);
    })();
  }
  const voces = k => Object.keys(DUR).filter(a => a.startsWith(k)).map(a => `a/${a}.mp3`);
  const SONIDOS = ['toque', 'golpe', 'cerrojo', 'acierto', 'chispa', 'rumor'];
  const COMUN = [...SONIDOS.map(s => `a/${s}.mp3`), 'a/musica.mp3', 'a/aun.mp3', 'i/boca_tiberio.webp', 'i/sellos.webp'];
  const PORTAL = ['i/cerradura.webp', 'v/abre.mp4', 'v/horno.mp4', ...voces('no')];
  const HACE_FALTA = {
    intro: ['i/torre_muerta.webp', 'i/torre.webp', 'a/intro1.mp3', 'v/intro1.mp4', 'i/tiberio.webp', 'a/intro2.mp3', 'v/intro2.mp4', 'a/amb_viento.mp3', 'a/dones.mp3'],
    dones: ['i/tiberio.webp', 'a/dones.mp3', 'v/tiberio.mp4', 'a/amb_viento.mp3'],
    t1: ['i/salon.webp', 'v/salon.mp4', 'i/bandeja.webp', ...voces('t1'), 'a/amb_viento.mp3', ...PORTAL, 'v/t1ok.mp4', 'i/alquimista.webp', 'v/alquimista.mp4'],
    t2: ['i/alquimista.webp', 'v/t2.mp4', 'v/alquimista.mp4', 'i/pasos.webp', 'i/boca_alquimista.webp', ...voces('t2'), 'v/t2h1.mp4', 'v/t2h2.mp4', 'v/t2h3.mp4', 'a/amb_caldera.mp3', ...PORTAL, 'v/t2ok.mp4', 'i/patio.webp'],
    t3: ['i/patio.webp', 'v/bestias.mp4', ...voces('t3'), 'a/bestias.mp3', 'a/amb_nieve.mp3', ...PORTAL, 'v/t3ok.mp4', 'i/archivo.webp', 'v/archivo.mp4'],
    t4: ['i/archivo.webp', 'v/archivo.mp4', ...voces('t4'), 'a/amb_reloj.mp3', ...PORTAL, 'v/t4ok.mp4', 'i/observatorio.webp', 'v/observatorio.mp4'],
    t5: ['i/observatorio.webp', 'v/observatorio.mp4', 'i/cielo.webp', ...voces('t5'), 'a/amb_engranajes.mp3', ...PORTAL, 'v/t5ok.mp4', 'i/torre_muerta.webp'],
    orden: ['i/torre_muerta.webp', 'v/f0.mp4', 'a/f0.mp3', 'a/f0h.mp3', 'a/amb_viento.mp3', ...voces('no')],
    sellos: ['a/f1.mp3', 'a/s1.mp3', 'a/s2.mp3', 'a/s3.mp3', 'a/final.mp3', 'v/final.mp4', 'i/torre.webp', 'v/faroles.mp4'],
    fin: ['i/torre_muerta.webp', 'a/final.mp3', 'v/final.mp4', 'i/torre.webp', 'v/faroles.mp4']
  };
  async function precarga() {                                 // todo, por orden de aparición, para no depender de la wifi a mitad de partida
    const desde = Math.max(1, PASOS.indexOf(E.paso)), orden = [...PASOS.slice(desde), ...PASOS.slice(1, desde)];
    const cola = [...new Set([...orden.slice(0, 1).flatMap(p => HACE_FALTA[p]), ...COMUN, ...orden.flatMap(p => HACE_FALTA[p])])];
    await Promise.all([1, 2, 3, 4].map(async () => { while (cola.length) await trae(cola.shift()); }));
  }
  async function carga(paso) {
    const lista = [...HACE_FALTA[paso], ...COMUN], total = lista.reduce((s, r) => s + PESO[r], 0);
    const todo = Promise.all(lista.map(trae)); let listo = false; todo.then(() => { listo = true; });
    await Promise.race([todo, espera(250)]); if (listo) return;
    ui('<section class="portada"><p>Encendiendo las mechas…</p><div class="carga" role="progressbar" aria-label="Cargando"><i></i></div></section>');
    while (!listo) { $('.carga i', UI)?.style.setProperty('width', Math.min(100, lista.reduce((s, r) => s + Math.min(PESO[r], HECHO[r] || 0), 0) / total * 100) + '%'); await espera(120); }
  }

  /* ================= sonido ================= */
  let ctx = null, voces_ = null, suena = false, desbloqueado = false;
  const BUF = {};
  const SILENCIO = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
  function despierta() {                                      // hay que llamarla dentro de un toque: así el navegador deja sonar todo lo demás
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch {}
    if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); Object.keys(BL).forEach(descifra); } catch {} }
    ctx?.resume?.().catch?.(() => {}); enVela();
    if (!desbloqueado) for (const m of [voz, mus]) { m.src = SILENCIO; m.play()?.catch(() => {}); }
    desbloqueado = true;
  }
  async function descifra(ruta) {
    const n = ruta.slice(2, -4); if (!ctx || !BL[ruta] || BUF[n] || !SONIDOS.includes(n)) return;
    try { const d = await BL[ruta].arrayBuffer(); ctx.decodeAudioData(d, b => { BUF[n] = b; }, () => {}); } catch {}
  }
  function fx(n, vol = 1) {
    if (!ctx || !BUF[n]) return;
    const s = ctx.createBufferSource(), g = ctx.createGain(); g.gain.value = vol; s.buffer = BUF[n]; s.connect(g).connect(ctx.destination); s.start();
  }
  function musica(si) {
    suena = si; ambiente(si ? PRUEBAS[E.paso]?.amb || (['intro', 'dones', 'orden'].includes(E.paso) ? 'viento' : '') : '');
    if (!si || !E.musica) { mus.pause(); return; }
    const u = url('a/musica.mp3'); if (mus.dataset.u !== u) { mus.dataset.u = u; mus.src = u; }
    if (mus.paused) mus.play()?.catch(() => {});
  }
  // Cada sala suena a algo: bajito, más aún mientras alguien habla, en bucle y con fundidos. El archivo trae una vuelta entera y un segundo más,
  // así que el bucle casa siempre, aunque el navegador se coma un poco del principio.
  const VUELTA = { viento: [26, .45], caldera: [23.8086, .4], nieve: [15.8, .45], reloj: [12.81, 1.4], engranajes: [18, .3] };      // segundos y volumen
  let sala = { n: '' };
  const asienta = t => sala.g?.gain.setTargetAtTime(VUELTA[sala.n][1] * (voces_ ? .4 : 1), ctx.currentTime, t);
  async function ambiente(n) {
    if (!ctx || !E.musica) n = '';
    if (n === sala.n) return;
    const { s: s0, g: g0 } = sala, yo = sala = { n };
    if (s0) { g0.gain.setTargetAtTime(0, ctx.currentTime, .5); setTimeout(() => s0.stop(), 2600); }
    if (!n) return;
    try {
      const ruta = `a/amb_${n}.mp3`; await trae(ruta);
      const datos = await BL[ruta].arrayBuffer(), b = await new Promise((si, no) => ctx.decodeAudioData(datos, si, no));
      if (sala !== yo) return;
      const largo = VUELTA[n][0], s = yo.s = ctx.createBufferSource(), g = yo.g = ctx.createGain();
      s.buffer = b; s.loop = true; s.loopStart = .3; s.loopEnd = .3 + largo;
      g.gain.value = 0; asienta(1.2);
      s.connect(g).connect(ctx.destination); s.start(0, .3);
    } catch { if (sala === yo) sala = { n: '' }; }
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { mus.pause(); ctx?.suspend?.().catch?.(() => {}); if (voces_) voz.pause(); for (const v of [vid, V1, V2]) { v._iba = !v.paused && !v.ended; v.pause(); } }
    else { ctx?.resume?.().catch?.(() => {}); if (suena) musica(true); for (const v of [vid, V1, V2]) if (v._iba) v.play().catch(() => {}); if (voces_ && voz.paused && !voz.ended && !enPanel) voz.play().catch(() => {}); }
  });
  document.addEventListener('pointerdown', () => { if (ctx && ctx.state !== 'running') ctx.resume().catch(() => {}); if (suena && mus.paused) musica(true); }, true);

  // Dice un audio y va pintando sus subtítulos. Devuelve true si llega al final o se salta, y false si lo corta otra cosa.
  // «cara» es un retrato que mueve los labios, y «peli», el número de escena de un plano hablado: los dos van detrás de la voz.
  // Si el navegador no deja sonar, todo sigue su curso con un reloj propio y la partida no se para.
  function habla(clip, pinta, avisos = [], { cara = null, peli = 0, desde = 0 } = {}) {
    calla();
    return new Promise(fin => {
      const lineas = SUB[clip] || [], dur = DUR[clip] || 4, cola = [...avisos];
      let mudo = false, t0 = 0, antes = -1, i = -1, quieto = 0;
      const h = voces_ = { fin: ok => {
        if (voces_ !== h) return; voces_ = null; asienta(.8); clearInterval(h.r); cancelAnimationFrame(h.c); voz.onended = voz.onerror = null; voz.pause();
        if (cara) gesto(cara, clip, -1); if (peli && peli === nFondo) { vid.pause(); vid.playbackRate = 1; }
        fin(ok);
      } };
      asienta(.25);
      const hora = () => mudo ? (performance.now() - t0) / 1000 : voz.currentTime;
      const enmudece = () => { if (voces_ === h && !mudo) { mudo = true; t0 = performance.now() - Math.max(desde, antes) * 1000; } };
      voz.onended = () => h.fin(true); voz.onerror = enmudece;
      voz.src = url(`a/${clip}.mp3`);
      if (desde) { voz.currentTime = desde; voz.addEventListener('loadedmetadata', () => { if (voces_ === h && voz.currentTime < desde - 1) voz.currentTime = desde; }, { once: true }); }
      voz.play()?.catch(e => { if (e.name !== 'AbortError') enmudece(); });
      h.r = setInterval(() => {
        if (enPanel) { t0 += 80; return; }
        const t = hora();
        if (!mudo) { quieto = t === antes && !document.hidden ? quieto + 1 : 0; antes = t; if (quieto > 50) enmudece(); }
        while (cola.length && t >= cola[0][0]) cola.shift()[1]();
        let j = -1; while (j + 1 < lineas.length && lineas[j + 1][0] <= t + .05) j++;
        if (j !== i) { i = j; pinta?.(lineas[j]?.[1] ?? '', j); }
        if (mudo && t > dur + .3) h.fin(true);
      }, 80);
      const cuadro = () => {
        if (voces_ !== h) return; h.c = requestAnimationFrame(cuadro);
        const t = hora(), anda = !enPanel && t > 0 && (mudo || !voz.paused), ya = t - E.labios / 1000;
        if (cara) gesto(cara, clip, anda ? ya : -1);
        if (peli && peli === nFondo) ata(anda, ya);
      };
      if (cara || peli) h.c = requestAnimationFrame(cuadro);
    });
  }
  // El vídeo persigue al audio, y nunca al revés: un desfase pequeño se corrige yendo un pelo más deprisa o más despacio; uno grande, de un salto.
  let mirado = 0, saltado = 0;
  function ata(anda, t) {
    if (!anda || t < 0) { if (!vid.paused) vid.pause(); return; }
    if (vid.ended || t >= vid.duration) return;
    if (vid.paused) vid.play().catch(() => {});
    vid.classList.add('ve');
    const ya = performance.now(), d = vid.currentTime - t; if (ya - mirado < 150) return; mirado = ya;
    if (Math.abs(d) > .3) { if (ya - saltado > 900) { saltado = ya; vid.currentTime = t + .12; } }
    else vid.playbackRate = Math.abs(d) < .03 ? 1 : Math.max(.8, Math.min(1.2, 1 - d * 1.6));
  }
  // Un retrato son siete bocas en fila (cuál toca lo dice BOCA, en textos.js) y, debajo, las mismas con los ojos cerrados.
  const retrato = q => { const c = document.createElement('i'); c.className = 'cara ' + q; return c; };
  function gesto(c, clip, t) {
    const ms = performance.now(); if (!(ms < c._ojo + 130)) c._ojo = ms + 1500 + Math.random() * 3200;
    const p = `${(t < 0 ? 0 : +(BOCA[clip]?.[Math.floor(t * 15)] || 0)) / .06}% ${ms > c._ojo ? 100 : 0}%`;
    if (c._p !== p) c.style.backgroundPosition = c._p = p;
  }
  const calla = () => voces_?.fin(false), salta = () => voces_?.fin(true);

  /* ================= escena ================= */
  const RESPIRA = ['torre_muerta', 'torre', 'patio'];
  let nFondo = 0, fotoAhora = '';
  function cambiaFoto(f) {
    if (f === fotoAhora) return; fotoAhora = f;
    const n = new Image(); n.alt = ''; n.className = `entra ${RESPIRA.includes(f) ? 'respira' : ''}`; n.src = `i/${f}.webp`; vid.before(n);
    setTimeout(() => { while (n.previousElementSibling) n.previousElementSibling.remove(); }, 1100);
  }
  let seFue = -1e4;                                           // el vídeo anterior tarda en desvanecerse: hasta entonces no se puede cambiar por otro
  const retira = () => { if (vid.classList.contains('ve')) seFue = performance.now(); vid.classList.remove('ve', 'seco', 'peli'); };
  const quedaVelo = () => Math.max(0, seFue + 900 - performance.now());
  async function fondo(f, video = '', bucle = true) {
    const id = ++nFondo;
    if (QUIETO && bucle) video = '';   // «reducir movimiento»: las salas, quietas
    if (bucle && video && vid.dataset.v === video && vid.classList.contains('ve')) return;
    cambiaFoto(f); retira();
    if (!video) { vid.dataset.v = ''; setTimeout(() => { if (id === nFondo) vid.pause(); }, 900); return; }
    const q = quedaVelo(); if (q) { await espera(q); if (id !== nFondo) return; }
    vid.loop = bucle; vid.playbackRate = 1; vid.dataset.v = video; vid.src = url(`v/${video}.mp4`);
    try { await vid.play(); if (id === nFondo) vid.classList.add('ve'); } catch {}
  }
  // Prepara una película que va atada a una voz: la foto debajo y el vídeo listo en su primer fotograma, para que arranque a la vez que ella.
  // Con «corte» no espera a que se desvanezca lo que hubiera. Devuelve su número de escena, o 0 si no puede ser.
  async function pelicula(f, clip, corte = false, desde = 0) {
    const id = ++nFondo;
    cambiaFoto(f); retira(); vid.classList.toggle('seco', corte);
    const q = corte ? 0 : quedaVelo(); if (q) { await espera(q); if (id !== nFondo) return 0; }
    vid.loop = false; vid.playbackRate = 1; vid.dataset.v = clip; vid.src = url(`v/${clip}.mp4`);
    const listo = vid.play().then(async () => {
      if (id !== nFondo) return false;
      vid.pause(); const ya = new Promise(si => vid.addEventListener('seeked', si, { once: true })); vid.currentTime = desde;
      await Promise.race([ya, espera(600)]); return true;
    }, () => false);
    if (!await Promise.race([listo, espera(4000)]) || id !== nFondo) return 0;
    vid.classList.add('peli'); return id;
  }
  // Al acertar, la placa se parte y detrás gira el fuego: un vídeo para abrir y otro en bucle que lo releva sin que se note.
  async function portal() {
    if (QUIETO) return;
    const sigue = () => PUERTA.classList.contains('abre');
    try { await V1.play(); } catch { return; }                // si no hay vídeo, queda el resplandor
    if (!sigue()) { V1.pause(); return; }
    PUERTA.classList.add('fuego');
    V1.ontimeupdate = () => { if (V1.currentTime > 4.2) { V1.ontimeupdate = null; if (sigue()) V2.play().then(() => PUERTA.classList.add('gira'), () => {}); } };
  }
  function apagaPortal() { V1.ontimeupdate = null; PUERTA.classList.remove('abre', 'mal', 'fuego', 'gira', 'cruza');
    for (const [v, r] of [[V1, 'v/abre.mp4'], [V2, 'v/horno.mp4']]) {   // quedan cargados y en el primer fotograma para la próxima
      v.pause(); const u = url(r);
      if (v.getAttribute('src') !== u) v.src = u; else if (v.currentTime) v.currentTime = 0;
    }
  }
  let tPuerta;
  function puerta(si) {
    clearTimeout(tPuerta);
    PUERTA.classList.toggle('ve', si); document.body.classList.toggle('claro', si);
    if (si) { apagaPortal(); tPuerta = setTimeout(() => vid.pause(), 700); return; }      // la sala queda tapada: que descanse
    if (vid.paused && !vid.ended && vid.classList.contains('ve')) vid.play().catch(() => {});
    tPuerta = setTimeout(() => { if (V1.getAttribute('src')) apagaPortal(); }, 700);
  }
  // Se entra por el fuego: la cerradura crece hasta tragarse la pantalla y, detrás del fogonazo, ya está la escena.
  function cruza() {
    if (!PUERTA.classList.contains('ve')) return;
    PUERTA.classList.add('cruza'); UI.insertAdjacentHTML('beforeend', '<div class="destello pasa"></div>'); puerta(false);
  }
  function barra(si, g = ganados()) {
    $('#trozos').hidden = !si;
    $('#trozos').innerHTML = TROZO.map((s, i) => i < g ? `<b class="si" role="img" aria-label="${s}">${PIEZAS.rotulo(s)}</b>` : '<b></b>').join('');
    FAROL.style.setProperty('--luz', g / 5);
  }

  /* ================= interfaz ================= */
  let acc = {}, reloj;
  function ui(html, acciones = {}) { clearInterval(reloj); UI.innerHTML = html; acc = acciones; document.body.dataset.v = UI.firstElementChild?.classList[0] || ''; }
  UI.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b || b.disabled || !acc[b.dataset.a]) return; fx('toque', .7); acc[b.dataset.a](b); });
  document.addEventListener('keydown', e => {
    if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.('input')) return;
    const b = $$('[data-t]', UI).find(b => b.dataset.t === e.key.toUpperCase()); if (b) { e.preventDefault(); b.click(); }
  });
  const SALTAR = '<div class="narra"><button class="fina" data-a="salta">Saltar</button></div>';
  function subt(cara) {
    SUBT.innerHTML = '<p></p>'; if (cara) SUBT.prepend(cara); SUBT.hidden = false;
    const p = $('p', SUBT); return t => { p.textContent = t; };
  }
  // Una voz a pantalla completa. Con «escena» lleva su película: quien habla sale en ella y el retrato sobra, salvo que se pida «junto».
  // Los avisos pueden depender de si la película ha podido ser o no.
  async function narra(clip, cara, { avisos = [], escena = '', antes = '', junto = false } = {}) {
    const yo = turno; let ya = false; ui(antes + SALTAR, { salta: () => { ya = true; salta(); } });      // también si saltan mientras se prepara el vídeo
    const peli = escena ? await pelicula(escena, clip) : 0; if (yo !== turno) return false;
    const c = cara && (!peli || junto) ? retrato(cara) : null;
    if (!ya) await habla(clip, subt(c), typeof avisos === 'function' ? avisos(peli) : avisos, { cara: c, peli });
    if (yo !== turno) return false;
    SUBT.hidden = true; return true;
  }
  // Un mensaje dentro de una pantalla: al lado del texto asoma quien lo dice, moviendo los labios.
  const mensaje = t => `<div class="dice"><p class="txt" aria-live="polite">${t}</p></div>`;
  const quita = (p, t) => { p.textContent = t; $('.cara', p.parentNode)?.remove(); };
  function dice(p, clip, { peli = 0, aLineas = false } = {}) {
    quita(p, aLineas ? '' : frase(clip));
    const cara = peli ? null : retrato(QUIEN(clip)); if (cara) p.before(cara);
    return habla(clip, aLineas ? t => { p.textContent = t; } : null, [], { cara, peli });
  }
  const quien = i => E.nombres[i] ? `<b>${esc(E.nombres[i])}</b>, ${DON[i].art} ${DON[i].n}` : `<b>${DON[i].art} ${DON[i].n}</b>`;

  /* ================= los pasos ================= */
  function ve(paso, directo = false, fase = 0) {
    E.paso = paso; E.fase = fase; guarda(); calla(); SUBT.hidden = true; document.body.classList.remove('tapado'); document.body.dataset.paso = paso;
    if (paso === 'inicio') portada();
    else if (PRUEBAS[paso]) prueba(paso, directo);
    else ({ intro, dones, orden, sellos, fin })[paso](directo);
  }

  function portada() {
    turno++; calla(); musica(false); puerta(false); barra(false); SUBT.hidden = true;
    fondo('torre_muerta'); bruma(1); ascuas(16);
    const medias = !['inicio', 'fin'].includes(E.paso);
    ui(`<section class="portada"><h1>La última noche de Brumaluz</h1>
      <p>Una aventura para cuatro aprendices. Subid el volumen y bajad las luces.</p>
      <button class="brasa" data-a="entra">${medias ? 'Seguir la partida' : 'Comenzar'}</button>
      <div class="fila">${medias ? '<button class="fina" data-a="cero">Empezar desde el principio</button>' : ''}
      ${!COMO_APP && document.fullscreenEnabled && !document.fullscreenElement ? '<button class="fina" data-a="grande">Ver a pantalla completa</button>' : ''}
      <button class="fina" data-a="instala" ${!COMO_APP && (instalar || APPLE) ? '' : 'hidden'}>Instalar en este aparato</button></div>
      <p id="guardado"></p></section>`, {
      instala,
      entra: async () => {
        const yo = turno; despierta();
        await carga(medias ? E.paso : 'intro'); if (yo !== turno) return;
        if (medias) ve(E.paso, true, E.fase); else { E.seg = 0; ve('intro'); }
      },
      cero: () => { E = otraVez(); guarda(); portada(); },
      grande: async b => { try { await document.documentElement.requestFullscreen(); } catch {} b.remove(); }
    });
    pintaGuardado();
  }

  async function intro() {                                    // el vuelo hasta la torre, los faroleros en lo suyo, y la Bruma
    const yo = ++turno;
    puerta(false); barra(false); bruma(.05, 1); ascuas(0);
    const titulo = [15.3, () => UI.insertAdjacentHTML('afterbegin', '<h1 class="titulo">La última noche de Brumaluz</h1>')];
    const avisos = peli => peli ? [[5.1, () => ascuas(26)], [10.4, () => { bruma(.45, 3); ascuas(0); }], [14.6, () => bruma(1.15, 4)], titulo]
      : [[0, () => { fondo('torre'); bruma(.12, 1); ascuas(26); }], [10.9, () => { fondo('torre_muerta'); bruma(1.15, 8); ascuas(0); }], titulo];
    if (!await narra('intro1', '', { escena: QUIETO ? '' : 'torre_muerta', avisos })) return;
    bruma(.7, 3); ascuas(14); musica(true);
    if (await narra('intro2', 'tiberio', { escena: 'tiberio' }) && yo === turno) ve('dones');
  }

  async function dones(directo) {
    const yo = ++turno; puerta(false); barra(false); bruma(.6); ascuas(14); musica(true);
    if (!directo) {                                           // Tiberio los presenta, y cada medallón se enciende cuando lo nombra
      fondo('tiberio');
      const luz = i => $$('.presenta .meda').forEach((m, j) => m.classList.toggle('on', i === j || i > 3));
      if (!await narra('dones', 'tiberio', { avisos: [[3.64, () => luz(0)], [6.4, () => luz(1)], [9.33, () => luz(2)], [12.4, () => luz(3)], [15.4, () => luz(4)]],
        antes: `<section class="presenta"><div>${DON.map(d => `<i class="meda ${d.id}" style="left:${d.x}%;top:${d.y}%"></i>`).join('')}</div></section>` })) return;
    }
    if (yo !== turno) return;
    fondo('tiberio', 'tiberio');
    ui(`<section class="dones"><h2>Elegid vuestro don</h2><p class="txt">Un don y un nombre para cada uno.</p><ul>${DON.map((d, i) => `<li><i class="meda ${d.id}"></i><b>${d.n}</b><small>${d.que}</small>
      <input id="n${i}" maxlength="14" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="done" placeholder="Nombre" aria-label="Nombre de quien tiene el don: ${d.n}" value="${esc(E.nombres[i])}"></li>`).join('')}</ul>
      <button class="brasa" data-a="listos">Estamos listos</button></section>`, { listos: () => ve('t1') });
    $$('.dones input').forEach((n, i) => { n.oninput = () => { E.nombres[i] = n.value.trim(); guarda(); }; n.onkeydown = e => { if (e.key === 'Enter') n.blur(); }; });
  }

  async function prueba(k, directo) {
    const yo = ++turno, p = PRUEBAS[k], f = p.fases[E.fase];
    puerta(false); barra(true); bruma(niebla()); ascuas(10 + ganados() * 7); musica(true);
    if (k === 't3' && !E.fase && !directo) fondo('patio', 'bestias', false); else if (directo || !p.peli) fondo(p.foto, p.video);
    if (!directo) {
      if (!await narra(f.voz, p.cara, { escena: p.peli ? p.foto : '' })) return;
      if (f.sonidos && !await oyeBestias()) return;
    }
    if (yo === turno) ficha(k);
  }
  async function oyeBestias() {                               // a oscuras y en silencio: solo se oyen ellas
    const yo = turno; musica(false); bruma(1.35, 1.2); SUBT.hidden = true;
    ui(`<section class="oye"><i class="meda murcielago"></i><p></p><ol>${'<li></li>'.repeat(4)}</ol></section>${SALTAR}`, { salta });
    const p = $('.oye p'), li = $$('.oye li');
    await habla('bestias', (t, j) => { p.textContent = t; li.forEach((l, i) => l.classList.toggle('on', i <= j)); });
    if (yo !== turno) return false;
    bruma(niebla()); musica(true); return true;
  }

  // La ficha se queda en pantalla mientras juegan con las cosas de verdad.
  const CARGA = 50000;
  const COMO = '<img class="como" src="i/bandeja.webp" alt="Dos manos sujetan un papel tumbado, con el borde pegado a un espejo. El papel tiene medio sol dibujado, y el reflejo lo completa.">';
  let P = { id: '' };
  function ficha(k) {
    const p = PRUEBAS[k], f = p.fases[E.fase], id = k + E.fase;
    if (P.id !== id) P = { id, usadas: 0, desde: Date.now(), hechos: [] };
    if (p.peli) fondo(p.foto, p.video);
    ui(`<section class="ficha">${k === 't1' && P.usadas > 1 ? COMO : ''}<h2>${p.titulo}</h2>${mensaje(f.texto)}
      ${k === 't2' ? `<ol class="pocima">${POCIMA.map((n, i) => `<li><button data-a="paso" data-i="${i}" aria-pressed="${!!P.hechos[i]}"><i style="background-position:${i / .03}% 0"></i><b>${i + 1}. ${n}</b><small>${esc(E.nombres[i] || DON[i].n)}</small></button></li>`).join('')}</ol>` : ''}
      <p class="dirige">${p.lider < 0 ? DON.map(d => `<i class="meda ${d.id}"></i>`).join('') + '<span>Esta la dirigís los cuatro</span>' : `<i class="meda ${DON[p.lider].id}"></i><span>Dirige ${quien(p.lider)}</span>`}</p>
      <div class="fila"><button class="fina" data-a="otra">Escuchar otra vez</button><button class="fina pista" data-a="pista"><i></i><span>Pedir ayuda</span></button></div>
      ${f.sonidos ? '<button class="metal" data-a="bestias">Escuchar a las bestias</button>' : ''}
      ${E.sin ? '<button class="metal" data-a="pieza">Ver las piezas</button>' : ''}
      <button class="brasa" data-a="listo">${f.boton}</button></section>`, {
      otra: async () => { if (await narra(f.voz, p.cara, { escena: p.peli ? p.foto : '' })) ficha(k); },
      paso: b => { const i = b.dataset.i; b.setAttribute('aria-pressed', P.hechos[i] = !P.hechos[i]); },
      bestias: async () => { if (await oyeBestias()) ficha(k); },
      pieza: () => pieza(k),
      pista: () => ayuda(f.pistas, $('.ficha .txt'), p.peli ? p : null),
      listo: () => { calla(); if (f.candado === 'cielo') cielo(k); else if (f.candado) candado(k); else { fx('acierto', .8); ve(k, false, E.fase + 1); } }
    });
    pulsoAyuda(f.pistas);
  }
  function pulsoAyuda(pistas) {
    const b = $('.pista', UI), mide = () => {
      const c = P.usadas >= pistas.length ? 1 : Math.min(1, (Date.now() - P.desde) / CARGA);
      b.style.setProperty('--c', c * 100 + '%'); b.classList.toggle('ya', c >= 1);
      $('span', b).textContent = P.usadas >= pistas.length ? 'Repetir la ayuda' : 'Pedir ayuda';
    };
    mide(); reloj = setInterval(mide, 400);
  }
  async function ayuda(pistas, p, sala) {                     // «sala»: si quien ayuda está ahí delante, contesta en vídeo (en un móvil de pie la taparía el texto)
    if (P.usadas < pistas.length && Date.now() - P.desde >= CARGA) { P.usadas++; P.desde = Date.now(); }
    const c = P.usadas ? pistas[P.usadas - 1] : 'aun'; calla();
    if (c === 't1h2' && !$('.como', UI)) $('.ficha', UI).insertAdjacentHTML('afterbegin', COMO);
    const peli = sala && c !== 'aun' && innerWidth > 599 ? await pelicula(sala.foto, c, true) : 0;
    if (p.isConnected && await dice(p, c, { peli }) && peli === nFondo && p.isConnected) fondo(sala.foto, sala.video);
  }

  /* ================= las cerraduras ================= */
  function candado(k) {
    const f = PRUEBAS[k].fases[E.fase], yo = turno;
    puerta(true); bruma(.35); SUBT.hidden = true;
    ui(`<section class="candado">${mensaje(f.pide)}<div class="mando m-${f.candado}"></div><div class="fila"><button class="fina" data-a="vuelve">Volver a la prueba</button></div></section>`,
      { vuelve: () => { calla(); puerta(false); bruma(niebla()); ficha(k); } });
    const z = $('.mando'), p = $('.candado .txt');
    CANDADO[f.candado](z, {
      dice: t => quita(p, t),
      bien: () => { if (yo !== turno) return; if (E.fase < PRUEBAS[k].fases.length - 1) { fx('cerrojo'); estalla(); ve(k, false, E.fase + 1); } else abierta(k); },
      mal: clip => falla(p, clip, f.pide)
    });
  }
  let nNo = 0;
  async function falla(p, clip, pide) {
    fx('golpe'); try { navigator.vibrate?.(90); } catch {}
    PUERTA.classList.remove('mal'); void PUERTA.offsetWidth; PUERTA.classList.add('mal');
    bruma(1.25, .3); setTimeout(() => { if (PUERTA.classList.contains('ve')) bruma(.35, 2.5); }, 900);
    if (await dice(p, clip || 'no' + (nNo++ % 6 + 1)) && p.isConnected) { await espera(1500); if (p.isConnected && !voces_) quita(p, pide); }
  }
  // Huecos que se van llenando con teclas: sirve para letras, huellas y flechas.
  function secuencia(z, n, pon, comprueba, unicas) {
    let v = [], pausa = false; const h = $$('.huecos span', z);
    const pinta = () => { h.forEach((s, i) => { s.innerHTML = v[i] ? pon(v[i]) : ''; }); if (unicas) $$('.tecla', z).forEach(t => { t.disabled = v.includes(t.dataset.k); }); };
    z.addEventListener('click', async e => {
      const b = e.target.closest('[data-k]'); if (!b || pausa) return;
      fx('toque'); if (b.dataset.k) v.push(b.dataset.k); else v.pop();
      pinta(); if (v.length < n) return;
      pausa = true; await espera(420); if (!z.isConnected || comprueba(v)) return;
      z.classList.add('fallo'); await espera(950); z.classList.remove('fallo'); v = []; pinta(); pausa = false;
    });
  }
  const huecos = n => `<div class="huecos">${'<span></span>'.repeat(n)}</div>`, BORRA = '<button class="metal" data-k="" data-t="BACKSPACE">Borrar</button>';
  const igual = (a, b) => a.join() === b.join();
  const rueda = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
  const COLOR = [['agua clara', '#a4c2bd'], ['dorado', '#f2ae1c'], ['rojo fuego', '#cc3a1c'], ['verde bosque', '#3f9150'], ['azul noche', '#2f63ad'], ['violeta', '#7f48aa']];
  const frasco = c => `<svg viewBox="0 0 100 130" aria-hidden="true"><path class="liq" fill="${c}" d="M15 80 C30 73 40 86 53 79 C65 73 75 84 85 79 C89 104 72 121 50 121 C28 121 11 104 15 80 Z"/><path fill="none" stroke="#dfe9e2" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" d="M38 8 H62 M43 9 V45 C22 53 11 69 11 87 C11 110 28 125 50 125 C72 125 89 110 89 87 C89 69 78 53 57 45 V9"/><path fill="none" stroke="#ffffff88" stroke-width="4" stroke-linecap="round" d="M23 78 C25 69 31 62 38 58"/></svg>`;
  const CANDADO = {
    runas(z, c) {
      z.innerHTML = huecos(4) + `<div class="teclas">${[...'KEHOCXDB'].map(l => `<button class="tecla" data-k="${l}" data-t="${l}" aria-label="${l}">${PIEZAS.runa(l)}</button>`).join('')}</div>` + BORRA;
      secuencia(z, 4, PIEZAS.runa, v => {
        if (v.join('') === 'DOCE') { c.bien(); return true; }
        c.mal([...v].sort().join('') === 'CDEO' ? 't1x' : '');       // las que son, pero desordenadas
      });
    },
    huellas(z, c) {
      z.innerHTML = huecos(4) + `<div class="teclas">${['caballo', 'cuervo', 'serpiente', 'lobo'].map(h => `<button class="tecla" data-k="${h}" aria-label="Huella de ${h}">${PIEZAS.HUELLA[h]}</button>`).join('')}</div>` + BORRA;
      secuencia(z, 4, h => PIEZAS.HUELLA[h], v => { if (igual(v, PIEZAS.BESTIAS.map(b => b[0]))) { c.bien(); return true; } c.mal(); }, true);
    },
    flechas(z, c) {
      z.classList.add('lado');
      const T = { arriba: 'ARROWUP', izquierda: 'ARROWLEFT', derecha: 'ARROWRIGHT', abajo: 'ARROWDOWN' };
      z.innerHTML = huecos(4) + `<div class="cruceta">${Object.keys(T).map(d => `<button class="tecla" data-k="${d}" data-t="${T[d]}" aria-label="${d}">${PIEZAS.flecha(d, false)}</button>`).join('')}</div>` + BORRA;
      secuencia(z, 4, d => PIEZAS.flecha(d, false), v => {
        if (igual(v, PIEZAS.BESTIAS.map(b => b[2]))) { c.bien(); return true; }
        c.mal(igual(v, PIEZAS.BESTIAS.map(b => b[1])) ? 't3x' : '');
      });
    },
    frascos(z, c) {
      const v = [0, 0, 0], tras = ['Tras el polvo de sol', 'Tras el polvo de luna', 'Tras las lágrimas'];
      z.innerHTML = `<div class="frascos">${tras.map((t, i) => `<button data-i="${i}">${frasco(COLOR[0][1])}<b aria-live="polite">${COLOR[0][0]}</b><small>${t}</small></button>`).join('')}</div><button class="brasa" data-abre>Abrir la cerradura</button>`;
      z.addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b) return; fx('toque');
        if (b.dataset.i) { const i = +b.dataset.i; v[i] = v[i] % 5 + 1; $('.liq', b).style.fill = COLOR[v[i]][1]; $('b', b).textContent = COLOR[v[i]][0]; }
        else if (v.includes(0)) c.dice('Cada frasco necesita su color. Tocadlos los tres.');
        else if (igual(v, [1, 2, 1])) c.bien(); else c.mal('t2x');
      });
    },
    ruedas(z, c) {
      const v = [0, 0, 0, 0];
      z.innerHTML = `<div class="ruedas">${v.map((_, i) => `<div data-i="${i}"><button data-s="1" aria-label="Subir la cifra ${i + 1}">${rueda('M5 15 L12 8 L19 15')}</button><output>0</output><button data-s="9" aria-label="Bajar la cifra ${i + 1}">${rueda('M5 9 L12 16 L19 9')}</button></div>`).join('')}</div><button class="brasa" data-abre>Abrir la cerradura</button>`;
      const gira = (r, s) => { const i = +r.dataset.i; v[i] = (v[i] + s) % 10; $('output', r).textContent = v[i]; fx('toque'); };
      let y0 = null, movido = false;
      z.addEventListener('pointerdown', e => { if (e.target.closest('[data-i]')) { y0 = e.clientY; movido = false; } });
      z.addEventListener('pointermove', e => { const r = e.target.closest('[data-i]'); if (y0 === null || !r) return; const d = e.clientY - y0; if (Math.abs(d) > 24) { gira(r, d < 0 ? 1 : 9); y0 = e.clientY; movido = true; } });
      for (const x of ['pointerup', 'pointercancel', 'pointerleave']) z.addEventListener(x, () => { y0 = null; });
      z.addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b) return;
        if (b.dataset.s) { if (!movido) gira(b.parentNode, +b.dataset.s); movido = false; } else if (v.join('') === '4729') c.bien(); else { fx('toque'); c.mal(); }
      });
    }
  };

  /* ---------- el cielo ---------- */
  const CIELO = [
    { n: 'Delfín', g: 24, p: [[-8, -16], [9, -20], [14, -4], [-3, 1], [-16, 24]], l: [[0, 1], [1, 2], [2, 3], [3, 0], [3, 4]] },
    { n: 'Osa Mayor', g: -18, p: [[-38, -12], [-23, -15], [-9, -8], [5, -3], [9, 15], [31, 17], [34, -5]], l: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]] },
    { n: 'Cisne', g: 38, p: [[0, -30], [0, -6], [0, 30], [-26, -1], [25, -13]], l: [[0, 1], [1, 2], [3, 1], [1, 4]] },
    { n: 'Lira', g: -52, p: [[-3, -30], [-11, -15], [6, -12], [-4, 17], [13, 20]], l: [[0, 1], [0, 2], [1, 2], [1, 3], [2, 4], [3, 4]] },
    { n: 'Orión', g: 12, p: [[-16, -30], [17, -25], [-6, -2], [1, 0], [8, 2], [-15, 27], [18, 29]], l: [[0, 2], [1, 4], [2, 3], [3, 4], [2, 5], [4, 6], [0, 1], [5, 6]] },
    { n: 'Casiopea', g: 168, p: PIEZAS.ESTRELLAS, l: [[0, 1], [1, 2], [2, 3], [3, 4]] },
    { n: 'Corona', g: 66, p: [[-28, -14], [-25, 3], [-12, 16], [5, 18], [19, 9], [27, -7]], l: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5]] }
  ];
  function cielo(k) {
    const f = PRUEBAS[k].fases[0], yo = ++turno; let tapado = false, hecho = false;
    bruma(.3, 1.5); SUBT.hidden = true;
    ui(`<section class="cielo"><svg role="group" aria-label="Cielo estrellado"></svg><div class="sobre">${mensaje(f.pide)}<div class="fila"><button class="fina" data-a="vuelve">Volver a la prueba</button></div></div></section>`,
      { vuelve: () => { if (hecho) return; calla(); document.body.classList.remove('tapado'); removeEventListener('resize', pinta); prueba(k, true); } });
    const s = $('.cielo svg'), p = $('.cielo .txt');
    const pinta = () => {
      if (!s.isConnected) return removeEventListener('resize', pinta);
      const W = innerWidth, H = innerHeight, ancho = W > H, C = ancho ? 4 : 2, F = ancho ? 2 : 4, arr = H < 520 ? 12 : 64, cw = W / C, ch = (H - arr - (H < 520 ? 96 : 150)) / F, m = Math.min(cw, ch) / 92;
      let q = 7; const az = () => (q = q * 16807 % 2147483647) / 2147483647;
      s.setAttribute('viewBox', `0 0 ${W} ${H}`);
      s.innerHTML = Array.from({ length: Math.round(W * H / 11000) }, () => `<circle cx="${(az() * W).toFixed()}" cy="${(az() * H).toFixed()}" r="${(.5 + az() * .9).toFixed(1)}" fill="#cfe0ea" opacity="${(.25 + az() * .5).toFixed(2)}"/>`).join('') +
        CIELO.map((o, i) => {
          const col = i % C, fila = i / C | 0, hueco = ancho && fila === 1 ? cw / 2 : !ancho && i === 6 ? cw / 2 : 0;
          const x = cw * (col + .5) + hueco + (az() - .5) * cw * .1, y = arr + ch * (fila + .5) + (az() - .5) * ch * .08;
          return `<g class="grupo" data-i="${i}" tabindex="0" role="button" aria-label="Constelación ${i + 1}, de ${o.p.length} estrellas" transform="translate(${x.toFixed()} ${y.toFixed()}) rotate(${o.g}) scale(${m.toFixed(2)})"><circle r="44" fill="#0000"/>
            ${o.l.map(([a, b]) => `<line x1="${o.p[a][0]}" y1="${o.p[a][1]}" x2="${o.p[b][0]}" y2="${o.p[b][1]}"/>`).join('')}
            ${o.p.map(([a, b]) => `<circle cx="${a}" cy="${b}" r="6.5" fill="#cfe6ff" opacity=".16"/><circle cx="${a}" cy="${b}" r="2.7" fill="#fff"/>`).join('')}</g>`;
        }).join('');
    };
    pinta(); addEventListener('resize', pinta);
    const toca = async g => {
      if (tapado || hecho || yo !== turno) return;
      const o = CIELO[g.dataset.i]; tapado = true; fx('toque');
      if (o.n === 'Casiopea') {
        hecho = true; calla(); g.classList.add('si'); $$('.grupo', s).forEach(x => x !== g && x.classList.add('no')); fx('chispa'); quita(p, 'Casiopea');
        removeEventListener('resize', pinta); abierta(k); return;
      }
      fx('golpe'); try { navigator.vibrate?.(90); } catch {}
      document.body.classList.add('tapado'); bruma(2.1, .6);
      dice(p, 't5x'); await espera(9000); if (yo !== turno) return;
      bruma(.3, 1.6); await espera(1300); if (yo !== turno) return;
      document.body.classList.remove('tapado'); tapado = false; quita(p, f.pide);
    };
    s.addEventListener('click', e => { const g = e.target.closest('.grupo'); if (g) { g.blur(); toca(g); } });
    s.addEventListener('keydown', e => { const g = e.target.closest('.grupo'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toca(g); } });
  }

  /* ---------- se abre: la ley, en su escena, y un trozo de la palabra ---------- */
  async function abierta(k) {
    const yo = ++turno, p = PRUEBAS[k], n = ganados(), noche = $('.cielo', UI);
    calla(); clearTimeout(tPuerta); E.paso = PASOS[PASOS.indexOf(k) + 1]; E.fase = 0; guarda();   // ya está ganado, aunque se recargue la página
    const gira = () => { ui(''); fx('cerrojo'); bruma(.05, 1); PUERTA.classList.add('abre'); portal(); return espera(2300); };
    const lista = QUIETO ? 0 : pelicula(p.cine.luego[1], p.ok, true);      // la escena se prepara detrás, sin que se vea
    await (noche ? espera(2300) : gira()); if (yo !== turno) return;
    const peli = await lista; if (yo !== turno) return;
    if (!peli && noche) { puerta(true); await gira(); if (yo !== turno) return; }
    fx('acierto'); estalla(innerWidth / 2, innerHeight * .4, 90);
    const cara = retrato(p.cara);
    if (peli) await escena(p, n, cara, peli, noche);
    else {                                                    // sin película: la ley y el trozo, sobre la puerta abierta
      barra(true);
      ui(`<section class="ley"><b class="silaba" role="img" aria-label="${TROZO[n]}">${PIEZAS.rotulo(TROZO[n])}</b><p>${p.ley}</p></section>${SALTAR}`, { salta });
      await espera(500); if (yo !== turno) return;
      await habla(p.ok, subt(cara), [], { cara });
    }
    if (yo !== turno) return;
    $('.narra', UI)?.remove(); SUBT.hidden = true;
    UI.insertAdjacentHTML('beforeend', '<button class="brasa sigue" data-a="sigue">Seguir</button>'); acc = { sigue: () => ve(E.paso) };
  }
  // Se cruza la puerta y al otro lado pasa lo que dice la ley. El trozo sale en grande, vuela a su hueco de arriba y la película se funde
  // con el sitio siguiente. Al saltar, acaba igual: el trozo en su hueco, el sitio siguiente detrás y la ley encima de «Seguir».
  async function escena(p, n, cara, peli, noche) {
    const yo = turno, c = p.cine, [t, foto, video] = c.luego; let puesto = false;
    ui(`<section class="cine"></section>${SALTAR}`, { salta });
    if (noche) { noche.classList.add('sale'); UI.append(noche); bruma(.05, 1); setTimeout(() => noche.remove(), 900); }
    await espera(noche ? 0 : 500); if (yo !== turno) return;
    const C = $('.cine', UI);
    const ley = donde => { $('.lema', C)?.remove(); C.insertAdjacentHTML('beforeend', `<p class="lema ${donde}">${p.ley}</p>`); };
    const trozo = () => {
      $('.lema', C)?.classList.add('sale');
      C.insertAdjacentHTML('beforeend', `<b class="silaba" role="img" aria-label="${TROZO[n]}">${PIEZAS.rotulo(TROZO[n])}</b>`);
      fx('chispa', .8); estalla(innerWidth / 2, innerHeight * .44, 70);
    };
    const posa = () => { if (puesto || yo !== turno) return; puesto = true; $('.silaba', C)?.remove(); barra(true); $$('#trozos b')[n].classList.add('nuevo'); };
    const vuela = () => {
      const s = $('.silaba', C), a = s?.getBoundingClientRect(), z = $$('#trozos b')[n].getBoundingClientRect(); if (!s?.animate) return posa();
      const x = z.left + z.width / 2, y = z.top + z.height / 2;
      s.animate([{ transform: 'none' }, { transform: `translate(${x - a.left - a.width / 2}px, ${y - a.top - a.height / 2}px) scale(${z.height / 2 / a.height})` }],
        { duration: 700, easing: 'cubic-bezier(.6, 0, .25, 1)', fill: 'forwards' }).onfinish = () => { if (!puesto && yo === turno) estalla(x, y, 26); posa(); };
    };
    const sigue = () => { fondo(foto, video); bruma(PRUEBAS[E.paso] ? niebla() : .9, 2.5); };
    await habla(p.ok, subt(cara), [[c.entra, cruza], [c.ley, () => ley('arriba')], [c.trozo, trozo], [c.trozo + 1.6, vuela], [t, sigue]], { cara, peli });
    if (yo !== turno) return;
    if (PUERTA.classList.contains('ve')) { vid.classList.remove('ve'); void vid.offsetWidth; cruza(); }      // han saltado antes de entrar: la escena ya no se ve
    ley('abajo'); posa(); if (peli === nFondo) sigue();
  }

  /* ---------- la palabra ---------- */
  async function orden(directo) {
    const yo = ++turno; puerta(false); barra(true); ascuas(20); musica(true);
    const quieta = () => { fondo('torre_muerta'); bruma(.95); };
    if (directo) quieta();
    else {                                                    // una mano de bruma sale del valle y los revuelve
      bruma(.3, 1.5);
      if (!await narra('f0', 'tiberio', { escena: QUIETO ? '' : 'torre_muerta', junto: true, avisos: peli => peli ? [[4.2, () => bruma(.95, 2.5)], [5.6, quieta]] : [[0, quieta]] })) return;
      quieta();
    }
    const v = [], pide = 'Poned los cinco trozos en su sitio.'; let pausa = false;
    P = { id: 'orden', usadas: 0, desde: Date.now() - CARGA / 2 };
    ui(`<section class="candado">${mensaje(pide)}<div class="mando m-palabra"><div class="huecos">${'<button data-h aria-label="Hueco"></button>'.repeat(5)}</div><div class="placas">${TROZO.map((s, i) => `<button data-p="${i}" aria-label="${s}">${PIEZAS.rotulo(s)}</button>`).join('')}</div></div>
      <div class="fila"><button class="fina" data-a="otra">Escuchar otra vez</button><button class="fina pista" data-a="pista"><i></i><span>Pedir ayuda</span></button></div></section>`, {
      otra: () => dice(p, 'f0', { aLineas: true }).then(ok => { if (ok) quita(p, pide); }),
      pista: () => ayuda(['f0h'], p)
    });
    pulsoAyuda(['f0h']);
    const z = $('.mando'), p = $('.candado .txt'), hs = $$('[data-h]', z), ps = $$('[data-p]', z);
    const pinta = () => { hs.forEach((h, i) => { h.innerHTML = v[i] === undefined ? '' : PIEZAS.rotulo(TROZO[v[i]]); }); ps.forEach((b, i) => { b.disabled = v.includes(i); }); };
    z.addEventListener('click', async e => {
      const b = e.target.closest('button'); if (!b || pausa) return; fx('toque');
      if (b.dataset.p) v.push(+b.dataset.p); else v.splice(hs.indexOf(b), 1);
      pinta(); if (v.length < 5) return;
      pausa = true; await espera(500); if (yo !== turno) return;
      if (igual(v.map(i => TROZO[i]), PALABRA)) { calla(); z.classList.add('bien'); fx('acierto'); estalla(); await espera(1900); if (yo === turno) ve('sellos'); return; }
      z.classList.add('fallo'); fx('golpe'); dice(p, 'no2').then(ok => { if (ok && p.isConnected) quita(p, pide); });
      await espera(1000); z.classList.remove('fallo'); v.length = 0; pinta(); pausa = false;
    });
  }

  /* ---------- los cuatro sellos ---------- */
  async function sellos(directo) {
    const yo = ++turno, vivo = () => yo === turno; puerta(false); barra(false); bruma(.12, 3); ascuas(8); musica(true);
    fondo('torre_muerta');
    ui(`<section class="ritual"><div id="disco">${DON.map((d, i) => `<button data-i="${i}" style="left:${d.x}%;top:${d.y}%" aria-label="Sello: ${d.n}"><kbd hidden>${d.tecla}</kbd></button>`).join('')}<i id="fuego"></i></div>
      <button class="fina aparte" data-a="salta">Saltar</button><div class="dice"><i class="cara tiberio"></i><p class="txt" aria-live="polite"></p></div></section>`, { salta });
    const R = $('.ritual'), D = $('#disco'), p = $('.ritual .txt'), cara = $('.ritual .cara'), aparte = $('.aparte'), bs = $$('#disco button');
    const dedos = new Map(), teclas = new Set(), fijos = new Set(); let uno = false, abierto = false;
    const puestos = () => new Set([...dedos.values(), ...teclas, ...fijos]);
    const pinta = () => { const s = puestos(); bs.forEach((b, i) => { const si = s.has(i); if (si && !b.classList.contains('on')) { fx('toque'); try { navigator.vibrate?.(30); } catch {} } b.classList.toggle('on', si); }); };
    const suelta = e => { if (dedos.delete(e.pointerId)) pinta(); };
    const tecla = si => e => { const i = DON.findIndex(d => d.tecla === e.key.toUpperCase()); if (i < 0 || !abierto) return; if (si) teclas.add(i); else teclas.delete(i); pinta(); };
    const baja = tecla(true), sube = tecla(false), borra = () => { teclas.clear(); pinta(); };
    D.addEventListener('pointerdown', e => {
      const b = e.target.closest('button'); if (!b || !abierto) return; e.preventDefault(); const i = +b.dataset.i;
      if (e.pointerType === 'mouse' || uno) { if (fijos.has(i) && !uno) fijos.delete(i); else fijos.add(i); } else dedos.set(e.pointerId, i);
      pinta();
    });
    D.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat && abierto) { const b = e.target.closest('button'); if (b) { e.preventDefault(); fijos.add(+b.dataset.i); pinta(); } } });
    D.addEventListener('touchstart', e => e.preventDefault(), { passive: false }); R.addEventListener('contextmenu', e => e.preventDefault());
    addEventListener('pointerup', suelta); addEventListener('pointercancel', suelta); addEventListener('keydown', baja); addEventListener('keyup', sube); addEventListener('blur', borra);
    const limpia = () => { removeEventListener('pointerup', suelta); removeEventListener('pointercancel', suelta); removeEventListener('keydown', baja); removeEventListener('keyup', sube); removeEventListener('blur', borra); };

    if (!directo) { await habla('f1', t => { p.textContent = t; }, [], { cara }); if (!vivo()) return limpia(); }
    abierto = true; aparte.hidden = true;
    const tactil = matchMedia('(any-pointer: coarse)').matches || navigator.maxTouchPoints > 0;
    if (matchMedia('(any-pointer: fine)').matches) $$('kbd', D).forEach(k => { k.hidden = false; });
    const pide = tactil ? 'Un dedo cada uno en su sello, todos a la vez y sin soltar.' : 'Una tecla cada uno, A, F, J y L, todas a la vez y sin soltar.';
    p.textContent = pide;
    acc = { uno: () => { uno = true; aparte.hidden = true; p.textContent = 'Tocad los sellos de uno en uno: se quedarán encendidos.'; } };
    let desde = Date.now(), gritos = 0;
    const llama = [.12, .34, .6, 1];
    const juntos = async ms => {                              // espera un rato y comprueba que nadie ha soltado su sello
      const hasta = Date.now() + ms; let falta = 0;
      while (Date.now() < hasta) { await espera(60); if (!vivo()) return false; falta = puestos().size < 4 ? falta + 60 : 0; if (falta > 800) return false; }
      return true;
    };
    const grito = si => { $('.grito', R)?.remove(); if (si) R.insertAdjacentHTML('beforeend', '<b class="grito">¡Alumbranoche!</b>'); };
    while (gritos < 3 && vivo()) {
      if (puestos().size < 4) {
        if (!uno && Date.now() - desde > 14000 && aparte.hidden) { aparte.textContent = 'Encender los sellos de uno en uno'; aparte.dataset.a = 'uno'; aparte.hidden = false; }
        await espera(60); continue;
      }
      aparte.hidden = true; p.textContent = 'Preparados…'; fx('rumor');
      let ok = await juntos(gritos ? 700 : 2400);
      if (ok) {
        const c = `s${gritos + 1}`; p.textContent = SUB[c][0][1]; D.style.setProperty('--b', 1.05); estalla(innerWidth / 2, innerHeight / 2, 24);
        habla(c, null, [], { cara }); ok = await juntos(DUR[c] * 1000 - 250);
        if (ok) { grito(true); ok = await juntos(3400); grito(false); }
      }
      if (!vivo()) break;
      if (ok) { gritos++; fx('chispa'); $('#fuego').style.setProperty('--f', llama[gritos]); estalla(innerWidth / 2, innerHeight / 2, 50 + gritos * 40); ascuas(20 + gritos * 20); }
      else { desde = Date.now(); const s = puestos(), f = DON.filter((_, i) => !s.has(i)); D.style.setProperty('--b', .72); p.textContent = f.length === 1 ? `¡No soltéis! Falta ${f[0].art} ${f[0].n}.` : '¡No soltéis los sellos! Todos a la vez.'; }
    }
    limpia(); if (!vivo()) return;
    $('.dice', R).remove(); R.classList.add('arde'); await espera(900); if (vivo()) ve('fin');
  }

  /* ---------- la Llama ---------- */
  async function fin(directo) {
    const yo = ++turno; musica(false); puerta(false); barra(false); $('#trozos').hidden = true; bruma(.02, 1.5); ascuas(80);
    const min = Math.max(1, Math.round(E.seg / 60));
    const heroes = `<ul>${DON.map((d, i) => `<li><i class="meda ${d.id}"></i>${esc(E.nombres[i] || d.n)}</li>`).join('')}</ul>`;
    let cerrado = false;
    const cierre = () => {
      if (cerrado || yo !== turno) return; cerrado = true; SUBT.hidden = true; fondo('torre', 'faroles');
      ui(`<section class="fin"><h2>La Llama ha vuelto a arder</h2>${heroes}<p class="acertijo">Vuestra recompensa os espera en la cueva donde siempre es invierno. Al abrir su puerta, se enciende una luz.</p>
        <p>Faroleros de Brumaluz, lo habéis logrado en ${min} ${min === 1 ? 'minuto' : 'minutos'}.</p><div class="fila"><button class="metal" data-a="leyes">Los secretos de la luz</button><button class="metal" data-a="inicio">Volver a la portada</button></div></section>`,
        { leyes: secretos, inicio: () => { calla(); E = otraVez(); guarda(); portada(); } });
    };
    if (directo) { cierre(); return; }
    // Antes de que se encienda la torre, los cuatro animales salen de los sellos y suben a prender la Llama. Sin película, o con «reducir movimiento», se empieza ya encendida.
    const PRENDE = 12.75, peli = await pelicula('torre_muerta', 'final', false, QUIETO ? PRENDE : 0); if (yo !== turno) return;
    if (!peli) fondo('torre');
    const chispas = () => estalla(innerWidth / 2, innerHeight * .45, 160); chispas();
    ui(SALTAR + '<div class="destello"></div>', { salta: () => { if (voz.currentTime < PRENDE) voz.currentTime = PRENDE; cierre(); } });       // al saltar, la música y el acertijo siguen sonando
    const s = subt(null);
    const lema = () => { if (cerrado) return; UI.insertAdjacentHTML('afterbegin', `<section class="fin breve"><h2>Faroleros de Brumaluz</h2>${heroes}</section>`); estalla(innerWidth / 2, innerHeight * .5, 120); };
    habla('final', s, [[PRENDE, chispas], [37.28, lema], [42.58, () => { const b = $('.breve'); b?.classList.add('sale'); setTimeout(() => b?.remove(), 650); }], [60.28, cierre]],
      { peli, desde: peli && !QUIETO ? 0 : PRENDE }).then(cierre);
  }
  // Para después de merendar: qué había de verdad detrás de cada ley.
  function secretos() {
    const L = [['El espejo', 'devuelve cada rayo de luz con la misma inclinación con la que le llega. Por eso, al apoyar media runa, detrás del cristal aparece su gemela, y entre las dos hacen una entera.'],
      ['El polvo de sol', 'es cúrcuma. Con el bicarbonato, que es lo contrario de un ácido, se pone roja. Con el limón, que es ácido, vuelve a ser amarilla. Y la espuma era gas, el mismo de los refrescos.'],
      ['Un vaso redondo con agua', 'es una lupa. Si alejáis el dibujo, los rayos de luz se cruzan por el camino, y la izquierda pasa a la derecha.'],
      ['El papel', 'deja pasar un poco de luz. Con la linterna detrás, las dos hojas se ven a la vez.'],
      ['Casiopea', 'existe de verdad. De sus cinco estrellas, la luz de la más cercana salió de allí hace más de cincuenta años. Buscadla esta noche, mirando al norte.']];
    capa(`<div class="secretos"><h2>Los secretos de la luz</h2><ol>${L.map(([a, b], i) => `<li><h3>${Object.values(PRUEBAS)[i].ley}</h3><p><b>${a}</b> ${b}</p></li>`).join('')}</ol></div>`);
  }

  /* ================= sin materiales: las piezas en pantalla ================= */
  function capa(html, clase = '') {
    const c = document.createElement('div'); c.className = 'capa ' + clase; c.innerHTML = html + '<button class="metal cierra">Cerrar</button>'; document.body.append(c);
    $('.cierra', c).onclick = () => { fx('toque'); c.remove(); }; return c;
  }
  function pieza(k) {
    if (k === 't1') {                                         // un espejo de mentira: la mitad de arriba repite, del revés, lo que se mueve en la de abajo
      const c = capa(`<div class="espejo">${`<div>${[...'COED'].map((l, i) => `<div class="hoja" style="left:${2 + i * 24.7}%;top:${[25, 32, 22, 30][i]}%">${PIEZAS.media(l)}</div>`).join('')}</div>`.repeat(2)}</div><p>Acercad las runas al espejo hasta que lo toquen, y luego ponedlas en orden.</p>`);
      const [luna, mesa] = $('.espejo', c).children; let z = 1;
      [...mesa.children].forEach((h, i) => {
        let a = null;
        h.onpointerdown = e => { a = [e.clientX - h.offsetLeft, e.clientY - h.offsetTop]; h.style.zIndex = luna.children[i].style.zIndex = ++z; try { h.setPointerCapture(e.pointerId); } catch {} };
        h.onpointermove = e => {
          if (!a) return;
          const W = mesa.clientWidth, H = mesa.clientHeight, x = Math.max(0, Math.min(W - h.offsetWidth, e.clientX - a[0])); let y = Math.max(0, Math.min(H * .6, e.clientY - a[1])); if (y < 12) y = 0;
          if (!y && h.offsetTop > 1) fx('toque');
          for (const q of [h, luna.children[i]]) { q.style.left = x / W * 100 + '%'; q.style.top = y / H * 100 + '%'; }
        };
        h.onpointerup = h.onpointercancel = () => { a = null; };
      });
    }
    if (k === 't2') {
      const pasos = [['El agua', '#a4c2bd'], ['El polvo de sol', '#f2ae1c'], ['El polvo de luna', '#cc3a1c'], ['Las lágrimas ácidas', '#f2ae1c']]; let i = 0;
      const c = capa(`<div class="vaso"><svg viewBox="0 0 100 120" aria-hidden="true"><path class="liq" fill="#0000" d="M19 46 H81 L75 110 H25 Z"/><path fill="none" stroke="#dfe9e2" stroke-width="3.4" stroke-linejoin="round" d="M14 8 L24 113 H76 L86 8"/></svg></div><button class="brasa echa">Echar: ${pasos[0][0].toLowerCase()}</button>`);
      $('.echa', c).onclick = e => { $('.liq', c).style.fill = pasos[i][1]; fx('chispa', .6); i++; if (i < 4) e.target.textContent = 'Echar: ' + pasos[i][0].toLowerCase(); else e.target.remove(); };
    }
    if (k === 't3') {
      const cartas = agua => PIEZAS.BESTIAS.map((b, i) => [b, i]).sort((a, b) => [2, 0, 3, 1][a[1]] - [2, 0, 3, 1][b[1]]).map(([b]) => `<div class="hoja gira"><small>${b[0]}</small>${E.fase < 2 ? PIEZAS.HUELLA[b[0]] : PIEZAS.flecha(b[agua ? 2 : 1])}</div>`).join('');
      const c = capa(`<div class="cartas">${cartas(false)}</div>${E.fase < 2 ? '' : '<button class="brasa mira">Mirar a través del agua</button>'}`);
      let agua = false; const m = $('.mira', c); if (m) m.onclick = () => { agua = !agua; fx('toque'); $('.cartas', c).classList.toggle('agua', agua); $('.cartas', c).innerHTML = cartas(agua); m.textContent = agua ? 'Mirar sin el agua' : 'Mirar a través del agua'; };
    }
    if (k === 't4') {
      const c = capa(`<div class="mitades"><div class="hoja">${PIEZAS.mitad('a')}</div><div class="hoja">${PIEZAS.mitad('b')}</div></div><p>Arrastrad una hoja encima de la otra hasta que coincidan las cruces.</p>`);
      $$('.mitades .hoja', c).forEach(h => {
        let x = 0, y = 0, a = null;
        h.onpointerdown = e => { a = [e.clientX - x, e.clientY - y]; try { h.setPointerCapture(e.pointerId); } catch {} };
        h.onpointermove = e => { if (a) { x = e.clientX - a[0]; y = e.clientY - a[1]; h.style.transform = `translate(${x}px,${y}px)`; } };
        h.onpointerup = h.onpointercancel = () => { a = null; };
      });
    }
    if (k === 't5') capa(`<div class="tubo">${PIEZAS.telescopio()}</div>`);
  }

  /* ================= el panel del adulto: se abre dejando pulsado el farol tres segundos ================= */
  let pulso;
  const sueltaFarol = () => { clearInterval(pulso); FAROL.style.setProperty('--pulso', '0%'); };
  FAROL.addEventListener('pointerdown', () => {
    const t0 = performance.now(); clearInterval(pulso);
    pulso = setInterval(() => { const q = (performance.now() - t0) / 3000; if (q > .2) FAROL.style.setProperty('--pulso', Math.min(100, q * 100) + '%'); if (q >= 1) { sueltaFarol(); panel(); } }, 40);
  });
  for (const x of ['pointerup', 'pointerleave', 'pointercancel']) FAROL.addEventListener(x, sueltaFarol);
  FAROL.addEventListener('contextmenu', e => e.preventDefault());
  function panel() {
    if ($('#panel')) return;
    enPanel = true; const hablaba = voces_ && !voz.paused, antes = E.sin; voz.pause();
    const NOMBRE = { intro: 'Introducción', dones: 'Los dones', t1: '1. Runas', t2: '2. Poción', t3: '3. Bestias', t4: '4. Número', t5: '5. Estrellas', orden: 'La palabra', sellos: 'Los sellos', fin: 'Final' };
    const c = document.createElement('div'); c.className = 'capa'; c.id = 'panel';
    c.innerHTML = `<div class="hoja"><h2>Panel del adulto</h2><p>Se abre dejando pulsado el farol tres segundos.</p>
      <label><input type="checkbox" id="sin" ${E.sin ? 'checked' : ''}><span>Jugar sin materiales: las piezas se ven en la pantalla</span></label>
      <label><input type="checkbox" id="conmusica" ${E.musica ? 'checked' : ''}><span>Música y sonido de fondo</span></label>
      <div class="ajuste"><i class="cara tiberio"></i><label for="labios">Los labios van por delante de la voz: retrasarlos <output>${(E.labios / 1000).toFixed(2).replace('.', ',')}</output> s</label>
        <input type="range" id="labios" min="-100" max="600" step="20" value="${E.labios}"><button class="metal" data-prueba>Probar</button></div>
      <p class="nota">Suele pasar con altavoces bluetooth. Dadle a «Probar» y moved la barra hasta que cuadren.</p>
      <h3>Saltar a otra parte</h3><div class="saltos">${Object.keys(NOMBRE).map(k => `<button class="metal" data-ir="${k}">${NOMBRE[k]}</button>`).join('')}</div>
      <button class="metal" data-cero>Empezar de cero</button><button class="brasa" data-cierra>Volver al juego</button></div>`;
    document.body.append(c);
    const cara = $('.ajuste .cara', c); let muestra = null;
    const cierra = () => { muestra?.pause(); c.remove(); enPanel = false; };
    c.addEventListener('click', async e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.ir) { cierra(); calla(); if (!ctx) { despierta(); turno++; await carga(b.dataset.ir); } ve(b.dataset.ir); }
      else if ('prueba' in b.dataset) {                       // una frase suelta, con su retrato, para ajustar los labios a ojo
        muestra?.pause(); const m = muestra = new Audio(url('a/no4.mp3')); m.play().catch(() => {});
        const mueve = () => { if (m !== muestra || !c.isConnected) return; gesto(cara, 'no4', m.paused ? -1 : m.currentTime - E.labios / 1000); if (!m.ended) requestAnimationFrame(mueve); }; mueve();
      }
      else if ('cierra' in b.dataset) { cierra(); if (E.sin !== antes && acc.listo && PRUEBAS[E.paso]) { calla(); ficha(E.paso); } else if (hablaba && voces_) voz.play().catch(() => {}); }
      else if ('cero' in b.dataset) { if (b.dataset.cero !== 'si') { b.dataset.cero = 'si'; b.textContent = 'Tocad otra vez para borrar la partida'; return; } cierra(); E = { ...nueva(), labios: E.labios }; guarda(); portada(); }
    });
    $('#sin').onchange = e => { E.sin = e.target.checked; guarda(); };
    $('#conmusica').onchange = e => { E.musica = e.target.checked; guarda(); if (suena) musica(true); };
    $('#labios').oninput = e => { E.labios = +e.target.value; $('.ajuste output', c).textContent = (E.labios / 1000).toFixed(2).replace('.', ','); guarda(); };
  }

  /* ================= en la tableta: guardado para jugar sin wifi, con icono propio y sin que se apague la pantalla ================= */
  const SW = navigator.serviceWorker;
  const COMO_APP = matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches || navigator.standalone === true;
  const APPLE = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const TODO = Object.keys(PESO), TOTAL = TODO.reduce((s, r) => s + PESO[r], 0);
  let guardado = '';                                          // 'va' mientras se guarda, 'si' cuando ya funciona sin wifi
  function pintaGuardado() {
    const p = $('#guardado'); if (!p) return;
    const q = Math.min(99, Math.floor(TODO.reduce((s, r) => s + Math.min(PESO[r], HECHO[r] || 0), 0) / TOTAL * 100));
    p.textContent = guardado === 'si' ? 'Guardado en este aparato: ya funciona sin wifi.' : guardado === 'va' ? `Guardando el juego en este aparato: ${q} %` : '';
  }
  async function guardaTodo() {
    if (!SW) return precarga();
    let mandaba = !!SW.controller;
    const manda = mandaba ? null : new Promise(s => SW.addEventListener('controllerchange', s, { once: true }));
    SW.addEventListener('controllerchange', () => {           // hay versión nueva: si nadie ha empezado todavía, se pone sola
      if (mandaba && !desbloqueado && document.body.dataset.v === 'portada') location.reload();
      mandaba = true;
    });
    try { await SW.register('sw.js'); } catch { return precarga(); }
    await Promise.race([manda, espera(6000)]);                // esperando un poco, cada archivo se baja una sola vez
    guardado = 'va'; const r = setInterval(pintaGuardado, 500);
    SW.addEventListener('message', e => { if (typeof e.data?.completo === 'boolean') { clearInterval(r); guardado = e.data.completo ? 'si' : ''; pintaGuardado(); } });
    navigator.storage?.persist?.().catch(() => {});
    await precarga(); (await SW.ready).active.postMessage('repasa');
  }

  let vela = null, toque = Date.now();
  async function enVela() {
    toque = Date.now(); if (vela || document.hidden || !navigator.wakeLock) return;
    try { vela = await navigator.wakeLock.request('screen'); vela.addEventListener('release', () => { vela = null; }); } catch { vela = null; }
  }
  document.addEventListener('visibilitychange', () => { if (desbloqueado) enVela(); });
  document.addEventListener('pointerdown', () => { if (desbloqueado) enVela(); }, true);
  setInterval(() => { if (vela && Date.now() - toque > 45 * 60e3) vela.release(); }, 60e3);      // olvidada encima de la mesa: que se duerma

  let instalar = null;
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); instalar = e; if (!COMO_APP) $('[data-a=instala]')?.removeAttribute('hidden'); });
  addEventListener('appinstalled', () => { instalar = null; $('[data-a=instala]')?.setAttribute('hidden', ''); });
  async function instala(b) {
    if (instalar) { const i = instalar; instalar = null; b.hidden = true; i.prompt(); return; }
    capa(`<div class="pasos"><h2>Instalar en este aparato</h2><ol>
      <li>En Safari, tocad Compartir <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3M8 6.5 12 2.5l4 4M7 10H5v11h14V10h-2"/></svg>, el cuadrado con una flecha hacia arriba.</li>
      <li>Elegid «Añadir a pantalla de inicio».</li>
      <li>Abrid el juego desde el icono nuevo con la wifi puesta, y esperad a que diga que ya está guardado.</li></ol></div>`);
  }

  /* ================= arranque ================= */
  window.BRUMALUZ = true;
  let g = null; try { g = JSON.parse(localStorage.getItem(CLAVE)); } catch {}
  if (g && PASOS.includes(g.paso)) E = { ...nueva(), ...g };
  if (!Array.isArray(E.nombres) || E.nombres.length !== 4) E.nombres = ['', '', '', ''];
  if (PRUEBAS[E.paso] && !PRUEBAS[E.paso].fases[E.fase]) E.fase = 0;
  portada(); guardaTodo();
}
