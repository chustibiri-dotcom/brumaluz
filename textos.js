// Subtítulos de cada voz ([segundo, texto]) y duración de cada audio en segundos.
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
    [1.45, "Yo tenía un pergamino con la clave, pero la Bruma lo rompió en cuatro trozos."],
    [6.85, "Están en esta misma habitación."],
    [9.1, "Buscad uno cada uno, y quien encuentre el suyo, que ayude a los demás."],
    [14.14, "Cuando lo juntéis, veréis una palabra rarísima."],
    [18.4, "No está en otro idioma."],
    [20.29, "Está escrita para alguien que vive al otro lado del cristal, y que siempre os imita."]
  ],
  t1h1: [
    [0, "Los trozos están cerca."],
    [1.84, "Mirad debajo, detrás y dentro de las cosas."],
    [5.68, "Luego juntadlos en el suelo, como un puzle."]
  ],
  t1h2: [
    [0, "¿Quién levanta la mano cuando vosotros levantáis la mano?"],
    [3.44, "Vive en el espejo."],
    [5.0, "Id a verlo, y que cada uno sujete su trozo."]
  ],
  t1h3: [
    [0, "En el espejo se lee el nombre de una habitación de vuestra casa."],
    [4.04, "La que mejor huele a la hora de comer."]
  ],
  t1ok: [
    [0, "¡Abierta!"],
    [0.31, "Y esa es la primera ley de los faroleros: la luz rebota."],
    [5.42, "Ya tenéis un trozo de la palabra."],
    [7.39, "Ahora, a la cocina, y que os acompañe una persona mayor."],
    [11.06, "Os espera la maestra Azafrán..."],
    [13.16, "que no tiene mucha paciencia."]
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
    [10.73, "Nunca se había apagado... Hasta esta noche."]
  ],
  final: [
    [5.0, "¡Arde! ¡La Llama arde!"],
    [7.1, "Mirad las ventanas, están volviendo todos."],
    [10.91, "Lo habéis hecho vosotros. Yo solo hablaba."],
    [14.0, "Y esta es la última ley, la más importante: la luz que se comparte no se gasta."],
    [21.05, "Desde esta noche, sois faroleros de Brumaluz."],
    [24.96, ""],
    [33.56, "Ah, y queda una cosa."],
    [35.84, "Vuestra recompensa os espera en la cueva donde siempre es invierno."],
    [40.43, "Al abrir su puerta, se enciende una luz."],
    [43.34, "¡Corred, faroleros!"],
    [45.55, ""]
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
  bestias: [
    [0, "Primera bestia"],
    [6, "Segunda bestia"],
    [12, "Tercera bestia"],
    [18, "Cuarta bestia"]
  ]
};
const DUR = {"acierto": 3.03, "bestias": 24.03, "cerrojo": 4.05, "chispa": 2.04, "dones": 22.67, "f0": 10.87, "f0h": 3.71, "f1": 17.21, "final": 51.98, "golpe": 0.73, "intro1": 19.54, "intro2": 32.21, "musica": 80.04, "no1": 2.14, "no2": 3.13, "no3": 3.37, "rumor": 3.03, "s1": 0.89, "s2": 2.59, "s3": 2.85, "t1": 26.1, "t1h1": 8.75, "t1h2": 8.54, "t1h3": 6.45, "t1ok": 15.18, "t2": 35.24, "t2h1": 7.13, "t2h2": 9.59, "t2h3": 6.82, "t2ok": 17.35, "t2x": 3.4, "t3a": 10.32, "t3b": 9.72, "t3c": 18.73, "t3h1": 8.93, "t3h2": 9.33, "t3h3": 9.98, "t3h4": 3.89, "t3ok": 10.79, "t3x": 4.23, "t4": 16.48, "t4h1": 3.71, "t4h2": 6.14, "t4h3": 3.66, "t4ok": 10.84, "t5": 17.53, "t5h1": 6.64, "t5h2": 7.18, "t5h3": 5.43, "t5ok": 11.08, "toque": 0.13};
// Peso de cada archivo en bytes, para que la barra de carga sea real.
const PESO = {
  "a/acierto.mp3": 24494,
  "a/bestias.mp3": 192514,
  "a/cerrojo.mp3": 32644,
  "a/chispa.mp3": 16553,
  "a/dones.mp3": 181647,
  "a/f0.mp3": 87188,
  "a/f0h.mp3": 29928,
  "a/f1.mp3": 137970,
  "a/final.mp3": 624162,
  "a/golpe.mp3": 6104,
  "a/intro1.mp3": 156569,
  "a/intro2.mp3": 257924,
  "a/musica.mp3": 800698,
  "a/no1.mp3": 17389,
  "a/no2.mp3": 25330,
  "a/no3.mp3": 27211,
  "a/rumor.mp3": 24494,
  "a/s1.mp3": 7358,
  "a/s2.mp3": 20941,
  "a/s3.mp3": 23031,
  "a/t1.mp3": 209023,
  "a/t1h1.mp3": 70261,
  "a/t1h2.mp3": 68589,
  "a/t1h3.mp3": 51870,
  "a/t1ok.mp3": 121670,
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
  "a/toque.mp3": 1297,
  "i/alquimista.webp": 128728,
  "i/archivo.webp": 221502,
  "i/cara_alquimista.webp": 11776,
  "i/cara_tiberio.webp": 12320,
  "i/cerradura.webp": 321138,
  "i/observatorio.webp": 236462,
  "i/patio.webp": 167548,
  "i/salon.webp": 225040,
  "i/sellos.webp": 447272,
  "i/tiberio.webp": 74282,
  "i/torre.webp": 109996,
  "i/torre_muerta.webp": 66780,
  "i/ventanas.webp": 247908,
  "i/ventanas_osc.webp": 185224,
  "v/abre.mp4": 1622476,
  "v/alquimista.mp4": 1568182,
  "v/alquimista_habla.mp4": 1115349,
  "v/apagon.mp4": 824033,
  "v/archivo.mp4": 1143766,
  "v/bestias.mp4": 1602174,
  "v/faroles.mp4": 1767975,
  "v/horno.mp4": 1023390,
  "v/llama.mp4": 883480,
  "v/observatorio.mp4": 1261416,
  "v/salon.mp4": 1553663,
  "v/tiberio.mp4": 969864,
  "v/tiberio_habla.mp4": 1371633,
  "v/ventanas.mp4": 1328656
};
