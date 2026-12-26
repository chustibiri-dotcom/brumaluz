// Guarda el juego entero en el aparato: después de la primera carga funciona sin wifi.
// La lista de archivos con su huella la escribe herramientas/prepara.py. No la cambies a mano.
const FICHEROS = {
  "index.html": "a8da9ad3fd",
  "estilo.css": "034bdc0ea7",
  "piezas.js": "9bc5ed88bb",
  "textos.js": "2b8da71a63",
  "ambiente.js": "ea8f13af0a",
  "juego.js": "8ada1ba8b4",
  "letras/alegreya-sans-500.woff2": "dedb7e4dce",
  "letras/alegreya-sans-700.woff2": "1a2f3006ec",
  "letras/grenze-gotisch-600.woff2": "793e2eb0db",
  "a/acierto.mp3": "05198adf69",
  "a/amb_caldera.mp3": "7c511917af",
  "a/amb_engranajes.mp3": "6f8f947c7b",
  "a/amb_nieve.mp3": "98b2740e42",
  "a/amb_reloj.mp3": "40ff9141f5",
  "a/amb_viento.mp3": "caf31d39da",
  "a/aun.mp3": "8775b4947d",
  "a/bestias.mp3": "760c5a5b91",
  "a/cerrojo.mp3": "e7cdbd536f",
  "a/chispa.mp3": "b765649503",
  "a/dones.mp3": "320fdd4e94",
  "a/f0.mp3": "5b7c38c43d",
  "a/f0h.mp3": "e949b29749",
  "a/f1.mp3": "1bb2609e0b",
  "a/final.mp3": "f00404258f",
  "a/golpe.mp3": "20797777ba",
  "a/intro1.mp3": "91b2713078",
  "a/intro2.mp3": "02bc2e8fdc",
  "a/musica.mp3": "d9487565dc",
  "a/no1.mp3": "47ea836c9b",
  "a/no2.mp3": "9bd9aea036",
  "a/no3.mp3": "4d77d508a9",
  "a/no4.mp3": "8d00546f68",
  "a/no5.mp3": "5b2cad5b44",
  "a/no6.mp3": "ab55c1f077",
  "a/rumor.mp3": "1aa9080bee",
  "a/s1.mp3": "2f32b11e15",
  "a/s2.mp3": "2fa9d670f0",
  "a/s3.mp3": "1f4f5a15dd",
  "a/t1.mp3": "6ceec0bda0",
  "a/t1h1.mp3": "6155c64e75",
  "a/t1h2.mp3": "883deb0568",
  "a/t1h3.mp3": "b1eccc2402",
  "a/t1ok.mp3": "d0531bba6f",
  "a/t1x.mp3": "ec1850d133",
  "a/t2.mp3": "15d86f67e1",
  "a/t2h1.mp3": "01d5bd4b6f",
  "a/t2h2.mp3": "9d8d6f9fed",
  "a/t2h3.mp3": "b0d9e5ed3b",
  "a/t2ok.mp3": "a944355b93",
  "a/t2x.mp3": "1a0c2a6c8f",
  "a/t3a.mp3": "709bf00c95",
  "a/t3b.mp3": "609155bf64",
  "a/t3c.mp3": "668fb48251",
  "a/t3h1.mp3": "bf20df25e5",
  "a/t3h2.mp3": "db92de0fdd",
  "a/t3h3.mp3": "e0e8307286",
  "a/t3h4.mp3": "10de51a8f5",
  "a/t3ok.mp3": "edc7a86340",
  "a/t3x.mp3": "9ca1b96e92",
  "a/t4.mp3": "0c1778493e",
  "a/t4h1.mp3": "fe23ae4212",
  "a/t4h2.mp3": "1e3f6f278d",
  "a/t4h3.mp3": "0ca6082316",
  "a/t4ok.mp3": "56a1395383",
  "a/t5.mp3": "1942934ab1",
  "a/t5h1.mp3": "c149eb175d",
  "a/t5h2.mp3": "1b9d8a4e98",
  "a/t5h3.mp3": "7ca0e175e1",
  "a/t5ok.mp3": "bfac1b2708",
  "a/t5x.mp3": "c212e0971f",
  "a/toque.mp3": "5a5ef0bc5e",
  "i/alquimista.webp": "4b6c855a46",
  "i/archivo.webp": "1859c049ae",
  "i/bandeja.webp": "53be287e6a",
  "i/boca_alquimista.webp": "ec2ec2956e",
  "i/boca_tiberio.webp": "e4be236c38",
  "i/cerradura.webp": "69bef92daf",
  "i/cielo.webp": "e444c202ac",
  "i/observatorio.webp": "0bbe33644a",
  "i/pasos.webp": "bf1ac26c2a",
  "i/patio.webp": "8540bcf4ce",
  "i/salon.webp": "dbcba26cad",
  "i/sellos.webp": "1231531187",
  "i/tiberio.webp": "a438e2b6c2",
  "i/torre.webp": "12f07ca72f",
  "i/torre_muerta.webp": "555b225e46",
  "v/abre.mp4": "fcd84eff6f",
  "v/alquimista.mp4": "5c9898c004",
  "v/archivo.mp4": "03c15ab9f8",
  "v/bestias.mp4": "aee5413a54",
  "v/f0.mp4": "7e9b268ccf",
  "v/faroles.mp4": "034898f4f9",
  "v/final.mp4": "70e3780d3d",
  "v/horno.mp4": "01fc853c49",
  "v/intro1.mp4": "01eb173a8a",
  "v/intro2.mp4": "b65f5ed5bf",
  "v/observatorio.mp4": "976f7c4064",
  "v/salon.mp4": "16d93a18a0",
  "v/t1ok.mp4": "dea7e8660c",
  "v/t2.mp4": "e9ee217791",
  "v/t2h1.mp4": "2002ac9c1c",
  "v/t2h2.mp4": "e2baeafcd9",
  "v/t2h3.mp4": "c66803d009",
  "v/t2ok.mp4": "9709d28d11",
  "v/t3ok.mp4": "0611376f8e",
  "v/t4ok.mp4": "ccac742a9f",
  "v/t5ok.mp4": "1531ea82e8",
  "v/tiberio.mp4": "ad96cb3c03"
};

