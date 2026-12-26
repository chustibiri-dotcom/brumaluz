// Piezas del juego dibujadas con trazos sencillos: sirven para calcarlas (guía) y para verlas en pantalla (juego).
const PIEZAS = (() => {
  const svg = (w, h, dentro, grosor = 9) =>
    `<svg viewBox="0 0 ${w} ${h}" fill="none" stroke="currentColor" stroke-width="${grosor}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${dentro}</svg>`;
  const t = (d, x = 0, y = 0) => `<path d="${d}"${x || y ? ` transform="translate(${x} ${y})"` : ''}/>`;

  // Letras talladas, solo con rectas
  const LETRA = {
    C: ['M88 40 L62 10 H36 L10 40 V140 L36 170 H62 L88 140', 98],
    O: ['M36 10 H64 L90 40 V140 L64 170 H36 L10 140 V40 Z', 100],
    N: ['M12 170 V10 L88 170 V10', 100],
    A: ['M8 170 L50 10 L92 170 M24 112 H76', 100],
    E: ['M86 10 H14 V170 H86 M14 88 H70', 96],
    M: ['M10 170 V10 L55 92 L100 10 V170', 110],
    L: ['M14 10 V170 H86', 96],
    U: ['M12 10 V142 L38 170 H62 L88 142 V10', 100],
    B: ['M14 88 V10 H62 L84 34 V66 L62 88 H14 V170 H66 L90 146 V112 L66 88', 98],
    R: ['M14 170 V10 H64 L88 34 V72 L64 96 H14 M58 96 L90 170', 98],
    H: ['M12 10 V170 M88 10 V170 M12 90 H88', 100]
  };
  const rotulo = s => {
    let x = 14, d = '';
    for (const l of s) { d += t(LETRA[l][0], x, 14); x += LETRA[l][1] + 26; }
    return svg(x - 12, 208, d, 17);
  };

  // Runas: letras que son iguales por arriba que por abajo. En el papel va solo la mitad, cortada por el borde, y la otra la pone el espejo.
  const RUNA = {
    D: 'M14 -76 V76 H40 L88 0 L40 -76 Z', O: 'M50 -78 L92 0 L50 78 L8 0 Z', C: 'M88 -72 H54 L12 0 L54 72 H88', E: 'M84 -74 H16 V74 H84 M16 0 H64',
    B: 'M14 -76 V76 H44 L76 40 L48 0 L76 -40 L44 -76 Z M14 0 H48', H: 'M14 -76 V76 M86 -76 V76 M14 0 H86', K: 'M16 -76 V76 M84 -76 L16 0 L84 76', X: 'M12 -76 L88 76 M88 -76 L12 76'
  };
  const talla = (y, alto, l, dentro = '') => `<svg viewBox="-10 ${y} 120 ${alto}" fill="none" stroke="currentColor" stroke-width="12" stroke-miterlimit="8" aria-hidden="true">${dentro}<path d="${RUNA[l]}"/></svg>`;
  const runa = l => talla(-90, 180, l);
  const media = (l, papel = false) => talla(0, 169, l, papel ? '<rect x="-9" y="1" width="118" height="167" stroke-width="1.6"/>' : '');      // un cuarto de folio

  // El número 4 7 2 9, repartido entre dos hojas
  const MITAD = {
    a: ['M70 10 L10 115', 'M90 10 L38 170', 'M10 40 L30 10 H70 L90 40 M10 170 H90', 'M70 10 L90 40 V120 L60 170'],
    b: ['M10 115 H90 M70 10 V170', 'M10 10 H90', 'M90 40 V62 L10 170', 'M70 100 H30 L10 70 V40 L30 10 H70']
  };
  const cruz = (x, y) => `M${x - 12} ${y} H${x + 12} M${x} ${y - 12} V${y + 12}`;
  const mitad = q => {
    const d = (q === 'ab' ? ['a', 'b'] : [q]).map(k => MITAD[k].map((p, i) => t(p, 60 + i * 130, 40)).join('')).join('');
    return svg(610, 250, d + `<g stroke-width="5">${[[22, 22], [588, 22], [22, 228], [588, 228]].map(p => t(cruz(...p))).join('')}</g>`);
  };

  // Huellas
  const HUELLA = {
    cuervo: svg(200, 200, t('M100 122 V34 M100 122 L46 62 M100 122 L154 62 M100 122 V172') +
      `<g stroke-width="6">${t('M100 34 L94 14 M46 62 L30 50 M154 62 L170 50 M100 172 L106 190')}</g>` +
      '<g fill="currentColor" stroke="none"><circle cx="100" cy="122" r="11"/><circle cx="100" cy="80" r="9"/><circle cx="74" cy="93" r="9"/><circle cx="126" cy="93" r="9"/></g>', 11),
    lobo: svg(200, 200, t('M100 104 C76 104 56 130 54 152 C52 176 78 180 100 170 C122 180 148 176 146 152 C144 130 124 104 100 104 Z') +
      '<ellipse cx="50" cy="96" rx="14" ry="22" transform="rotate(-24 50 96)"/><ellipse cx="82" cy="62" rx="15" ry="25" transform="rotate(-7 82 62)"/><ellipse cx="118" cy="62" rx="15" ry="25" transform="rotate(7 118 62)"/><ellipse cx="150" cy="96" rx="14" ry="22" transform="rotate(24 150 96)"/>' +
      t('M35 62 L30 50 M77 26 L75 12 M123 26 L125 12 M165 62 L170 50'), 8),
    serpiente: svg(200, 200, t('M58 192 C10 150 128 136 84 98 C44 64 120 44 78 10') + t('M106 192 C64 156 176 134 130 94 C92 62 166 42 124 8') +
      `<g stroke-width="5">${t('M60 170 L82 164 M80 144 L104 142 M96 118 L122 114 M82 88 L108 80 M84 60 L112 56 M92 34 L118 28')}</g>`, 8),
    caballo: svg(200, 200, t('M62 178 C24 146 22 62 62 34 C84 18 116 18 138 34 C178 62 176 146 138 178 L118 164 C140 138 142 84 118 66 C106 58 94 58 82 66 C58 84 60 138 82 164 Z') +
      t('M100 112 L88 160 M100 112 L112 160') +
      '<g fill="currentColor" stroke="none"><circle cx="50" cy="78" r="5"/><circle cx="46" cy="110" r="5"/><circle cx="150" cy="78" r="5"/><circle cx="154" cy="110" r="5"/></g>', 8)
  };

  // Flechas: la raya gruesa de abajo es el suelo
  const DIR = {
    izquierda: 'M164 82 H36 M78 40 L36 82 L78 124', derecha: 'M36 82 H164 M122 40 L164 82 L122 124',
    arriba: 'M100 146 V22 M58 64 L100 22 L142 64', abajo: 'M100 18 V142 M58 100 L100 142 L142 100'
  };
  const flecha = (dir, suelo = true) => svg(200, 200, t(DIR[dir]) + (suelo ? `<g stroke-width="17">${t('M34 184 H166')}</g>` : ''), 13);

  // Casiopea, para pinchar en el papel de aluminio
  const ESTRELLAS = [[-31, -9], [-15, 15], [1, -5], [17, 18], [32, -13]];
  const telescopio = () => `<svg viewBox="-60 -60 120 120" aria-hidden="true"><circle r="50" fill="none" stroke="currentColor" stroke-width="1.6"/>${ESTRELLAS.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3.4" fill="currentColor"/>`).join('')}</svg>`;

  // Sello de Brumaluz, para la caja del tesoro
  const sello = () => svg(200, 240, t('M100 26 V40') + '<circle cx="100" cy="16" r="10"/>' + t('M60 70 L100 40 L140 70 Z') + t('M66 70 L56 172 H144 L134 70') + t('M46 172 H154 L146 194 H54 Z') +
    t('M100 88 C120 112 126 128 118 146 C113 158 87 158 82 146 C76 132 90 124 100 88 Z') + `<g stroke-width="5">${t('M34 92 L14 84 M30 122 H8 M34 152 L14 160 M166 92 L186 84 M170 122 H192 M166 152 L186 160')}</g>` + t('M70 214 H130 M84 230 H116'), 7);

  // Lo que pone de verdad cada tarjeta y lo que enseña el agua
  const BESTIAS = [['cuervo', 'arriba', 'arriba'], ['lobo', 'derecha', 'izquierda'], ['serpiente', 'izquierda', 'derecha'], ['caballo', 'abajo', 'abajo']];
  return { rotulo, runa, media, mitad, HUELLA, flecha, telescopio, ESTRELLAS, sello, BESTIAS };
})();
