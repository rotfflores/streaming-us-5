window.TDN = (() => {
 const foto=i=>'assets/fotos/'+i+'.webp'
 const base='../comun/medios/'
 const poster=i=>base+'fotos/escenas/s'+String(i).padStart(2,'0')+'.webp'
 const clips={0:'guadalajara',3:'escenas/esc02',9:'escenas/n09',11:'escenas/esc04',14:'escenas/esc05',17:'escenas/esc07',21:'cafe',24:'escenas/esc16',25:'vinilo',26:'escenas/esc09',35:'vuelo',36:'playa',39:'escenas/n39',41:'escenas/n41',42:'escenas/n42',49:'escenas/esc15',54:'escenas/n54',55:'escenas/n55',56:'escenas/n56',65:'atardecer',69:'final-prueba',70:'escenas/n70',74:'escenas/esc11'}
 const video=i=>'assets/video/dey'+i+'.mp4'
 const toma=i=>({img:video(i),poster:foto('dey'+i)})
 const escena=([id,...texto])=>typeof id==='object'?{...id,texto}:typeof id==='string'?{img:foto(id),texto}:{img:base+'video/'+clips[id]+'.mp4',poster:poster(id),texto}
 const media={intro:'',temaPrincipal:1,temporadas:[0,1,2,3].map(i=>'assets/audio/'+i+'.mp3'),
 canciones:['Que Lo Nuestro Se Quede Nuestro — Fara Fara Dúo','Te Amo — Franco De Vita','Die With A Smile — Lady Gaga y Bruno Mars','Kilómetros — Sin Bandera'],
 entradas:{},videoFinal:'assets/video/recuerdo.mp4'}
 const episodio=(titulo,descripcion,i,lista)=>({titulo,descripcion,duracion:34,musica:media.temporadas[i],cancion:media.canciones[i],escenas:lista.map(escena)})
 const obra=(num,imagen,titulo,sinopsis,episodios)=>({num,imagen,titulo,sinopsis,episodios,tipo:num===4?'serie':'pelicula',anio:'Original',clasificacion:'TP',musica:episodios[0].musica,cancion:num===4?'Tres dedicatorias en música':episodios[0].cancion,creditos:[['Para','Alfonso'],['Con todo mi cariño','Dey']]})
 const peli=(n,img,t,d,i,l)=>obra(n,img,t,d,[episodio(t,d,i,l)])
 const temporadas=[
 peli(0,foto(0),'En la misma foto','Un atardecer, dos caras muy juntas y todo lo que se quedó fuera del encuadre.',0,[
 [65,'A veces abro una foto para mirar el cielo.','En esta, los colores son preciosos.'],
 [24,'Pero si me preguntas qué quiero guardar,','te diría que la poca distancia entre los dos.'],
 ['0','Mira, Alfonso. Apenas cabemos en la foto.','Y aun así, aquí cabe todo lo que quiero.'],
 [54,'Gracias por hacerme un lugar a tu lado.','Ahí me quiero quedar un rato más.']]),
 peli(1,foto(3),'Te lo digo bajito','Una declaración para escuchar de cerca, entre herramientas y motores.',1,[
 ['taller','Entre todas las herramientas del taller,','hoy te dejaría una notita bajo el letrero.'],
 [toma(1),'Aunque pensándolo bien, prefiero decírtelo de cerca.','Quiero ver la cara que pones.'],
 ['3','Esa mirada tuya, Alfonso.','¿Ves por qué me cuesta terminar la frase?'],
 [25,'Voy a dejar que la canción me ayude.','Te amo. Y quería que lo supieras hoy.']]),
 peli(2,foto('dey2'),'Una llamada más','Para esos momentos en que una voz puede acercar dos puntos del mapa.',3,[
 [toma(2),'Entre tanto ruido y tantas cosas por hacer,','a veces solo quiero escuchar tu voz.'],
 [11,'Si ahora mismo pudiera llamarte,','te preguntaría cómo te fue, con tiempo para oírlo todo.'],
 ['4','Y si me preguntas qué hago,','aquí me tienes, escogiendo canciones para ti.'],
 [55,'Cuando se acaben los temas de conversación,','¿nos quedamos un ratito más en la línea?']]),
 peli(3,poster(69),'El último minuto','Si el reloj se detuviera por un minuto, ya sabría qué hacer con él.',2,[
 [56,'Imagina que el mundo nos regala un minuto.','Uno que después nadie nos va a cobrar.'],
 [49,'Me quitaría el reloj.','Qué desperdicio pasar ese minuto contando segundos.'],
 [69,'Te pediría un abrazo largo.','De esos que se aflojan y vuelven a apretar.'],
 ['2','Y antes de soltarte te diría al oído…','¿Y si nos robamos otro?']]),
 obra(4,poster(70),'Cuando tengamos tiempo','Tres planes que me gustaría hacer contigo. Tú eliges por cuál empezamos.',[
 episodio('Café para dos','Una mañana sin alarma y una pregunta pendiente.',1,[
 [74,'Mi primer plan empieza tarde.','Tan tarde como nos den ganas de levantarnos.'],
 [21,'Yo preparo el café.','Tú piensa en algo que te haga ilusión.'],
 [42,'Quiero escucharte hablar de eso','hasta que se nos enfríen las tazas.'],
 ['1','Gracias por dejarme asomarme a tu mundo.','¿Qué sueño tuyo te gustaría que cuidáramos juntos?']]),
 episodio('Sin itinerario','Una escapada imaginaria con espacio para perdernos.',3,[
 [14,'Quisiera marcar un día en el calendario','y dejar en blanco la casilla del destino.'],
 [toma(3),'Podríamos seguir la primera carretera','que nos dé curiosidad.'],
 [toma(0),'Si el camino se vuelve de tierra,','paramos un rato a la sombra y seguimos sin prisa.'],
 [39,'Yo solo pediría una cosa.','Que al llegar podamos quitarnos los zapatos y pisar la arena.']]),
 episodio('Una vuelta más','Una canción, un paseo y una invitación para Alfonso.',2,[
 [26,'Para el tercer plan basta una canción.','Tú elige una que quieras escuchar dos veces.'],
 [70,'La primera, mientras caminamos.','La segunda, ¿me concedes este baile?'],
 [36,'Y si nos equivocamos de paso,','mejor. Así tenemos pretexto para volver a empezar.'],
 [0,'Alfonso, ya te conté mis tres planes.','Ahora me muero por conocer los tuyos.']])])]
 return {pareja:{nombreB:'Alfonso',nombreA:'Dey',viajes:[]},media,temporadas,arcades:['memory'],
 fotos:{hero:foto(0),perfilB:foto(3),t0:foto(0),t1:foto(1),t2:foto(2),t3:foto(3),t4:foto(4),t5:poster(42)},
 acceso:{demo:false,password:'alfonso',pistaPassword:'Tu nombre en minúsculas',estreno:''},
 notificacion:{whatsapp:'529515320756'},
 sitio:{url:'https://streaming-us-5.rotfstudio.com/alfonso/',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Romance',heroTag:'PARA ALFONSO',heroTop:'Nuestro capítulo',sinopsis:'Alfonso, guardé una foto de los dos, cuatro canciones y tres planes que quiero proponerte. El último capítulo lo escribes tú.',generos:['Romance','Música'],filaRecomendada:temporadas[0].titulo,estrenoTexto:'4 películas y una serie de 3 episodios para Alfonso'},
 extras:[{titulo:'La portada',img:foto(0),texto:'Elegí esta foto porque me encanta vernos tan cerquita.'},{titulo:'Cuatro canciones',img:poster(25),texto:media.canciones.join(' ∙ ')},{titulo:'Una toma pendiente',img:poster(36),texto:'Me gustaría que la próxima foto nos saliera movida de tanto reír.'},
 ...['Por el camino de tierra','Entre camionetas','En la pasarela','Desde el volante'].map((titulo,i)=>({titulo,img:foto('dey'+i),video:video(i),texto:'Video completo · Para Alfonso, con cariño de Dey'}))],
 final:{titulo:'Tu turno, Alfonso',imagen:poster(65),sinopsis:'Cuéntame qué te gustaría vivir conmigo. Al final te espera un video de los dos.',
 preguntas:['¿Qué escena te hizo sonreír?','¿Qué canción me dedicarías tú?','¿Qué te gusta de nosotros?','¿Cuál sería tu plan para un día juntos?','¿Qué me dirías si estuviera a tu lado?'],
 carta:r=>'Alfonso,\n\nMientras elegía estas fotos, volví varias veces a la que salimos juntos. Me gusta imaginar que puedo estirar un poquito la orilla de la foto y volver a poner mi cara junto a la tuya.\n\nGracias por tomarte este rato para escuchar lo que a veces me cuesta decir. También quiero guardar tus palabras. Sobre todo este plan que acabas de escribir…\n\n«'+r[3]+'»\n\nOjalá un día podamos leerlo otra vez y decir que ya lo hicimos. Por ahora te dejo un pedacito de nosotros en video.\n\nTe amo.\n\nCon todo mi cariño,\nDey'},
 creditos:[['Protagonista','Alfonso'],['Con todo mi cariño','Dey'],...media.canciones.map(c=>['Banda sonora',c]),['','Gracias por quedarte hasta el final.']],
 postCreditos:{imagen:poster(74),etiqueta:'DESPUÉS DE LOS CRÉDITOS',texto:'Alfonso, me quedó un deseo por pedir.',anuncio:'Otra foto juntos',subtitulo:'Esta vez, con espacio para un beso.',sorpresa:'Vale por ese abrazo de un minuto. Puedes pedirlo cuando quieras.'}}
})()

