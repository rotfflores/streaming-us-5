window.TDN = (() => {
 const foto = n => 'assets/fotos/'+n+'.webp';
 const video = n => 'assets/video/'+n+'.mp4';
 const temas = ['ojitos.mp3','tengo.m4a','tema.mp3'].map(x=>'assets/audio/'+x);
 const nombres = ['Ojitos Míos','Desde Que Te Tengo','Una canción para ti'];
 const episodio = (titulo,descripcion,m,portada,guion) => ({
   titulo,descripcion,imagen:foto(portada),musica:temas[m],cancion:nombres[m],duracion:6+guion.length*8,
   escenas:guion.map(([n,...texto])=>typeof n==='string' && n.startsWith('v:') ?
    {img:video(n.slice(2)),poster:foto(({1:'v1',2:'v2',playa:'mar',atardecer:'sol'})[n.slice(2)]),texto} : {img:foto(n),texto})
 });
 const pelicula = (...args) => {
   const ep=episodio(...args);
   return {tipo:'pelicula',titulo:ep.titulo,sinopsis:ep.descripcion,imagen:ep.imagen,musica:ep.musica,cancion:ep.cancion,episodios:[ep]};
 };
 const temporadas = [
 pelicula('Justo antes de la foto','Lo que me pasa cuando te acercas para caber en el encuadre.',0,7,[
 [1,'OJITOS, mira bien esta foto.','¿Sabes qué parte me gusta más?'],
 [5,'Ese segundo en que acercas la cara a la mía.'],
 [6,'Todavía no hemos sonreído para la cámara','y yo ya tengo ganas de reírme.'],
 [7,'Luego me rodeas con los brazos y se me olvida posar.'],
 [13,'Si pudiera guardar algo más que la foto,','guardaría lo que se siente estar ahí.']]),
 pelicula('Un corazón en la muñeca','Hay mil maneras de decir «aquí estoy». Estas son algunas de mis favoritas.',1,9,[
 [8,'Dos muñecas juntas. Un corazón dibujado.','Me encanta lo mucho que cabe en esa foto.'],
 [3,'A veces quiero contarte todo lo que me pasa.'],
 ['t5','Otras veces solo quiero escuchar la lluvia a tu lado.'],
 [4,'Gracias por hacerme sentir que puedo hacer las dos cosas.'],
 [9,'Y cuando seas tú quien necesite compañía,','quiero que sepas que aquí estoy.']]),
 pelicula('Que quepamos todos','Una cámara a brazo extendido y el reto de que nadie se quede fuera.',2,22,[
 [14,'Hay abrazos que ocupan casi toda la pantalla.'],
 [18,'Besos que llegan justo a tiempo para la foto.'],
 [15,'Y caras que me hacen reír cada vez que las vuelvo a ver.'],
 [22,'Me gusta cuando se llena el encuadre','y alguien todavía encuentra un huequito.'],
 [29,'Gracias por compartir conmigo toda esta alegría.']]),
 pelicula('El paso más corto','Entre llantas, agua y risas, una pequeña aventura para volver a ver.',0,27,[
 [25,'Hay días en los que la aventura cabe en un charco.'],
 [28,'Primero hay que calcular la distancia.'],
 ['v:1','Luego viene la parte difícil.','Dar el paso sin acabar en el agua.'],
 [27,'Me quedo con las manos que se acercan para ayudar.'],
 ['v:2','Así me gustaría ir contigo.','A tu ritmo, con la mano al alcance.'],
 [26,'Y si el camino se alarga, mejor.','Tenemos más tiempo para platicar.']]),
 {tipo:'serie',titulo:'Lo que quiero contigo',imagen:foto(21),sinopsis:'Tres deseos para los días que vienen. Una tarde cualquiera, una pausa y una cita junto al mar.',musica:temas[1],cancion:'Tres canciones para OJITOS',episodios:[
 episodio('La lista del súper','Un plan sencillo que me hace ilusión.',1,23,[
 [33,'Si me preguntas qué quiero hacer contigo,','puede que te sorprenda mi respuesta.'],
 [23,'Quiero salir a hacer las compras sin prisa.'],
 [31,'Elegir algo rico, brindar con lo que haya,'],
 [24,'volver a casa con una bolsa de cosas que ni estaban en la lista'],
 [32,'y acabar diciendo que fue una tarde preciosa.']]),
 episodio('Cinco minutos más','Mi deseo para cuando el día vaya demasiado rápido.',2,30,[
 [10,'A veces siento que el día se nos escapa.'],
 [16,'Me gustaría tener un botón de pausa para estos momentos.'],
 [20,'Para cuando nos da por hacer caras,'],
 [19,'para cuando un beso nos agarra por sorpresa,'],
 [30,'para decirte bajito que me quiero quedar cinco minutos más.']]),
 episodio('Una cita pendiente','Una invitación para ti, con la fecha en blanco.',0,2,[
 [2,'OJITOS, tengo una idea para nuestra próxima foto.'],
 ['hero','Me gustaría que el fondo fuera el mar.'],
 ['v:playa','Que caminemos hasta cansarnos','y que tú elijas dónde sentarnos.'],
 ['v:atardecer','Que se nos haga de noche hablando de lo que soñamos.'],
 [21,'Tengo una sola duda.','¿Qué canción ponemos de camino?']])
 ]}];
 temporadas.forEach((s,i)=>Object.assign(s,{num:i+1,anio:2026,top10:i===0,creditos:[['Dedicada a','OJITOS'],['Fotografía','Nuestro álbum']]}));
 return {
 pareja:{nombreB:'OJITOS',nombreA:'Con cariño',apodo:'OJITOS',ciudad:'Nuestro rincón',viajes:[]},
 fotos:{hero:foto(13),perfilB:foto(2),perfilPareja:foto(7),t0:foto(1),t1:foto(8),t2:foto(22),t3:foto(9),t4:foto(26),t5:foto(30),final:foto(5),postCreditos:foto(6)},
 media:{intro:'',temporadas:temas,canciones:nombres,temaPrincipal:0,entradas:{'ojitos.mp3':93.6,'tengo.m4a':54.6,'tema.mp3':150.3},videoFinal:video('final')},
 acceso:{demo:false,password:'ojitos',pistaPassword:'El apodo al que va dedicado este regalo',estreno:''},
 notificacion:{whatsapp:'529991367151'},
 sitio:{url:'https://streaming-us-5.rotfstudio.com/ojitos/',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Cariño y aventuras al aire libre',heroTag:'PARA OJITOS',heroTop:'Mi historia favorita',sinopsis:'OJITOS, entre todas estas fotos hay algo que la cámara no pudo guardar. Te lo cuento en cuatro películas y una serie de tres episodios.',estrenoTexto:'4 películas y 1 serie para OJITOS',generos:['Romance','Recuerdos'],filaRecomendada:temporadas[0].titulo},
 temporadas,arcades:['memory'],
 extras:[{titulo:'A un paso',img:foto('v1'),texto:'Quise guardar los dos videos completos para que puedas volver a ver cada paso sobre las llantas.'},{titulo:'Al otro lado',img:foto('v2'),texto:'Me encanta que alguien haya pensado en sacar el teléfono para guardar este ratito.'}],
 final:{titulo:'Ahora te escucho',imagen:foto(5),sinopsis:'Cuéntame qué te gustaría guardar de todo esto. Después te esperan una carta y los dos videos.',preguntas:['¿Qué foto te hizo sonreír y por qué?','¿Qué plan te gustaría que hiciéramos pronto?','¿Qué canción elegirías para nuestra próxima aventura?'],
 carta:()=>`OJITOS,

Al juntar estas fotos me pasó algo curioso. Quería elegir una favorita y acabé cambiando de opinión a cada rato. Primero fue la del abrazo. Luego la de las muñecas juntas. Y después esa en la que apenas cabemos y aun así hay sitio para una sonrisa más.

Gracias por acercarte así, por las risas y por la calma que siento cuando estás cerca. Me hace ilusión pensar en las fotos que todavía nos faltan. Sobre todo en todo lo que va a pasar justo antes de tomarlas.

Ojalá la próxima vez que me veas guardar el teléfono recuerdes esta carta. Seguramente voy a estar pensando en lo mucho que te quiero.`},
 creditos:[['Para','OJITOS'],['Con música de','Las tres canciones de este regalo'],['Mi escena favorita','Ese abrazo antes de la foto'],['Gracias','Por dejarme compartir estos momentos contigo']],
 postCreditos:{imagen:foto(6),etiqueta:'DESPUÉS DE LOS CRÉDITOS',texto:'OJITOS, ¿me guardas un ratito?',anuncio:'La próxima foto',subtitulo:'Tú eliges dónde.',sorpresa:'Yo llevo la cámara.'}
 };
})();
