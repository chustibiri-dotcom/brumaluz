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
  const PRUEBAS = {
    t1: { titulo: 'El pergamino roto', lider: 0, foto: 'salon', video: 'salon', cara: 'tiberio', ok: 't1ok', ley: 'La luz rebota.', fases: [
      { voz: 't1', pistas: ['t1h1', 't1h2', 't1h3'], candado: 'letras', boton: 'Ya sabemos la palabra', pide: 'Tocad las letras de la palabra.',
        texto: 'Encontrad los cuatro trozos, juntadlos y enseñádselos a quien siempre os imita.' }] },
    t2: { titulo: 'Un amanecer en un vaso', lider: 2, foto: 'alquimista', video: 'alquimista', habla: 'alquimista_habla', cara: 'alquimista', ok: 't2ok', ley: 'La luz cambia de color cuando cambia lo que toca.', fases: [
      { voz: 't2', pistas: ['t2h1', 't2h2', 't2h3'], candado: 'frascos', boton: 'Ya hemos visto los colores', pide: '¿De qué color se puso el vaso cada vez? Tocad los frascos.',
        texto: 'Agua, polvo de sol, polvo de luna y lágrimas ácidas. Fijaos en el color después de cada paso.' }] },
    t3: { titulo: 'Las bestias de la Bruma', lider: 1, foto: 'patio', cara: 'tiberio', ok: 't3ok', ley: 'La luz se dobla cuando cruza el agua.', fases: [
      { voz: 't3a', pistas: ['t3h1'], boton: 'Ya tenemos las cuatro',
        texto: 'Buscad las cuatro huellas por toda la casa y traedlas aquí.' },
      { voz: 't3b', pistas: ['t3h2'], candado: 'huellas', boton: 'Ya están en orden', pide: 'Tocad las huellas en el orden en que han sonado.', sonidos: true,
        texto: 'Escuchad a las bestias y poned las huellas en el mismo orden.' },
      { voz: 't3c', pistas: ['t3h3', 't3h4'], candado: 'flechas', boton: 'Ya hemos visto las flechas', pide: '¿Hacia dónde apuntan de verdad? Seguid el orden de las bestias.',
        texto: 'Dad la vuelta a las huellas y mirad cada flecha a través de un vaso con agua. La raya gruesa es el suelo.' }] },
    t4: { titulo: 'El número partido', lider: 3, foto: 'archivo', video: 'archivo', cara: 'tiberio', ok: 't4ok', ley: 'La luz atraviesa lo que parecía cerrado.', fases: [
      { voz: 't4', pistas: ['t4h1', 't4h2', 't4h3'], candado: 'ruedas', boton: 'Ya sabemos el número', pide: 'Girad las ruedas hasta formar el número.',
        texto: 'Buscad las dos mitades donde guardáis los sueños. Juntas, y con una luz detrás, lo dicen todo.' }] },
    t5: { titulo: 'El ojo del observatorio', lider: -1, foto: 'observatorio', video: 'observatorio', cara: 'tiberio', ok: 't5ok', ley: 'La luz llega, por muy lejos que esté.', fases: [
      { voz: 't5', pistas: ['t5h1', 't5h2', 't5h3'], candado: 'cielo', boton: 'Ya hemos visto las estrellas', pide: 'Tocad en el cielo la constelación del telescopio.',
        texto: 'Mirad por el telescopio hacia una lámpara, nunca hacia el sol. Fijaos bien en el dibujo de las estrellas.' }] }
  };

  /* ================= la partida, guardada solo en este aparato ================= */
  const CLAVE = 'brumaluz-juego-2';
  const nueva = () => ({ paso: 'inicio', fase: 0, nombres: ['', '', '', ''], seg: 0, sin: false, musica: true });
  let E = nueva(), turno = 0, enPanel = false;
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
  const COMUN = [...SONIDOS.map(s => `a/${s}.mp3`), 'a/musica.mp3', 'i/cara_tiberio.webp', 'i/sellos.webp'];
  const FINAL = ['i/ventanas_osc.webp', 'v/ventanas.mp4', 'i/ventanas.webp', 'v/faroles.mp4'];
  const PORTAL = ['i/cerradura.webp', 'v/abre.mp4', 'v/horno.mp4'];
  const HACE_FALTA = {
    intro: ['i/torre_muerta.webp', 'i/torre.webp', 'a/intro1.mp3', 'v/apagon.mp4', 'i/tiberio.webp', 'a/intro2.mp3', 'v/tiberio_habla.mp4', 'a/dones.mp3'],
    dones: ['i/tiberio.webp', 'v/tiberio_habla.mp4', 'a/dones.mp3', 'v/tiberio.mp4'],
    t1: ['i/salon.webp', 'v/salon.mp4', ...voces('t1'), ...voces('no'), ...PORTAL],
    t2: ['i/alquimista.webp', 'i/cara_alquimista.webp', 'v/alquimista_habla.mp4', 'v/alquimista.mp4', ...voces('t2'), ...voces('no'), ...PORTAL],
    t3: ['i/patio.webp', 'v/bestias.mp4', ...voces('t3'), 'a/bestias.mp3', ...voces('no'), ...PORTAL],
    t4: ['i/archivo.webp', 'v/archivo.mp4', ...voces('t4'), ...voces('no'), ...PORTAL],
    t5: ['i/observatorio.webp', 'v/observatorio.mp4', ...voces('t5'), ...voces('no'), ...PORTAL],
    orden: ['i/torre_muerta.webp', 'a/f0.mp3', 'a/f0h.mp3', ...voces('no')],
    sellos: ['a/f1.mp3', 'a/s1.mp3', 'a/s2.mp3', 'a/s3.mp3', 'a/final.mp3', 'v/llama.mp4', 'i/torre.webp', ...FINAL],
    fin: ['i/torre.webp', 'v/llama.mp4', 'a/final.mp3', ...FINAL]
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
    suena = si; if (!si || !E.musica) { mus.pause(); return; }
    const u = url('a/musica.mp3'); if (mus.dataset.u !== u) { mus.dataset.u = u; mus.src = u; }
    if (mus.paused) mus.play()?.catch(() => {});
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { mus.pause(); for (const v of [vid, V1, V2]) { v._iba = !v.paused && !v.ended; v.pause(); } }
    else { ctx?.resume?.().catch?.(() => {}); if (suena) musica(true); for (const v of [vid, V1, V2]) if (v._iba) v.play().catch(() => {}); if (voces_ && voz.paused && !voz.ended && !enPanel) voz.play().catch(() => {}); }
  });
  document.addEventListener('pointerdown', () => { if (ctx && ctx.state !== 'running') ctx.resume().catch(() => {}); if (suena && mus.paused) musica(true); }, true);

  // Dice un audio y va pintando sus subtítulos. Devuelve true si llega al final o se salta, y false si lo corta otra cosa.
  // Si el navegador no deja sonar, los subtítulos siguen su curso con un reloj propio y la partida no se para.
  function habla(clip, pinta, avisos = []) {
    calla();
    return new Promise(fin => {
      const lineas = SUB[clip] || [], dur = DUR[clip] || 4, cola = [...avisos];
      let mudo = false, t0 = 0, antes = -1, i = -1, quieto = 0;
      const h = voces_ = { fin: ok => { if (voces_ !== h) return; voces_ = null; clearInterval(h.r); voz.onended = voz.onerror = null; voz.pause(); fin(ok); } };
      const enmudece = () => { if (voces_ === h && !mudo) { mudo = true; t0 = performance.now() - Math.max(0, antes) * 1000; } };
      voz.onended = () => h.fin(true); voz.onerror = enmudece;
      voz.src = url(`a/${clip}.mp3`);
      voz.play()?.catch(e => { if (e.name !== 'AbortError') enmudece(); });
      h.r = setInterval(() => {
        if (enPanel) { t0 += 80; return; }
        const t = mudo ? (performance.now() - t0) / 1000 : voz.currentTime;
        if (!mudo) { quieto = t === antes && !document.hidden ? quieto + 1 : 0; antes = t; if (quieto > 50) enmudece(); }
        while (cola.length && t >= cola[0][0]) cola.shift()[1]();
        let j = -1; while (j + 1 < lineas.length && lineas[j + 1][0] <= t + .05) j++;
        if (j !== i) { i = j; pinta?.(lineas[j]?.[1] ?? '', j); }
        if (mudo && t > dur + .3) h.fin(true);
      }, 80);
    });
  }
  const calla = () => voces_?.fin(false), salta = () => voces_?.fin(true);

  /* ================= escena ================= */
  const RESPIRA = ['torre_muerta', 'torre', 'patio'];
  let nFondo = 0, fotoAhora = '';
  function cambiaFoto(f, corte) {
    if (f === fotoAhora) return; fotoAhora = f;
    const n = new Image(); n.alt = ''; n.className = `${corte ? '' : 'entra'} ${RESPIRA.includes(f) ? 'respira' : ''}`; n.src = `i/${f}.webp`; vid.before(n);
    setTimeout(() => { while (n.previousElementSibling) n.previousElementSibling.remove(); }, 1100);
  }
  async function fondo(f, video = '', bucle = true) {
    const id = ++nFondo;
    if (QUIETO && bucle && !video.endsWith('_habla')) video = '';   // «reducir movimiento»: las salas, quietas
    if (bucle && video && vid.dataset.v === video && vid.classList.contains('ve')) return;
    const habia = vid.classList.contains('ve');
    if (!video || bucle) { cambiaFoto(f); vid.classList.remove('ve', 'seco'); }
    if (!video) { vid.dataset.v = ''; setTimeout(() => { if (id === nFondo) vid.pause(); }, 900); return; }
    if (bucle && habia) { await espera(900); if (id !== nFondo) return; }
    vid.loop = bucle; vid.dataset.v = video; vid.src = url(`v/${video}.mp4`);
    try { await vid.play(); if (id !== nFondo) return; vid.classList.toggle('seco', !bucle); vid.classList.add('ve'); if (!bucle) await espera(250); } catch {}
    if (id === nFondo && !bucle) cambiaFoto(f, vid.classList.contains('ve'));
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
  function apagaPortal() { V1.ontimeupdate = null; PUERTA.classList.remove('abre', 'mal', 'fuego', 'gira');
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
  function barra(si) {
    const g = ganados(); $('#trozos').hidden = !si;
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
    SUBT.innerHTML = `${cara ? `<img src="i/cara_${cara}.webp" alt="">` : ''}<p></p>`; SUBT.hidden = false;
    const p = $('p', SUBT); return t => { p.textContent = t; };
  }
  async function narra(clip, cara, avisos) {
    const yo = turno;
    ui(SALTAR, { salta });
    await habla(clip, subt(cara), avisos);
    if (yo !== turno) return false;
    SUBT.hidden = true; return true;
  }
  const quien = i => E.nombres[i] ? `<b>${esc(E.nombres[i])}</b>, ${DON[i].art} ${DON[i].n}` : `<b>${DON[i].art} ${DON[i].n}</b>`;

  /* ================= los pasos ================= */
  function ve(paso, directo = false, fase = 0) {
    E.paso = paso; E.fase = fase; guarda(); calla(); SUBT.hidden = true; document.body.classList.remove('tapado');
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
      cero: () => { E = { ...nueva(), nombres: E.nombres, sin: E.sin, musica: E.musica }; guarda(); portada(); },
      grande: async b => { try { await document.documentElement.requestFullscreen(); } catch {} b.remove(); }
    });
    pintaGuardado();
  }

  async function intro() {
    const yo = ++turno;
    puerta(false); barra(false); fondo('torre'); bruma(.12, 1); ascuas(26);
    const apaga = () => { fondo('torre_muerta', 'apagon', false); bruma(1.15, 8); ascuas(0); };
    if (!await narra('intro1', '', [[10.9, apaga]])) return;
    bruma(.7, 3); ascuas(14); musica(true);
    fondo('tiberio', 'tiberio_habla');
    if (await narra('intro2', '') && yo === turno) ve('dones');
  }

  function dones(directo) {
    ++turno; puerta(false); barra(false); fondo('tiberio', directo ? 'tiberio' : 'tiberio_habla'); bruma(.6); ascuas(14); musica(true);
    ui(`<section class="dones"><h2>Elegid vuestro don</h2><p class="txt"></p><ul>${DON.map((d, i) => `<li><i class="meda ${d.id}"></i><b>${d.n}</b><small>${d.que}</small>
      <input id="n${i}" maxlength="14" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="done" placeholder="Nombre" aria-label="Nombre de quien tiene el don: ${d.n}" value="${esc(E.nombres[i])}"></li>`).join('')}</ul>
      <button class="brasa" data-a="listos">Estamos listos</button></section>`, { listos: () => ve('t1') });
    $$('.dones input').forEach((n, i) => { n.oninput = () => { E.nombres[i] = n.value.trim(); guarda(); }; n.onkeydown = e => { if (e.key === 'Enter') n.blur(); }; });
    const p = $('.dones .txt'), li = $$('.dones li'), luz = i => li.forEach((l, j) => l.classList.toggle('on', i === j));
    if (directo) p.textContent = 'Un don y un nombre para cada uno.';
    else habla('dones', t => { p.textContent = t; }, [[3.64, () => luz(0)], [6.4, () => luz(1)], [9.33, () => luz(2)], [12.4, () => luz(3)], [15.3, () => luz(-1)]]).then(ok => { luz(-1); if (ok) { p.textContent = 'Un don y un nombre para cada uno.'; fondo('tiberio', 'tiberio'); } });
  }

  async function prueba(k, directo) {
    const yo = ++turno, p = PRUEBAS[k], f = p.fases[E.fase];
    puerta(false); barra(true); bruma(niebla()); ascuas(10 + ganados() * 7); musica(true);
    if (k === 't3' && !E.fase && !directo) fondo('patio', 'bestias', false); else fondo(p.foto, !directo && p.habla || p.video);
    if (!directo) {
      if (!await narra(f.voz, p.cara === p.foto ? '' : p.cara)) return;
      if (f.sonidos && !await oyeBestias()) return;
    }
    if (yo === turno) ficha(k);
  }
  async function oyeBestias() {
    const yo = turno; musica(false); bruma(1.35, 1.2);
    const ok = await narra('bestias', '');
    if (yo === turno) { bruma(niebla()); musica(true); }
    return ok;
  }

  // La ficha se queda en pantalla mientras juegan con las cosas de verdad.
  const CARGA = 50000;
  let P = { id: '' };
  function ficha(k) {
    const p = PRUEBAS[k], f = p.fases[E.fase], id = k + E.fase;
    if (P.id !== id) P = { id, usadas: 0, desde: Date.now() };
    if (p.habla) fondo(p.foto, p.video);
    ui(`<section class="ficha"><h2>${p.titulo}</h2><p class="txt" aria-live="polite">${f.texto}</p>
      <p class="dirige">${p.lider < 0 ? DON.map(d => `<i class="meda ${d.id}"></i>`).join('') + '<span>Esta la dirigís los cuatro</span>' : `<i class="meda ${DON[p.lider].id}"></i><span>Dirige ${quien(p.lider)}</span>`}</p>
      <div class="fila"><button class="fina" data-a="otra">Escuchar otra vez</button><button class="fina pista" data-a="pista"><i></i><span>Pedir ayuda</span></button></div>
      ${f.sonidos ? '<button class="metal" data-a="bestias">Escuchar a las bestias</button>' : ''}
      ${E.sin ? '<button class="metal" data-a="pieza">Ver las piezas</button>' : ''}
      <button class="brasa" data-a="listo">${f.boton}</button></section>`, {
      otra: async () => { if (p.habla) fondo(p.foto, p.habla); if (await narra(f.voz, p.cara === p.foto ? '' : p.cara)) ficha(k); },
      bestias: async () => { if (await oyeBestias()) ficha(k); },
      pieza: () => pieza(k),
      pista: () => ayuda(f.pistas, $('.ficha .txt')),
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
  function ayuda(pistas, p) {
    const lista = Date.now() - P.desde >= CARGA;
    if (P.usadas < pistas.length && lista) { P.usadas++; P.desde = Date.now(); }
    else if (!P.usadas) { p.textContent = 'La ayuda llegará cuando se llene el círculo. Mientras, contadles a los demás lo que se os ocurra.'; return; }
    const c = pistas[P.usadas - 1]; p.textContent = SUB[c].map(l => l[1]).join(' '); habla(c);
  }

  /* ================= las cerraduras ================= */
  function candado(k) {
    const f = PRUEBAS[k].fases[E.fase], yo = turno;
    puerta(true); bruma(.35); SUBT.hidden = true;
    ui(`<section class="candado"><p class="txt" aria-live="polite">${f.pide}</p><div class="mando m-${f.candado}"></div><div class="fila"><button class="fina" data-a="vuelve">Volver a la prueba</button></div></section>`,
      { vuelve: () => { calla(); puerta(false); bruma(niebla()); ficha(k); } });
    const z = $('.mando'), p = $('.candado .txt');
    CANDADO[f.candado](z, {
      dice: t => { p.textContent = t; },
      bien: () => { if (yo !== turno) return; if (E.fase < PRUEBAS[k].fases.length - 1) { fx('cerrojo'); estalla(); ve(k, false, E.fase + 1); } else abierta(k); },
      mal: (clip, t) => falla(p, clip, t, f.pide)
    });
  }
  let nNo = 0;
  async function falla(p, clip, texto, pide) {
    fx('golpe'); try { navigator.vibrate?.(90); } catch {}
    PUERTA.classList.remove('mal'); void PUERTA.offsetWidth; PUERTA.classList.add('mal');
    bruma(1.25, .3); setTimeout(() => { if (PUERTA.classList.contains('ve')) bruma(.35, 2.5); }, 900);
    clip ||= 'no' + (nNo++ % 3 + 1);
    p.textContent = texto || SUB[clip].map(l => l[1]).join(' ');
    if (await habla(clip) && p.isConnected) { await espera(1800); if (p.isConnected && !voces_) p.textContent = pide; }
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
    letras(z, c) {
      z.innerHTML = huecos(6) + `<div class="teclas">${[...'AOINSCEM'].map(l => `<button class="tecla" data-k="${l}" data-t="${l}" aria-label="${l}">${PIEZAS.letra(l)}</button>`).join('')}</div>` + BORRA;
      secuencia(z, 6, PIEZAS.letra, v => {
        if (v.join('') === 'COCINA') { c.bien(); return true; }
        if (v.join('') === 'ANICOC') c.mal('no2', 'Casi. Así se ve en el papel. ¿Y en el espejo?'); else c.mal();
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
    ui(`<section class="cielo"><svg role="group" aria-label="Cielo estrellado"></svg><div class="sobre"><p class="txt" aria-live="polite">${f.pide}</p><div class="fila"><button class="fina" data-a="vuelve">Volver a la prueba</button></div></div></section>`,
      { vuelve: () => { if (hecho) return; calla(); document.body.classList.remove('tapado'); removeEventListener('resize', pinta); prueba(k, true); } });
    const s = $('.cielo svg'), p = $('.cielo .txt');
    const pinta = () => {
      if (!s.isConnected) return removeEventListener('resize', pinta);
      const W = innerWidth, H = innerHeight, ancho = W > H, C = ancho ? 4 : 2, F = ancho ? 2 : 4, arr = H < 520 ? 12 : 64, cw = W / C, ch = (H - arr - (H < 520 ? 96 : 150)) / F, m = Math.min(cw, ch) / 92;
      let q = 7; const az = () => (q = q * 16807 % 2147483647) / 2147483647;
      s.setAttribute('viewBox', `0 0 ${W} ${H}`);
      s.innerHTML = Array.from({ length: Math.round(W * H / 5200) }, () => `<circle cx="${(az() * W).toFixed()}" cy="${(az() * H).toFixed()}" r="${(.5 + az() * .9).toFixed(1)}" fill="#cfe0ea" opacity="${(.25 + az() * .5).toFixed(2)}"/>`).join('') +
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
        hecho = true; calla(); g.classList.add('si'); $$('.grupo', s).forEach(x => x !== g && x.classList.add('no')); fx('chispa'); p.textContent = 'Casiopea';
        await espera(2300); removeEventListener('resize', pinta); if (yo === turno) { puerta(true); abierta(k); } return;
      }
      fx('golpe'); try { navigator.vibrate?.(90); } catch {}
      document.body.classList.add('tapado'); bruma(2.1, .6);
      p.textContent = 'Esa no era, y la Bruma ha tapado las estrellas. Aprovechad para mirar otra vez por el telescopio.';
      habla('no' + (nNo++ % 3 + 1)); await espera(9000); if (yo !== turno) return;
      bruma(.3, 1.6); await espera(1300); if (yo !== turno) return;
      document.body.classList.remove('tapado'); tapado = false; p.textContent = f.pide;
    };
    s.addEventListener('click', e => { const g = e.target.closest('.grupo'); if (g) { g.blur(); toca(g); } });
    s.addEventListener('keydown', e => { const g = e.target.closest('.grupo'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toca(g); } });
  }

  /* ---------- se abre: la ley y un trozo de la palabra ---------- */
  async function abierta(k) {
    const yo = ++turno, p = PRUEBAS[k], n = ganados();
    calla(); ui(''); fx('cerrojo'); bruma(.05, 1); PUERTA.classList.add('abre'); portal();
    E.paso = PASOS[PASOS.indexOf(k) + 1]; E.fase = 0; guarda();   // ya está ganado, aunque se recargue la página
    await espera(2300); if (yo !== turno) return;
    fx('acierto'); estalla(innerWidth / 2, innerHeight * .4, 90); barra(true);
    ui(`<section class="ley"><b class="silaba" role="img" aria-label="${TROZO[n]}">${PIEZAS.rotulo(TROZO[n])}</b><p>${p.ley}</p></section>${SALTAR}`, { salta });
    await espera(500); if (yo !== turno) return;
    await habla(p.ok, subt(p.cara)); if (yo !== turno) return;
    $('.narra', UI)?.remove(); SUBT.hidden = true;
    UI.insertAdjacentHTML('beforeend', '<button class="brasa sigue" data-a="sigue">Seguir</button>'); acc = { sigue: () => ve(E.paso) };
  }

  /* ---------- la palabra ---------- */
  async function orden(directo) {
    const yo = ++turno; puerta(false); barra(true); fondo('torre_muerta'); bruma(.95); ascuas(20); musica(true);
    if (!directo && (!await narra('f0', 'tiberio') || yo !== turno)) return;
    const v = [], pide = 'Poned los cinco trozos en su sitio.'; let pausa = false;
    P = { id: 'orden', usadas: 0, desde: Date.now() - CARGA / 2 };
    ui(`<section class="candado"><p class="txt" aria-live="polite">${pide}</p><div class="mando m-palabra"><div class="huecos">${'<button data-h aria-label="Hueco"></button>'.repeat(5)}</div><div class="placas">${TROZO.map((s, i) => `<button data-p="${i}" aria-label="${s}">${PIEZAS.rotulo(s)}</button>`).join('')}</div></div>
      <div class="fila"><button class="fina" data-a="otra">Escuchar otra vez</button><button class="fina pista" data-a="pista"><i></i><span>Pedir ayuda</span></button></div></section>`, {
      otra: () => habla('f0', t => { p.textContent = t || pide; }).then(ok => { if (ok) p.textContent = pide; }),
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
      z.classList.add('fallo'); fx('golpe'); p.textContent = SUB.no2[0][1]; habla('no2').then(ok => { if (ok && p.isConnected) p.textContent = pide; });
      await espera(1000); z.classList.remove('fallo'); v.length = 0; pinta(); pausa = false;
    });
  }

  /* ---------- los cuatro sellos ---------- */
  async function sellos(directo) {
    const yo = ++turno, vivo = () => yo === turno; puerta(false); barra(false); bruma(.12, 3); ascuas(8); musica(true);
    fondo('torre_muerta');
    ui(`<section class="ritual"><div id="disco">${DON.map((d, i) => `<button data-i="${i}" style="left:${d.x}%;top:${d.y}%" aria-label="Sello: ${d.n}"><kbd hidden>${d.tecla}</kbd></button>`).join('')}<i id="fuego"></i></div>
      <button class="fina aparte" data-a="salta">Saltar</button><p class="txt" aria-live="polite"></p></section>`, { salta });
    const R = $('.ritual'), D = $('#disco'), p = $('.ritual .txt'), aparte = $('.aparte'), bs = $$('#disco button');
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

    if (!directo) { await habla('f1', t => { p.textContent = t; }); if (!vivo()) return limpia(); }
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
        habla(c); ok = await juntos(DUR[c] * 1000 - 250);
        if (ok) { grito(true); ok = await juntos(3400); grito(false); }
      }
      if (!vivo()) break;
      if (ok) { gritos++; fx('chispa'); $('#fuego').style.setProperty('--f', llama[gritos]); estalla(innerWidth / 2, innerHeight / 2, 50 + gritos * 40); ascuas(20 + gritos * 20); }
      else { desde = Date.now(); const s = puestos(), f = DON.filter((_, i) => !s.has(i)); D.style.setProperty('--b', .72); p.textContent = f.length === 1 ? `¡No soltéis! Falta ${f[0].art} ${f[0].n}.` : '¡No soltéis los sellos! Todos a la vez.'; }
    }
    limpia(); if (!vivo()) return;
    p.textContent = ''; R.classList.add('arde'); await espera(900); if (vivo()) ve('fin');
  }

  /* ---------- la Llama ---------- */
  function fin(directo) {
    const yo = ++turno; musica(false); puerta(false); barra(false); $('#trozos').hidden = true; bruma(.02, 1.5); ascuas(80);
    const min = Math.max(1, Math.round(E.seg / 60));
    const heroes = `<ul>${DON.map((d, i) => `<li><i class="meda ${d.id}"></i>${esc(E.nombres[i] || d.n)}</li>`).join('')}</ul>`;
    let cerrado = false;
    const cierre = () => {
      if (cerrado || yo !== turno) return; cerrado = true; SUBT.hidden = true; fondo('torre', 'faroles');
      ui(`<section class="fin"><h2>La Llama ha vuelto a arder</h2>${heroes}<p class="acertijo">Vuestra recompensa os espera en la cueva donde siempre es invierno. Al abrir su puerta, se enciende una luz.</p>
        <p>Faroleros de Brumaluz, lo habéis logrado en ${min} ${min === 1 ? 'minuto' : 'minutos'}.</p><button class="metal" data-a="inicio">Volver a la portada</button></section>`,
        { inicio: () => { calla(); E = { ...nueva(), nombres: E.nombres, sin: E.sin, musica: E.musica }; guarda(); portada(); } });
    };
    if (directo) { cierre(); return; }
    fondo('torre', 'llama', false); estalla(innerWidth / 2, innerHeight * .45, 160);
    ui(SALTAR, { salta: cierre }); const s = subt('');       // al saltar, la música y el acertijo siguen sonando
    const plano = (...x) => () => { if (!cerrado) fondo(...x); };
    const lema = () => { if (cerrado) return; UI.insertAdjacentHTML('afterbegin', `<section class="fin breve"><h2>Faroleros de Brumaluz</h2>${heroes}</section>`); estalla(innerWidth / 2, innerHeight * .5, 120); };
    habla('final', s, [[6.6, plano('ventanas_osc')], [7.5, plano('ventanas', 'ventanas', false)], [14.3, plano('torre', 'faroles')], [25.2, lema], [33.2, () => $('.breve')?.remove()], [45.7, cierre]]).then(cierre);
  }

  /* ================= sin materiales: las piezas en pantalla ================= */
  function capa(html, clase = '') {
    const c = document.createElement('div'); c.className = 'capa ' + clase; c.innerHTML = html + '<button class="metal cierra">Cerrar</button>'; document.body.append(c);
    $('.cierra', c).onclick = () => { fx('toque'); c.remove(); }; return c;
  }
  function pieza(k) {
    if (k === 't1') capa(`<div class="hoja" style="width:min(680px,100%)">${PIEZAS.palabra()}</div><p>Llevad la pantalla delante de un espejo.</p>`);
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
    enPanel = true; const hablaba = voces_ && !voz.paused; voz.pause();
    const NOMBRE = { intro: 'Introducción', dones: 'Los dones', t1: '1. Espejo', t2: '2. Poción', t3: '3. Bestias', t4: '4. Número', t5: '5. Estrellas', orden: 'La palabra', sellos: 'Los sellos', fin: 'Final' };
    const c = document.createElement('div'); c.className = 'capa'; c.id = 'panel';
    c.innerHTML = `<div class="hoja"><h2>Panel del adulto</h2><p>Se abre dejando pulsado el farol tres segundos.</p>
      <label><input type="checkbox" id="sin" ${E.sin ? 'checked' : ''}><span>Jugar sin materiales: las piezas se ven en la pantalla</span></label>
      <label><input type="checkbox" id="conmusica" ${E.musica ? 'checked' : ''}><span>Música de fondo</span></label>
      <h3>Saltar a otra parte</h3><div class="saltos">${Object.keys(NOMBRE).map(k => `<button class="metal" data-ir="${k}">${NOMBRE[k]}</button>`).join('')}</div>
      <button class="metal" data-cero>Empezar de cero</button><button class="brasa" data-cierra>Volver al juego</button></div>`;
    document.body.append(c);
    const cierra = () => { c.remove(); enPanel = false; };
    c.addEventListener('click', async e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.ir) { cierra(); calla(); if (!ctx) { despierta(); turno++; await carga(b.dataset.ir); } ve(b.dataset.ir); }
      else if ('cierra' in b.dataset) { cierra(); if (hablaba && voces_) voz.play().catch(() => {}); if (acc.listo && PRUEBAS[E.paso]) ficha(E.paso); }
      else if ('cero' in b.dataset) { if (b.dataset.cero !== 'si') { b.dataset.cero = 'si'; b.textContent = 'Tocad otra vez para borrar la partida'; return; } cierra(); E = nueva(); guarda(); portada(); }
    });
    $('#sin').onchange = e => { E.sin = e.target.checked; guarda(); };
    $('#conmusica').onchange = e => { E.musica = e.target.checked; guarda(); if (suena) musica(true); };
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
