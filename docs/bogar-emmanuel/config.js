window.TDN = (() => {
 const f = n => 'assets/fotos/'+n+'.webp'+(n===15?'?v=0bc484c':'');
 const tracks = ['assets/audio/eros.mp3?v=0bc484c',...['temporada-0','until-i-found-you','a-thousand-years'].map(n=>'../comun/medios/audio/'+n+'.mp3')];
 const songs = ['Por Ti Me Casaré — Eros Ramazzotti',"Can’t Help Falling in Love — Elvis Presley",'Until I Found You — Stephen Sanchez','A Thousand Years — Christina Perri'];
 const creditos = [['Para','Bogar Emmanuel'],['Con todo mi amor','Yo'],['Banda sonora',songs.join(' · ')],['Imágenes de apoyo','Mixkit y Pexels'],['','Que nos queden muchas fotos por tomar.']];
 function ep(titulo,descripcion,m,ids,lines){
   return {titulo,descripcion,imagen:f(ids.find(i=>i<100)),musica:tracks[m],duracion:6+ids.length*9,
     escenas:ids.map((n,i)=>({img:n<100?f(n):'assets/video/'+n+'.mp4',poster:n>100?'assets/fotos/'+n+'.jpg':'',texto:lines[i].split('|')}))};
 }
 const caps=[
 ep('El sí que te daría hoy','Una foto de boda y todo lo que volvería a elegir contigo.',0,[5,18,4664,28,1],[
 'Bogar Emmanuel, mira esa foto de nuestra boda.|Me encantaría poder asomarme un segundo a ese día.',
 'Me acercaría a los dos para decirles bajito…|Guarden también fotos de los días comunes.',
 'Porque un día va a caer la tarde|y van a querer recordar hasta el silencio de estar juntos.',
 'Me encanta vernos así de cerca.|Todavía me dan ganas de acercarme un poquito más.',
 'Si hoy volvieras a preguntarme, Bogar,|te diría que sí antes de que terminaras la pregunta.']),
 ep('En tus brazos','La espera, unas manos diminutas y el cariño que cabe en un abrazo.',3,[24,21,23,20,19],[
 'Miro esa pancita y pienso en todo lo que cabía ahí.|Hasta nuestros sueños parecían chiquitos a su lado.',
 'Y luego estás tú, a la altura de un beso.|Qué manera tan bonita de decir aquí estoy.',
 'Me gusta guardar esta imagen de la espera.|Hay tanta ternura en cómo me rodeas.',
 'Qué pequeñita se ve una vida cuando acaba de llegar.|Y qué grande se vuelve todo lo que sentimos.',
 'Bogar, verte con ese bebé en brazos me conmueve.|Gracias por esa ternura que también es parte de ti.']),
 ep('Nos faltan manos','Una carta de amor a la familia que aparece en nuestro álbum.',1,[22,11,7,9,16],[
 'Antes de mirar a la cámara, mira cuántos brazos hay aquí.|Quisiera quedarme un ratito en medio de ese abrazo.',
 'A veces pienso en lo que hay detrás de una foto.|Alguien llama a todos y alguien más estira el brazo.',
 'Luego toca hacernos un poquito de espacio.|Qué suerte tener a quién hacerle lugar.',
 'Hasta las fotos guardadas en el teléfono son un tesoro.|Me recuerdan cuánta vida compartimos.',
 'Y aquí estamos, todos de verde.|Gracias, mi amor, por esta familia que tanto quiero.']),
 ep('Un lugar junto al mar','Una invitación a volver a la orilla y dejar el reloj en casa.',2,[44495,27,13,10,17],[
 '¿Y si un día dejamos el reloj en casa?|Me gustaría caminar contigo hasta que baje el sol.',
 'Tú, yo y ese azul detrás de nosotros.|Esta foto me da ganas de volver al mar.',
 'Quiero más días de agua y pelo mojado.|De esos en que nadie se acuerda de la hora.',
 'Y cuando llegue la tarde, quiero buscar una sombra,|sentarme a tu lado y preguntarte qué se te antoja.',
 'Ese es mi plan favorito, Bogar.|Estar contigo y decidir lo demás sobre la marcha.']),
 ep('Dos pares de lentes','El gusto de seguir descubriendo cosas juntos.',2,[3,12,8,4],[
 'Dos pares de lentes y un cielo enorme.|Me da risa pensar que hasta para posar hacemos equipo.',
 'Aquí cuesta trabajo decidir a quién mirar.|¡Hasta el dinosaurio quiso salir con nosotros!',
 'Ojalá nunca se nos acabe la curiosidad.|Siempre queda algo por ver a la vuelta de la esquina.',
 'Y si encontramos otro puente como este,|prométeme que vamos a cruzarlo de la mano.']),
 ep('Luces de diciembre','Lo que pediría para nosotros bajo las luces del árbol.',3,[2,15,29,6],[
 'Hay fotos que casi se pueden escuchar.|Esta me suena a muchas voces hablando a la vez.',
 'Entre tantos adornos, yo me quedo con esto.|Tú y yo en el piso, vestidos igual.',
 'Si cada una de esas luces fuera un deseo,|gastaría unas cuantas en pedir más tiempo a solas contigo.',
 'Para poder mirarte así, sin prisa.|Y decirte gracias por compartir tu vida conmigo.']),
 ep('Una foto pendiente','Cinco deseos para las páginas que todavía nos quedan.',0,[14,30,26,25,31],[
 'Quiero seguir guardando fotos de los dos,|incluso las que tomemos en un día cualquiera.',
 'Quiero hacerte una pregunta cada vez que tengamos un rato.|¿Qué sueño tuyo podemos empezar a cumplir?',
 'También quiero que hagamos espacio para los míos.|Me ilusiona que podamos ayudarnos a crecer.',
 'Y algún día quiero otra foto así, con mi cabeza en tu hombro.|Aunque para entonces tengamos el pelo blanco.',
 'Bogar Emmanuel, esa foto nos queda pendiente.|Te amo. ¿La tomamos juntos?'])
 ];
 const temporadas=[5,23,16,27,15].map((cover,i)=>{
   const episodios=i===4?caps.slice(4):[caps[i]], first=episodios[0];
   return {num:i+1,tipo:i===4?'serie':'pelicula',titulo:i===4?'Nos queda tanto':first.titulo,
    sinopsis:i===4?'Tres episodios sobre la curiosidad, la Navidad y una foto que quiero tomar contigo cuando seamos mayores.':first.descripcion,
    imagen:f(cover),anio:new Date().getFullYear(),episodios,musica:first.musica,cancion:episodios.map(e=>songs[tracks.indexOf(e.musica)]).join(' · '),creditos:creditos.slice(0,1)};
 });
 return {
 pareja:{nombreA:'Yo',nombreB:'Bogar Emmanuel',apodo:'Bogar',apodos:['Bogar'],viajes:[]},
 fotos:{hero:f(15),perfilB:f(19),perfilPareja:f(18),t0:f(15),t1:f(27),t2:f(4),t3:f(12),t4:f(16),t5:f(5),final:f(25),postCreditos:f(6)},
 media:{intro:'../comun/medios/audio/intro.mp3',temporadas:tracks,temaPrincipal:0,entradas:{'eros.mp3':155.4,'temporada-0.mp3':112,'until-i-found-you.mp3':36.2,'a-thousand-years.mp3':224},videoFinal:'assets/video/final.mp4?v=0bc484c'},
 acceso:{demo:false,password:'bogar',pistaPassword:'Tu primer nombre en minúsculas',estreno:''},
 notificacion:{whatsapp:'527821047818'},
 sitio:{url:'https://streaming-us-5.rotfstudio.com/bogar-emmanuel/',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Amor y familia',heroTag:'PARA BOGAR',heroTop:'Nuestro capítulo',estrenoTexto:'4 películas y una serie para Bogar Emmanuel',sinopsis:'De nuestra foto de boda a las luces de diciembre. Bogar Emmanuel, en este álbum hay un sí que volvería a darte y una foto que aún nos falta tomar.',generos:['Romance','Familia'],filaRecomendada:caps[0].titulo},
 temporadas,arcades:['memory'],extras:[{titulo:'La foto que enmarcaría',img:f(16),texto:'Pondría esta foto donde podamos verla al salir de casa. Me gusta recordar por quiénes vale la pena volver.'}],
 final:{titulo:'Ahora te toca a ti',imagen:f(25),sinopsis:'Dime qué guardarías de nuestro álbum y qué te gustaría vivir conmigo.',preguntas:['¿En qué foto te quedarías un rato más?','¿Qué te gustaría que hiciéramos juntos pronto?','¿Qué sueño quieres que cuidemos entre los dos?'],carta:r=>`Bogar Emmanuel, mi amor,

Me quedé mirando nuestra foto de boda. Quisiera contarles a esos dos que un día tendrían tantas fotos por guardar que costaría trabajo escoger unas cuantas.

Gracias por los abrazos, por nuestra familia y por hacerme un lugar en tu vida. Me encanta que en unas fotos estemos de gala y en otras con el pelo mojado. En todas encuentro el mismo lugar donde quiero estar, cerquita de ti.

Quiero guardar tus palabras aquí, junto a las mías.

«${r[2]}»

Hagamos tiempo para hablar de ese sueño. Me gustaría que el primer paso fuera tan sencillo como sentarnos juntos esta noche y escucharnos.

Te amo, Bogar. Te volvería a elegir.`},
 creditos,postCreditos:{imagen:f(6),etiqueta:'UNA ÚLTIMA ESCENA',texto:'Bogar, ¿me regalas un abrazo?',anuncio:'Continuará',subtitulo:'En la próxima foto de los dos.',sorpresa:'Te amo.'}
 };
})();