const CAJA = 'brumaluz', BASE = self.registration.scope;
const CASCO = Object.keys(FICHEROS).filter(r => !/^[avi]\//.test(r));      // la página, los estilos, el código y las letras
const clave = r => `${BASE}${r}?${FICHEROS[r]}`;                            // con la huella detrás: si un archivo cambia, se baja el nuevo

// De la caja y, si no está, de la red. Lo que llega de la red se guarda solo si su huella es la buena:
// así no se queda dentro un archivo a medias ni la página de entrada de una wifi pública.
async function dame(r) {
  const caja = await caches.open(CAJA), hay = await caja.match(clave(r));
  if (hay) return [hay];
  const res = await fetch(clave(r));
  if (!res.ok) throw new Error(`${r}: ${res.status}`);
  return [res, mete(caja, r, res.clone())];
}
async function mete(caja, r, res) {
  const bytes = await res.arrayBuffer(), h = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
  if ([...h.slice(0, 5)].map(n => n.toString(16).padStart(2, '0')).join('') !== FICHEROS[r]) throw new Error(`${r}: no es el que tocaba`);
  await caja.put(clave(r), new Response(bytes, { headers: { 'Content-Type': res.headers.get('Content-Type') || 'application/octet-stream' } }));
}
const guarda = async r => { const [, puesto] = await dame(r); await puesto; };

self.addEventListener('install', e => e.waitUntil(Promise.all(CASCO.map(guarda)).then(() => self.skipWaiting())));

self.addEventListener('activate', e => e.waitUntil((async () => {
  const caja = await caches.open(CAJA), valen = new Set(Object.keys(FICHEROS).map(clave));
  for (const k of await caja.keys()) if (!valen.has(k.url)) await caja.delete(k);
  await self.clients.claim();
})()));

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || !u.href.startsWith(BASE)) return;
  const r = decodeURIComponent(u.pathname.slice(new URL(BASE).pathname.length)) || 'index.html';
  if (r in FICHEROS) e.respondWith(responde(e, r));
});

async function responde(e, r) {
  let res;
  try { const [hay, puesto] = await dame(r); res = hay; if (puesto) e.waitUntil(puesto.catch(() => {})); }
  catch { return fetch(e.request); }
  const trozo = /^bytes=(\d+)-(\d*)$/.exec(e.request.headers.get('range') || '');
  if (!trozo) return res;
  const b = await res.blob(), de = +trozo[1], a = trozo[2] ? Math.min(+trozo[2], b.size - 1) : b.size - 1;      // el iPad pide los vídeos a trozos
  return new Response(b.slice(de, a + 1), { status: 206, headers: { 'Content-Type': res.headers.get('Content-Type') || '', 'Content-Range': `bytes ${de}-${a}/${b.size}`, 'Accept-Ranges': 'bytes' } });
}

// La página avisa cuando ha terminado de cargar: se repasa que no falte nada y se le contesta.
self.addEventListener('message', e => {
  if (e.data !== 'repasa') return;
  e.waitUntil((async () => {
    let completo = true;
    const cola = Object.keys(FICHEROS);
    await Promise.all([1, 2, 3].map(async () => { while (cola.length) try { await guarda(cola.shift()); } catch { completo = false; } }));
    e.source.postMessage({ completo });
  })());
});
