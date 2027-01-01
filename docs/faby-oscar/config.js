window.TDN=(()=>{
const foto=i=>'assets/'+i+'.webp', comun='../comun/medios/';
const pareja={nombreA:'Faby',nombreB:'Oscar',apodo:'mi amor',ciudad:'',viajes:[]};
const fotos={hero:'assets/hero.webp',perfilB:foto(4),perfilPareja:foto(2),puzzle:foto(10),puzzle2:foto(17),final:foto(18),postCreditos:foto(5)};
const media={
 intro:comun+'audio/intro.mp3',videoFinal:'assets/final.mp4',temaPrincipal:0,
 temporadas:['assets/nuestra.mp3','assets/cita.mp3',...[0,1,2,5,6,7].map(n=>'assets/'+n+'.mp3')],
 canciones:['Oscar, mi amor · Nuestra canción','Primera cita — Carín León',"Can’t Help Falling in Love — Elvis Presley",'Just the Way You Are — Bruno Mars','Your Song — Rita Ora','You & I — One Direction','you! — LANY','Lover — Taylor Swift'],
 entradas:{}
};
const acceso={demo:false,password:'oscar',pistaPassword:'Tu nombre en minúsculas',estreno:''};
const sitio={url:'https://streaming-us-5.rotfstudio.com/faby-oscar/',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Romance familiar',heroTag:'PARA OSCAR',heroTop:'Una historia de Faby',sinopsis:'Tres meses de mensajes y un 10 de mayo. Oscar, ¿te imaginabas todo esto cuando llegaste en tu moto? Quédate hasta el final, amor.',estrenoTexto:'8 películas y 2 series para Oscar',generos:['Romance','Familia','Historia real'],filaRecomendada:'El 10 de mayo'};
const lista=[
['Del otro lado',0,0,[51122,3,0],'Antes de escuchar tu moto, aprendí a esperarte en una pantalla.',
'Tres meses escribiéndonos.|¿Te acuerdas de cómo empezó todo, Oscar?|Yo miraba la pantalla y pensaba…|¿cómo será tenerlo aquí enfrente?|Ahora te tengo a mi lado.|Y todavía me da gusto ver tu nombre en mi teléfono.'],
['El 10 de mayo',6,1,[28,4,6],'En el Joker, por fin iba a conocer al hombre de los mensajes.',
'Ahí estaba yo, esperándote en el Joker.|Con tantas cosas que quería decirte.|Y entonces llegaste en tu moto.|Se me olvidó todo lo que había ensayado.|Me gustaste desde que te vi.|Y antes de despedirnos ya quería volver a verte.'],
['Una noche más',17,2,[4991,9,17],'Empezaste a quedarte en mi casa y cambió el significado de volver.',
'Me gusta imaginar nuestras mañanas de viejitos.|Tú y yo, con todo el tiempo del mundo.|Al principio te quedabas algunas noches.|Luego empecé a extrañarte las que faltabas.|Qué bonito que un día decidimos juntos…|Vamos a compartir la vida.'],
['Tu manera de querer',10,3,[21,13,10],'Una carta para el hombre atento y cariñoso que conozco de cerca.',
'Me gusta mirarte cuando no te das cuenta.|Pienso en todo lo que admiro de ti.|Gracias por ser tan atento conmigo.|Por hacerme sentir querida en un día cualquiera.|Y cuando te ríes así, amor…|se me antoja darte otro beso.'],
['Entre tantas voces',5,5,[32,11,5],'Hubo quienes miraron los años que nos separan. Nosotros miramos lo que queríamos juntos.',
'Costó que entendieran lo nuestro.|La diferencia de edad pesaba en otras voces.|A veces dolía escucharlas.|Gracias por escucharme a mí también.|Cuando me tomas la mano recuerdo algo.|La decisión siempre fue de los dos.'],
['Ana Paula',23,0,[25,27,23],'Un nombre que cambió para siempre la manera de decir nosotros.',
'Oscar, mira qué chiquita.|Todavía me asombra que seamos sus papás.|Quiero guardar hasta el modo en que duerme.|Un día le voy a enseñar estas fotos.|Y cuando pregunte por nuestra historia…|voy a empezar por aquel muchacho de la moto.'],
['Bailamos en casa',18,4,['vinilo',12,18],'Tengo una cita pendiente contigo. La pista de baile puede ser la sala.',
'Pon una canción que te guste.|Esta vez te invito yo.|A veces quiero volver a esos nervios de la primera cita.|Y otras, quedarme aquí pegadita a ti.|Cuando termine la música, amor…|¿me concedes otra?'],
['La vida que sueño',2,0,[36,24,2],'Si pudiera ver un minuto del futuro, elegiría un día cualquiera contigo.',
'Me gustaría conocer lugares nuevos de tu mano.|Y que nos siga dando gusto volver a casa.|Quiero ver crecer a nuestra niña.|Escuchar los planes que un día nos cuente.|Y al final de cada día, Oscar…|quiero poder preguntarte cómo te fue.'],
['Antes de verte',15,1,[34,15,16],'Tres meses caben en un instante cuando por fin tienes a alguien cerca.',
'Si pudiera mandarme un mensaje al pasado…|se lo escribiría a la Faby que esperaba conocerte.|Le diría que respire, que disfrute ese día.|Que mire bien esos ojos.|Porque va a querer recordar por mucho tiempo|la primera vez que los tuvo tan cerquita.'],
['Un lugar en la mesa',22,6,[37,22,'cotidiano'],'Un mes con tu mamá y el cariño de quienes nos hicieron espacio.',
'También quiero darle las gracias a tu familia.|Por abrirme un lugar junto a ti.|Pienso en aquel mes con tu mamá.|Cuánto aprendimos entonces, amor.|Ojalá en nuestra mesa siempre haya espacio|para quien necesite sentirse en casa.'],
['A nuestro paso',8,0,[33,8,7],'Poco a poco mi familia empezó a entender nuestra elección.',
'Hay caminos que llevan tiempo.|Mi familia también necesitó el suyo.|Poco a poco fueron viendo lo que yo veía.|Un hombre leal con quien podía contar.|Y yo quiero que sepas algo, Oscar.|Tú también puedes descansar en mí.'],
['Cuando pese el día',20,7,[38,20,1],'Una promesa para las noches en que cueste encontrar las palabras.',
'Si algún día llegas cansado de todo…|quiero saber acompañarte sin apurarte.|Si quieres hablar, te escucho.|Si quieres silencio, me siento contigo.|A mí también me toca cuidarte.|Déjame ser ese lugar seguro para ti.'],
['Para cuando seas grande',30,0,[26,31,30],'Una pequeña cápsula del tiempo para nuestra hija.',
'Ana Paula, si un día ves esto…|mira lo pequeñita que eras.|Tu papá y yo seguimos aprendiendo.|Queremos que crezcas viendo cómo nos respetamos.|Y que jamás tengas duda, hija…|qué alegría tan grande ha sido recibirte.'],
['Ahora me toca a mí',19,0,[35,29,19],'Oscar, esta vez tengo los mismos nervios que en el Joker. Hay algo que quiero preguntarte.',
'Vuelvo a sentir aquel cosquilleo del 10 de mayo.|Pero hoy sé muy bien qué quiero decir.|Amo la familia que formamos.|Quiero seguir aprendiendo a ser tu compañera.|Oscar, quiero ser tu esposa.|¿Te quieres casar conmigo?']
];
const eps=lista.map(([titulo,id,k,imgs,descripcion,guion])=>{
 const lines=guion.split('|');
 return {titulo,imagen:foto(id),musica:media.temporadas[k],cancion:media.canciones[k],duracion:39,descripcion,
 escenas:imgs.map((n,i)=>({...(typeof n==='string'?{img:comun+'video/'+n+'.mp4',poster:comun+'fotos/escenas/s'+(n==='vinilo'?25:22)+'.webp'}:n>100?{img:'assets/'+n+'.mp4',poster:foto(n)}:{img:foto(n)}),texto:lines.slice(i*2,i*2+2)}))};
});
const temporadas=Array.from({length:10},(_,num)=>{
 const peli=num<8, episodios=peli?[eps[num]]:eps.slice(num===8?8:11,num===8?11:14), e=episodios[0];
 if(peli)fotos['t'+num]=e.imagen;
 return {num,tipo:peli?'pelicula':'serie',titulo:peli?e.titulo:num===8?'Lo que nos unió':'Tres promesas',anio:'Original',clasificacion:'TP',imagen:e.imagen,musica:e.musica,cancion:peli?e.cancion:[...new Set(episodios.map(x=>x.cancion))].join(' · '),top10:[0,1,5,9].includes(num),sinopsis:peli?e.descripcion:num===8?'De los primeros mensajes al cariño de nuestras familias. Tres recuerdos que quiero guardar.':'Una promesa para ti, otra para Ana Paula y una pregunta que guardé hasta el último capítulo.',creditos:[['Para','Oscar'],['Con amor','Faby']],episodios};
});
const final={titulo:'Una pregunta para ti',imagen:fotos.final,sinopsis:'Oscar, tengo una carta y una última escena para ti. Cuéntame primero qué te gustaría que vivamos juntos.',preguntas:['¿Qué recuerdas de aquel 10 de mayo?','¿Qué sueño te gustaría que cumpliéramos juntos?'],carta:r=>`Oscar, mi amor:

Me hiciste volver al Joker con tus palabras. «${r[0]}»

Ese día yo solo quería volver a verte. Hoy quiero que nos hagamos viejitos juntos. Quiero que Ana Paula nos vea reír, pedirnos perdón y volver a tomarnos de la mano.

Me guardo este sueño tuyo para que lo platiquemos despacito. «${r[1]}»

Gracias por cuidarme y por respetar mi voz, incluso cuando había tantas opiniones alrededor. Hoy me toca a mí dar el primer paso.

Oscar, ¿te quieres casar conmigo?

Te amo,
Faby`};
return {pareja,fotos,media,acceso,sitio,temporadas,final,notificacion:{whatsapp:'526391222967'},arcades:['memory','puzzle','sopa'],
extras:[{titulo:'La foto que soñé',img:foto(19),texto:'Así me imagino a tu lado, Oscar. De blanco y con los ojos puestos en ti.'},{titulo:'Nuestra canción',img:foto(5),texto:'Cuando escuches tu nombre, apriétame la mano. Quiero recordar este momento.'}],
creditos:[['Para','Oscar'],['Con todo mi amor','Faby'],['Nuestra alegría','Ana Paula'],['Primera cita','El Joker · 10 de mayo'],['Nuestra canción','Oscar, mi amor'],['Gracias','A quienes nos abrieron las puertas de su casa']],
postCreditos:{imagen:fotos.postCreditos,etiqueta:'Solo para ti',texto:'Oscar, esta parte la escribimos juntos.',anuncio:'Tú y yo',subtitulo:'Con todo mi amor, Faby',sorpresa:'¿Te quieres casar conmigo?'}};
})();
