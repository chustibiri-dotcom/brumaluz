// Lo que dice cada voz ([segundo, texto]), cuánto dura cada audio y qué boca toca en cada momento.
const SUB = {
  intro2: [
    [0, "No os asustéis."],
    [1.42, "Bueno, un poco sí, que soy un fantasma."],
    [5.56, "Me llamo Tiberio, y soy el último farolero."],
    [8.95, "Sin la Llama, la Bruma subirá por la torre, y la academia se quedará dormida para siempre."],
    [15.22, "Solo hay una forma de encenderla: decir en voz alta su palabra secreta."],
    [20.32, "Pero la Bruma la ha partido en cinco trozos, y los guarda detrás de cinco cerraduras."],
    [25.9, "Yo no puedo abrirlas."],
    [27.76, "Mis manos atraviesan las cosas."],
    [30.55, "Las vuestras, no."]
  ],
  dones: [
    [0, "Necesito a cuatro aprendices, con cuatro dones."],
    [3.64, "El Lince encuentra lo que está escondido."],
    [6.4, "El Murciélago oye lo que nadie oye."],
    [9.33, "La Salamandra maneja el fuego y las pócimas."],
    [12.4, "Y el Zorro descifra palabras y números."],
    [15.48, "Elegid cada uno el vuestro."],
    [17.65, "Y recordad: el que tiene el don dirige, pero pensáis los cuatro."]
  ],
  t1: [
    [0, "Primera cerradura."],
    [1.42, "La clave son cuatro runas, cuatro letras mágicas."],
    [5.74, "Pero la Bruma se ha comido la mitad de cada una."],
    [9.01, "Están en esta misma habitación."],
    [11.32, "Buscad una cada uno, y quien encuentre la suya, que ayude a los demás."],
    [16.51, "¿Y las mitades que faltan?"],
    [18.52, "Las guarda alguien que vive al otro lado del cristal, y que siempre os imita."]
  ],
  t1h1: [
    [0, "Son cuatro papeles, y están cerca."],
    [2.95, "Mirad debajo, detrás y dentro de las cosas."],
    [6.55, "Y no intentéis encajarlos: ninguno es la mitad de otro."]
  ],
  t1h2: [
    [0, "¿Quién levanta la mano cuando vosotros la levantáis?"],
    [3.28, "Vive en el espejo."],
    [5.02, "Poned el papel tumbado, como una bandeja."],
    [8.08, "Que la runa toque el cristal."],
    [10.39, "Y mirad desde arriba."]
  ],
  t1h3: [
    [0, "Juntad las cuatro contra el espejo, y cambiadlas de sitio hasta que formen una palabra."],
    [5.59, "Es un número: el que va después del once."]
  ],
  t1ok: [
    [0, "¡Doce! La hora a la que se apagó la Llama."],
    [2.83, "Y esta es la primera ley de los faroleros: la luz rebota."],
    [7.57, "Ya tenéis un trozo de la palabra."],
    [9.61, "Ahora, a la cocina, y que os acompañe una persona mayor."],
    [13.12, "Os espera la maestra Azafrán..."],
    [15.28, "que no tiene mucha paciencia."]
  ],
  t1x: [
    [0, "¡Casi, casi! Las runas son esas, pero no en ese orden."]
  ],
  t2: [
    [0, "Cuatro aprendices, y ninguno se ha lavado las manos."],
    [3.83, "Da igual."],
    [5.57, "Soy la maestra Azafrán, y vamos a meter un amanecer en un vaso."],
    [9.95, "Cuatro pasos, uno para cada uno."],
    [12.71, "Primero, el agua: medio vaso."],
    [15.53, "Segundo, el polvo de sol, y dadle vueltas."],
    [19.07, "Tercero, el polvo de luna, y más vueltas."],
    [22.46, "Y cuarto, las lágrimas ácidas, todas de golpe."],
    [26.21, "Fijaos muy bien en el color después de cada cosa, porque la cerradura os lo va a preguntar."],
    [31.7, "Y una norma: se mira, pero no se bebe."]
  ],
  t2h1: [
    [0, "El polvo de sol es el amarillo."],
    [2.3, "El de luna, el blanco."],
    [4.3, "Y las lágrimas ácidas huelen a limón."]
  ],
  t2h2: [
    [0, "Tres frascos, tres momentos."],
    [2.56, "Después del sol, después de la luna, y después del limón."],
    [7.06, "¿De qué color estaba el vaso en cada uno?"]
  ],
  t2h3: [
    [0, "Dorado. Luego, rojo fuego."],
    [3.15, "Y al final, dorado otra vez. De nada."]
  ],
  t2x: [
    [0, "Ese color no. ¿Seguro que estabais mirando?"]
  ],
  t2ok: [
    [0, "Vaya."],
    [0.34, "Un amanecer entero, y la cocina sigue en pie."],
    [4.87, "Segunda ley: la luz cambia de color cuando cambia lo que toca."],
    [9.34, "Os habéis ganado otro trozo..."],
    [11.14, "y fregar el vaso. Esperad. ¿Habéis oído eso?"],
    [15.46, "Algo corre por vuestra casa."]
  ],
  t3a: [
    [0, "Son las bestias de la Bruma. Cuatro."],
    [2.6, "Están hechas de humo, así que no hacen daño, pero dejan huella."],
    [6.62, "Buscad las cuatro huellas por toda la casa, y traedlas aquí."]
  ],
  t3b: [
    [0, "Silencio."],
    [1.12, "Van a pasar otra vez, una detrás de otra."],
    [4.36, "Murciélago, esto es lo tuyo."],
    [6.49, "Escuchad, y poned las huellas en el mismo orden."]
  ],
  t3c: [
    [0, "Ahora, dadles la vuelta. ¿Veis las flechas?"],
    [3.52, "Están embrujadas, y mienten."],
    [6.34, "Solo el agua dice la verdad."],
    [8.56, "Llenad de agua un vaso redondo, poned una huella detrás, a un palmo,"],
    [12.93, "y mirad la flecha a través del vaso."],
    [15.82, "Ah, y la raya gruesa es el suelo."]
  ],
  t3h1: [
    [0, "Son cuatro tarjetas: un cuervo, un lobo, una serpiente y un caballo."],
    [6.44, "Mirad a la altura de vuestros ojos."]
  ],
  t3h2: [
    [0, "Primero grazna el cuervo."],
    [1.94, "Después aúlla el lobo."],
    [4.31, "Luego sisea la serpiente."],
    [6.68, "Y al final, relincha el caballo."]
  ],
  t3h3: [
    [0, "Alejad la tarjeta del vaso, muy despacio, hasta que la flecha se dé la vuelta."],
    [5.94, "Las que van de lado cambian."],
    [7.8, "Las de arriba y abajo, no."]
  ],
  t3h4: [
    [0, "Arriba. Izquierda. Derecha. Abajo."]
  ],
  t3x: [
    [0, "Esas son las flechas mentirosas."],
    [2.33, "Miradlas a través del agua."]
  ],
  t3ok: [
    [0, "Se han ido."],
    [1.29, "Tercera ley: la luz se dobla cuando cruza el agua."],
    [5.42, "Qué tramposa es."],
    [6.51, "Y mirad, os han dejado otro trozo de la palabra."]
  ],
  t4: [
    [0, "Cuarta cerradura."],
    [1.39, "Se abre con un número de cuatro cifras."],
    [4.27, "Pero la Bruma lo partió en dos mitades, y las escondió donde guardáis los sueños."],
    [9.94, "Por separado no dicen nada."],
    [12.34, "Juntas, y con una luz detrás, lo dicen todo."]
  ],
  t4h1: [
    [0, "¿Dónde apoyáis la cabeza para soñar?"],
    [2.43, "Mirad debajo."]
  ],
  t4h2: [
    [0, "Poned un papel encima del otro, que las cruces coincidan,"],
    [3.58, "y encended una linterna por detrás."]
  ],
  t4h3: [
    [0, "Cuatro. Siete. Dos. Nueve."]
  ],
  t4ok: [
    [0, "Cuarta ley: la luz atraviesa lo que parecía cerrado."],
    [3.6, "Solo queda una cerradura, y está en lo más alto de la torre."],
    [7.68, "Buscad el telescopio."],
    [8.75, "Está cerca de una ventana."]
  ],
  t5: [
    [0, "Bienvenidos al observatorio."],
    [2.0, "Mirad por el telescopio hacia una lámpara, nunca hacia el sol, y veréis una constelación."],
    [8.39, "Después, buscadla aquí, en el cielo, y tocadla."],
    [12.5, "Pero con cuidado."],
    [13.79, "Si os equivocáis, la Bruma tapará las estrellas."]
  ],
  t5h1: [
    [0, "Un ojo cerrado, el otro pegado al tubo, y la punta hacia la lámpara."],
    [4.94, "Contad las estrellas."]
  ],
  t5h2: [
    [0, "El dibujo puede estar tumbado, o boca abajo."],
    [3.45, "Girad el telescopio despacio, hasta que os suene."]
  ],
  t5h3: [
    [0, "Son cinco estrellas en zigzag."],
    [2.35, "Como una eme, o como una uve doble."]
  ],
  t5x: [
    [0, "Esa no era... y la Bruma ha tapado las estrellas."],
    [3.85, "Aprovechad para mirar otra vez por el telescopio."]
  ],
  t5ok: [
    [0, "¡Casiopea!"],
    [1.06, "Quinta ley: la luz llega, por muy lejos que esté."],
    [5.02, "Ya tenéis los cinco trozos."],
    [7.42, "Bajad las persianas, aprendices."],
    [9.73, "Ha llegado la hora."]
  ],
  f0: [
    [0, "Aquí están los cinco trozos, pero la Bruma los ha desordenado."],
    [4.21, "Ponedlos en su sitio."],
    [5.92, "Os doy una pista: es justo lo que hace un farolero cuando se pone el sol."]
  ],
  f0h: [
    [0, "Empieza por la letra A, y termina en «noche»."]
  ],
  f1: [
    [0, "Alumbranoche."],
    [1.79, "Hacía ochocientos años que nadie la decía."],
    [5.27, "Apagad todas las luces."],
    [7.25, "Ahora, cada uno pone un dedo en un sello, y no lo suelta."],
    [11.33, "Cuando el farol brille, gritad la palabra."],
    [14.08, "Tres veces. Y cada vez, más fuerte."]
  ],
  s1: [
    [0, "¡Ahora!"]
  ],
  s2: [
    [0, "¡Ha saltado una chispa! ¡Otra vez!"]
  ],
  s3: [
    [0, "¡Una más! ¡Que os oiga toda la torre!"]
  ],
  intro1: [
    [1.0, "Durante ochocientos años, una sola Llama mantuvo despierta la Academia Brumaluz,"],
    [7.88, "la escuela de los faroleros mágicos."],
    [10.73, "Nunca se había apagado... Hasta esta noche."],
    [15.2, ""]
  ],
  final: [
    [16.98, "¡Arde! ¡La Llama arde!"],
    [19.08, "Mirad las ventanas, están volviendo todos."],
    [22.89, "Lo habéis hecho vosotros. Yo solo hablaba."],
    [25.98, "Y esta es la última ley, la más importante: la luz que se comparte no se gasta."],
    [33.03, "Desde esta noche, sois faroleros de Brumaluz."],
    [36.94, ""],
    [43.23, "No está mal, aprendices."],
    [45.68, "Y ahora... lavaos las manos."],
    [48.28, "Ah, y queda una cosa."],
    [50.56, "Vuestra recompensa os espera en la cueva donde siempre es invierno."],
    [55.15, "Al abrir su puerta, se enciende una luz."],
    [58.06, "¡Corred, faroleros!"],
    [60.18, ""]
  ],
  no1: [
    [0, "La cerradura ni se ha movido."]
  ],
  no2: [
    [0, "Casi. Miradlo otra vez, con calma."]
  ],
  no3: [
    [0, "Mmm... así no. Hablad entre vosotros."]
  ],
  no4: [
    [0, "La cerradura ha bostezado. Eso es que no."]
  ],
  no5: [
    [0, "No era eso. Y mira que se os veía seguros..."]
  ],
  no6: [
    [0, "Nada. Ni un chirrido. Volved a mirarlo, sin prisa."]
  ],
  aun: [
    [0, "Paciencia. La ayuda llegará cuando se llene el círculo."],
    [4.05, "Mientras, contadles a los demás lo que se os ocurra."]
  ],
  bestias: [
    [0, "Primera bestia"],
    [6, "Segunda bestia"],
    [12, "Tercera bestia"],
    [18, "Cuarta bestia"]
  ]
};
const DUR = {"acierto": 3.03, "aun": 7.37, "bestias": 24.03, "cerrojo": 4.05, "chispa": 2.04, "dones": 22.67, "f0": 10.87, "f0h": 3.71, "f1": 17.21, "final": 66.72, "golpe": 0.73, "intro1": 19.54, "intro2": 32.21, "musica": 80.04, "no1": 2.14, "no2": 3.13, "no3": 3.37, "no4": 3.76, "no5": 3.66, "no6": 4.28, "rumor": 3.03, "s1": 0.89, "s2": 2.59, "s3": 2.85, "t1": 23.82, "t1h1": 10.79, "t1h2": 12.07, "t1h3": 8.44, "t1ok": 17.32, "t1x": 4.55, "t2": 35.24, "t2h1": 7.13, "t2h2": 9.59, "t2h3": 6.82, "t2ok": 17.35, "t2x": 3.4, "t3a": 10.32, "t3b": 9.72, "t3c": 18.73, "t3h1": 8.93, "t3h2": 9.33, "t3h3": 9.98, "t3h4": 3.89, "t3ok": 10.79, "t3x": 4.23, "t4": 16.48, "t4h1": 3.71, "t4h2": 6.14, "t4h3": 3.66, "t4ok": 10.84, "t5": 17.53, "t5h1": 6.64, "t5h2": 7.18, "t5h3": 5.43, "t5ok": 11.08, "t5x": 6.61, "toque": 0.13};
// La boca del retrato del panel, quince veces por segundo: 0 cerrada, 1 entreabierta, 2 e, 3 i, 4 a, 5 o, 6 u.
const BOCA = { no4: "00011433221416144453312334445500000022233533312211500000" };
// Peso de cada archivo en bytes, para que la barra de carga sea real.
const PESO = {
  "a/acierto.mp3": 24494,
  "a/amb_caldera.mp3": 198992,
  "a/amb_engranajes.mp3": 152599,
  "a/amb_nieve.mp3": 135044,
  "a/amb_reloj.mp3": 111012,
  "a/amb_viento.mp3": 216546,
  "a/aun.mp3": 59185,
  "a/bestias.mp3": 192514,
  "a/cerrojo.mp3": 32644,
  "a/chispa.mp3": 16553,
  "a/dones.mp3": 181647,
  "a/f0.mp3": 87188,
  "a/f0h.mp3": 29928,
  "a/f1.mp3": 137970,
  "a/final.mp3": 800959,
  "a/golpe.mp3": 6104,
  "a/intro1.mp3": 156569,
  "a/intro2.mp3": 257924,
  "a/musica.mp3": 800698,
  "a/no1.mp3": 17389,
  "a/no2.mp3": 25330,
  "a/no3.mp3": 27211,
  "a/no4.mp3": 30346,
  "a/no5.mp3": 29510,
  "a/no6.mp3": 34525,
  "a/rumor.mp3": 24494,
  "a/s1.mp3": 7358,
  "a/s2.mp3": 20941,
  "a/s3.mp3": 23031,
  "a/t1.mp3": 190842,
  "a/t1h1.mp3": 86561,
  "a/t1h2.mp3": 96801,
  "a/t1h3.mp3": 67753,
  "a/t1ok.mp3": 138806,
  "a/t1x.mp3": 36615,
  "a/t2.mp3": 282166,
  "a/t2h1.mp3": 57304,
  "a/t2h2.mp3": 76948,
  "a/t2h3.mp3": 54796,
  "a/t2ok.mp3": 139015,
  "a/t2x.mp3": 27420,
  "a/t3a.mp3": 82799,
  "a/t3b.mp3": 77993,
  "a/t3c.mp3": 150091,
  "a/t3h1.mp3": 71724,
  "a/t3h2.mp3": 74858,
  "a/t3h3.mp3": 80083,
  "a/t3h4.mp3": 31390,
  "a/t3ok.mp3": 86561,
  "a/t3x.mp3": 34107,
  "a/t4.mp3": 132119,
  "a/t4h1.mp3": 29928,
  "a/t4h2.mp3": 49363,
  "a/t4h3.mp3": 29510,
  "a/t4ok.mp3": 86979,
  "a/t5.mp3": 140478,
  "a/t5h1.mp3": 53333,
  "a/t5h2.mp3": 57722,
  "a/t5h3.mp3": 43720,
  "a/t5ok.mp3": 88860,
  "a/t5x.mp3": 53124,
  "a/toque.mp3": 1297,
  "i/alquimista.webp": 128728,
  "i/archivo.webp": 221502,
  "i/bandeja.webp": 54844,
  "i/boca_alquimista.webp": 125554,
  "i/boca_tiberio.webp": 127212,
  "i/cerradura.webp": 321138,
  "i/cielo.webp": 67472,
  "i/observatorio.webp": 236462,
  "i/pasos.webp": 28718,
  "i/patio.webp": 167548,
  "i/salon.webp": 225040,
  "i/sellos.webp": 447272,
  "i/tiberio.webp": 74282,
  "i/torre.webp": 109996,
  "i/torre_muerta.webp": 66780,
  "v/abre.mp4": 1622476,
  "v/alquimista.mp4": 1568182,
  "v/archivo.mp4": 1143766,
  "v/bestias.mp4": 1602174,
  "v/f0.mp4": 855066,
  "v/faroles.mp4": 1767975,
  "v/final.mp4": 12409082,
  "v/horno.mp4": 1023390,
  "v/intro1.mp4": 2945879,
  "v/intro2.mp4": 4896561,
  "v/observatorio.mp4": 1261416,
  "v/salon.mp4": 1553663,
  "v/t1ok.mp4": 1845749,
  "v/t2.mp4": 4693095,
  "v/t2h1.mp4": 1033449,
  "v/t2h2.mp4": 1406674,
  "v/t2h3.mp4": 1054319,
  "v/t2ok.mp4": 1933678,
  "v/t3ok.mp4": 1252817,
  "v/t4ok.mp4": 1780215,
  "v/t5ok.mp4": 871937,
  "v/tiberio.mp4": 969864
};
