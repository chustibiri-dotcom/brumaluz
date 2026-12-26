// La bruma (WebGL) y las ascuas (canvas 2D) que flotan sobre cada escena.
const AMBIENTE = (() => {
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nb = document.getElementById('niebla'), as = document.getElementById('ascuas'), c = as.getContext('2d');
  let d = .8, meta = .8, vel = .5;        // densidad de la bruma: la de ahora, la que se busca y lo que cambia por segundo
  let cuantas = 12, P = [];               // ascuas

  /* ---------- bruma ---------- */
  const gl = nb.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false });
  let uni;
  if (gl) {
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }'));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, `
      #ifdef GL_FRAGMENT_PRECISION_HIGH
      precision highp float;
      #else
      precision mediump float;
      #endif
      uniform vec2 r; uniform float t, d;
      float h(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
        return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
      float fbm(vec2 p){ float v = 0., a = .5; for (int i = 0; i < 4; i++) { v += a * n(p); p = p * 2.03 + vec2(17., 9.); a *= .5; } return v; }
      void main(){
        vec2 u = gl_FragCoord.xy / r, p = vec2(u.x * r.x / r.y, u.y) * 2.6 + 40.;
        float q = fbm(p + vec2(t * .05, -t * .02));
        float f = fbm(p + vec2(q * 1.9 - t * .08, q * 1.3 + t * .015));
        float abajo = mix(.28, 1., smoothstep(1.05, .05, u.y));
        abajo = mix(abajo, 1., clamp(d - 1., 0., 1.));
        float a = smoothstep(.62 - d * .34, .98 - d * .2, f) * abajo * clamp(d * .92, 0., .97);
        gl_FragColor = vec4(mix(vec3(.50, .60, .56), vec3(.80, .86, .82), f) * a, a);
      }`));
    gl.linkProgram(pr);
    if (gl.getProgramParameter(pr, gl.LINK_STATUS)) {
      gl.useProgram(pr);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const p = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(p); gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
      uni = k => gl.getUniformLocation(pr, k); uni = { r: uni('r'), t: uni('t'), d: uni('d') };
    }
  }

  /* ---------- ascuas ---------- */
  const bola = document.createElement('canvas'); bola.width = bola.height = 48;
  { const g = bola.getContext('2d'), r = g.createRadialGradient(24, 24, 0, 24, 24, 24);
    r.addColorStop(0, '#fff3dc'); r.addColorStop(.16, '#ffb066'); r.addColorStop(.42, '#ff6f2e66'); r.addColorStop(1, '#ff6f2e00');
    g.fillStyle = r; g.fillRect(0, 0, 48, 48); }
  let W = 1, H = 1;
  const nace = (x = Math.random() * W, y = H + 10) => ({ x, y, vx: (Math.random() - .5) * 16, vy: -22 - Math.random() * 46, r: 3 + Math.random() * 7, v: 1, k: .07 + Math.random() * .12, f: Math.random() * 9 });
  function estalla(x = W / 2, y = H / 2, n = 60) {
    if (quieto) return;
    for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, s = 60 + Math.random() * 360; P.push({ ...nace(x, y), vx: Math.cos(a) * s, vy: Math.sin(a) * s - 90, k: .35 + Math.random() * .5, r: 5 + Math.random() * 10 }); }
  }

  function mide() {
    W = innerWidth; H = innerHeight;
    const e = Math.max(5, Math.max(W, H) / 210); nb.width = Math.ceil(W / e); nb.height = Math.ceil(H / e);
    as.width = W; as.height = H; gl?.viewport(0, 0, nb.width, nb.height);
  }
  addEventListener('resize', mide); mide();
  if (!quieto) for (let i = 0; i < cuantas; i++) P.push(nace(undefined, Math.random() * H));

  let antes = 0;
  function cuadro(ahora) {
    requestAnimationFrame(cuadro);
    if (document.hidden || ahora - antes < 32) return;
    const dt = Math.min(.1, (ahora - antes) / 1000); antes = ahora;
    const falta = meta - d; d += Math.sign(falta) * Math.min(Math.abs(falta), vel * dt);
    if (uni?.r) { gl.uniform2f(uni.r, nb.width, nb.height); gl.uniform1f(uni.t, quieto ? 20 : ahora / 1000); gl.uniform1f(uni.d, d); gl.drawArrays(gl.TRIANGLES, 0, 3); }
    c.clearRect(0, 0, W, H);
    if (quieto) return;
    if (P.length < cuantas && Math.random() < .3) P.push(nace());
    c.globalCompositeOperation = 'lighter';
    P = P.filter(a => {
      a.v -= a.k * dt; a.vx *= 1 - .9 * dt; a.vy += (-46 - a.vy) * .7 * dt;
      a.x += (a.vx + Math.sin(ahora / 700 + a.f) * 12) * dt; a.y += a.vy * dt;
      if (a.v <= 0 || a.y < -20) return false;
      c.globalAlpha = Math.min(1, a.v * 1.6) * (.6 + .4 * Math.sin(ahora / 90 + a.f)); c.drawImage(bola, a.x - a.r, a.y - a.r, a.r * 2, a.r * 2);
      return true;
    });
    c.globalAlpha = 1;
  }
  requestAnimationFrame(cuadro);

  return {
    bruma: (a, seg = 2) => { meta = a; vel = Math.max(.02, Math.abs(a - d) / seg); },
    ascuas: n => { cuantas = n; },
    estalla
  };
})();
