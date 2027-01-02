window.TDN = (() => {
 const foto = n => 'assets/fotos/'+n+'.webp';
 const comun = '../comun/medios/';
 const tracks = ['assets/audio/eres.mp3',...['temporada-0','a-thousand-years','until-i-found-you'].map(x=>comun+'audio/'+x+'.mp3')];
 const canciones = ['Eres — Café Tacvba',"Can’t Help Falling in Love — Elvis Presley",'A Thousand Years — Christina Perri','Until I Found You — Stephen Sanchez'];
 const media = {intro:comun+'audio/intro.mp3',temporadas:tracks,canciones,temaPrincipal:0,
 entradas:{'eres.mp3':183,'temporada-0.mp3':100,'a-thousand-years.mp3':145,'until-i-found-you.mp3':36.2},videoFinal:'assets/video/final.mp4'};
 const fotos={hero:foto(21),perfilB:foto(1),perfilPareja:foto(11),final:foto(22),postCreditos:foto(26)};
 [21,4,6,18,13,3].forEach((n,i)=>fotos['t'+i]=foto(n));
 function episodio(titulo,descripcion,filas){
  return {titulo,descripcion,duracion:6+filas.length*12,escenas:filas.map(([n,...texto])=>({
    ...(n==='noche'?{img:'assets/video/noche.mp4',poster:foto(n)}:n==='disco'?{img:comun+'video/vinilo.mp4',poster:foto('disco')}:{img:foto(n)}),texto
  }))};
 }
 const peliculas=[
 episodio('Qué bonito coincidir','Hay algo que me pasa cuando te veo y hoy quiero contártelo.',[
 [21,'Luis, me encanta coincidir contigo.','A veces ya estoy sonriendo antes de saludarte.'],
 [2,'Y mientras pienso en cómo explicarte por qué…','se me ocurre algo muy sencillo.'],
 [11,'Me gusta mucho cómo eres.','Y me gusta cómo me siento cuando estás cerca.'],
 ['disco','Por eso elegí esta canción para ti.','Ahora, cuando escuches «Eres», ya sabes en quién estaba pensando.']]),
 episodio('Así como eres','Un retrato tuyo en esos ratitos en que haces lo de todos los días.',[
 [4,'Si pudiera escoger una escena tuya,','escogería una en la que ni siquiera miras a la cámara.'],
 [7,'Una en la que estás en lo tuyo','y yo puedo verte un momento sin interrumpirte.'],
 [1,'Me gusta eso que transmites sin proponértelo.','Hasta me dan ganas de sentarme ahí y contarte mi día.']]),
 episodio('Cinco minutos más','Mi parte favorita de una plática es cuando ya nos íbamos a despedir y sale otro tema.',[
 [27,'¿Sabes qué me gustaría?','Un café contigo y tiempo de sobra para platicar.'],
 [3,'Empezar por el típico «¿cómo te fue?»','y acabar hablando de algo que nada tenía que ver.'],
 [6,'Y cuando se haga tarde, que uno de los dos diga…','«Espera, se me olvidó contarte algo».']]),
 episodio('Lo que me llevo','Gracias por esos momentos que parecen pequeños hasta que vuelvo a pensarlos.',[
 [18,'A veces miro una foto y me quedo ahí un rato.','Primero veo a todos los que salen.'],
 [8,'Después, casi sin darme cuenta, te busco a ti.','Me gusta encontrarte entre tantas caras.'],
 [23,'Gracias por los ratitos que compartes conmigo, Luis.','Para mí significan muchísimo.']])
 ];
 const serie=[
 episodio('Cuando ya me fui','Lo que se queda conmigo después de verte.',[
 [13,'Hay una parte de coincidir contigo que tú no ves.','Pasa después, cuando ya me fui.'],
 [9,'Me acuerdo de algún pedacito de la plática','y me vuelve a dar risa exactamente lo mismo.'],
 ['noche','A lo mejor tú ya estás pensando en otra cosa.','Yo sigo disfrutando ese ratito contigo.']]),
 episodio('Un cariño muy bonito','Hay palabras que me salen mejor por escrito.',[
 [15,'Te quería decir algo y se me hizo más fácil escribirlo.','Así puedo tomarme mi tiempo.'],
 [20,'Me importas, Luis.','Mucho más de lo que a veces alcanzo a expresar.'],
 [12,'Te tengo un cariño muy bonito.','Y me hacía ilusión que hoy lo supieras.']]),
 episodio('La próxima vez','Un deseo sencillo para cuando volvamos a coincidir.',[
 [26,'No sé qué nos depare el tiempo.','Pero sí sé qué me gustaría para la próxima vez que te vea.'],
 [25,'Preguntarte qué te hace ilusión últimamente.','Escucharte sin estar pendiente de la hora.'],
 [22,'Y esta vez sí decírtelo en persona…','Me encanta tenerte presente en mi vida. ❤️']])
 ];
 const temporadas=[...peliculas.map(p=>[p]),serie].map((episodios,num)=>({
 num,tipo:num===4?'serie':'pelicula',titulo:num===4?'Lo que me faltó decirte':episodios[0].titulo,
 sinopsis:num===4?'Tres cosas que quiero que sepas cuando termine la plática.':episodios[0].descripcion,
 anio:new Date().getFullYear(),clasificacion:'TP',imagen:fotos['t'+num],musica:tracks[num%4],cancion:canciones[num%4],
 creditos:[['Dedicado a','Luis']],episodios,top10:num===0}));
 return {pareja:{nombreB:'Luis',nombreA:'',cancion:'Eres',artista:'Café Tacvba'},media,fotos,temporadas,arcades:['memory'],
 acceso:{demo:false,password:'luis',pistaPassword:'Tu nombre en minúsculas.',estreno:''},
 notificacion:{whatsapp:'526562602517'},
 sitio:{url:'https://streaming-us-5.rotfstudio.com/luis-eres/',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Cariño y buenos recuerdos',heroTag:'PARA LUIS',heroTop:'Nuestro capítulo',sinopsis:'Me encanta verte, platicar contigo y encontrar cualquier pretexto para quedarme cinco minutos más. Luis, esto es lo que a veces me cuesta decirte.',generos:['Romance','Recuerdos'],filaRecomendada:peliculas[0].titulo,estrenoTexto:'4 películas y una serie de 3 episodios para Luis'},
 extras:[{titulo:'Una canción para ti',img:foto(16),texto:'Elegí «Eres», de Café Tacvba, porque me basta escuchar el título para pensar en ti.'},{titulo:'Entre fotos',img:foto(10),texto:'Qué bonito que una sola foto pueda devolverme las ganas de verte.'}],
 final:{titulo:'Ahora te escucho',imagen:fotos.final,sinopsis:'Ya sabes un poco más de lo que siento. Me encantaría conocer tu versión.',
 preguntas:['¿Qué escena te hizo sonreír?','¿Qué ratito juntos recuerdas con más cariño?','¿Qué canción me dedicarías?','¿Qué te gustaría hacer la próxima vez que nos veamos?','¿Qué te gustaría decirme hoy?'],
 carta:r=>'Luis,\n\nQuiero que sepas que eres una persona muy especial para mí.\n\nMe gusta mucho la manera en que eres, lo que transmites y esa forma tan bonita que tienes de hacerme sentir cuando estamos cerca.\n\nMe encanta coincidir contigo, verte, platicar y compartir esos pequeños momentos que, aunque parezcan sencillos, para mí significan muchísimo.\n\nNo sé qué nos depare el tiempo, pero sí sé que te tengo un cariño muy bonito, que me importas más de lo que a veces puedo expresar y que me encanta tenerte presente en mi vida. ❤️\n\nP. D. Me quedo con lo que escribiste para la próxima vez que nos veamos…\n«'+r[3]+'»'},
 creditos:[['Para','Luis'],['Nuestra canción',canciones[0]],['También escuchaste',canciones.slice(1).join(' · ')],['','Gracias por compartir tu tiempo conmigo.']],
 postCreditos:{imagen:fotos.postCreditos,etiqueta:'DESPUÉS DE LOS CRÉDITOS',texto:'Luis, se me olvidó contarte algo…',anuncio:'¿Cinco minutos más?',subtitulo:'Todavía me queda una pregunta.',sorpresa:'¿Cuándo nos tomamos ese café? ☕'}};
})();
