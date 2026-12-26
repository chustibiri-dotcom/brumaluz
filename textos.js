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
// La boca de los retratos, quince veces por segundo: 0 cerrada, 1 entreabierta, 2 e, 3 i, 4 a, 5 o, 6 u.
const BOCA = {
  aun: "043332133344200000014433143214114061533233222133311611000000002211433000051144123345310033315133233516611200000",
  dones: "12323331550064415402113332333000061111644155511233000000021133332111621141512330423351133116000000020013331455500553315112114113335532200000000433440411400421142111621531430053330033300000021133511550012333311102444444333160215333000000121331001444611511623311600000003122151141100000001232222111151111333311220000000250213334333531641116000",
  f0: "2113334115333111115335330000001551141160041333423351111214600000005121153233633333360000000633536143333440000000023316330555124336114415221510411532051221335511000",
  f0h: "20032334051114112200111200000033210333140021111566220000",
  f1: "211600000114116662200000000000333334456653332111333411333121113241233334200000000000144100543343163322330000000044511200014446115051261112561133223350031151153362114200000064112144511133322000113104411044441120000023302332233000031144422330000043311621122000",
  no1: "14332141661141333240003331100000",
  no2: "04433330000000003141551142233000005111110000000",
  no3: "00000000333315400111100000000211112000533511163000",
  no4: "00011433221416144453312334445500000022233533312211500000",
  no5: "0115211423355000000003003312233253033333321661113330000",
  no6: "1111142000000113611663333160000000052240314111600003310333420000",
  s1: "2451144420000",
  s2: "233411045114663330444000055144022333000",
  s3: "6114400233000001233353141061144411511220000",
  t1: "1302243214161110000000001114023351101661115161143330000006411151211433041311433000000000025411100333221503151003004112144446611400000000002311122334003330443143335110000000063341001141044446611600000033321162222433633420000024336124533200433000000000031430341233121411211000000000043164111413211203004115111151451211333141110000000312233320000223330331140000",
  t1h1: "335110144111522222333000032314133211140000000003141120441155500220111433003312151211433353343300000003115311211233321411441153330000033116611533340314112551116000",
  t1h2: "1321114114400411516115053351153341241124333300000000003322112233021155000000005122214022116004455000005005144112211420000000214116614000551121133334411100000003331411123314133002000",
  t1h3: "1611411433164115511122230221550000031400341143233333335331412151000061404444114000000023366600150000000222041330623125133322000",
  t1ok: "11553322200000114551444123240115433000200000033233422331213002112332153141522163300000011416633001122005144000000000331222336115335214014114000000045514000441533311200033253450011610213514033510000000333302144002331443311114100000001211613222006604433233342000",
  t1x: "14433331024433333300000433161335122333433000025551155222332551111000",
  t2ok: "00044333442000000611404123022210022116000031415333143333121032220000000000003326611412330000000014113104403422055550061156440341522060420000000553402314444555565615105600000031112214221423560000000002302410000000024233353152335500000002115605520516204413342000",
  t2x: "223320555551111100000003322165522304443331411116000",
  t3a: "31143323334321411600000000000641116000000033412663326600600043312115433211411500021521141162334000000063341133164116233330000055441133342003114214333330000",
  t3b: "33312133366000000000011433415110023300000611411211431125111200000000633241160000233121556336000000003366641100000305121433623433221003300051211000",
  t3c: "44551140000144233300222420000000000003343312663330000000331412000011614443300003003211121100000000335552211464133314121141100000000331411221146110433512151115000000012161166234221114333004611241006000000034114111266441141233214433560000000044400000033144433411233342023323336216000",
  t3h1: "33511066415141122142330000000611122111050000001111000550000006643321032111220033611140433360000000003314444411061420233315355555533000",
  t3h2: "03022511143314210621100600000001233062233002466633421155050000000001122115333333224133210321112200000003411314411000012213311642114443350000",
  t3h3: "412141114441124211004333500000000066332330443333000000023341241112666333121406210420000000004332041211115504000341100000004314133043444115500001150000",
  t3h4: "4433042000000033333211112000000112226644000000004041156000",
  t3ok: "033321133311600000000002133214222300000000141633332551141641166633444421100000000116200112011114000003332233000000003331410000006331214455555555335211144114200000",
  t3x: "233333354331112663021133333433300000003141143344402332441642000",
  t4: "64411433241161120000000333241220516116021520064115333111433300000002514166041154111321153300314412233000000343233511135551126411433353336221133300000000513320444151151133321111444200000000116111143300003156114113302111143300000001513332110151160000",
  t4h1: "11512405333331144233401433114110000000003141120411550000",
  t4h2: "55226110022213330421151152000000143316323513333111000000333321121161413112211105121111333000",
  t4h3: "6441116000000003332022200000001155553300000001122022000",
  t4ok: "6411141123120000001166331140333411204233343321141160000003555121461143321416112000032334211000443341512114155112000000633412222335503600000234333211126142114112000",
  t5: "03222133533150321145135600000000031400522222333503343334114440004112000011611114333323335113000000002233361401132143335110000000023062333000063341114413210000211333221100000315141114000000002115116314116000000033333233514433330000144116000040244413323312233433000",
  t5h1: "615113321444110000022151115021415411660560000033406111142333444400041200000001104444333312233233000",
  t5h2: "211366150062233041060004411600060054400444411500000000013141210223315035233004433356000004332412533362220000",
  t5h3: "3351333112331233333233311342110000000050561142002200000500066611400021150011220000",
  t5ok: "1333502224440000000311412330000000141133322112000011006312115322302220000000003341213333533331151153363300000000004111433013331143402113333330000000043314415451142000",
  t5x: "023341152222220000000334116600440446433323311233333000000040152664044003415140233012221331503500000"
};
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
