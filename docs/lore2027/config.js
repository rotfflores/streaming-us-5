window.TDN=(()=>{
const foto=n=>'assets/fotos/'+n+'.webp', comun='../comun/medios/';
const fotos={hero:foto(25),perfilB:foto(1),perfilPareja:foto(31),puzzle:foto(17),puzzle2:foto(24),final:foto(29),postCreditos:foto(27)};
[2,6,9,15,17,23,26,31].forEach((n,i)=>fotos['t'+i]=foto(n));
const canciones=['Día tras día · Cheo Andujar','Contigo el 2027 · Andrey Serrano','El mejor beso','Mi princesa · Versión I','Mi princesa · Versión II'];
const media={intro:'',temporadas:canciones.map((_,i)=>'assets/audio/'+i+'.mp3'),canciones,temaPrincipal:1,
 entradas:{},videoFinal:'assets/video/final.mp4'};
const ambiente=(id,texto)=>{
 if(id==='baile')return {img:'assets/video/baile.mp4',poster:foto(id),texto};
 if(id==='sol'||id==='lago')return {img:foto(id),texto};
 if(id.includes('/')){const [v,p]=id.split('/');return {img:comun+'video/'+v+'.mp4',poster:comun+'fotos/escenas/s'+p+'.webp',texto}}
 return {img:comun+'fotos/'+id+'.webp',texto};
};
function episodio(titulo,i,a,b,fondo,guion){
 const l=guion.split('|');
 return {titulo,descripcion:l[0]+' '+l[1],imagen:foto(a),duracion:36,musica:media.temporadas[i],cancion:canciones[i],
 escenas:[{img:foto(a),texto:l.slice(0,2)},ambiente(fondo,l.slice(2,4)),{img:foto(b),texto:l.slice(4)}]};
}
const peliculas=[
 episodio('Antes de aquel beso',2,25,31,'e7-1','En la academia te miraba de reojo.|Cuando tú volteabas, se me olvidaba qué iba a decir.|Tenía tantas ganas de acercarme como miedo de equivocarme.|Y en medio de tanta duda, nos dimos un beso.|Lore, si pudiera volver a ese instante…|Me quedaría un ratito más, así de cerca.'),
 episodio('Una foto más',3,2,7,'t1','Me gusta ver todo lo que cabe en una selfie.|Un sombrero, una sonrisa y hasta la gente que va pasando.|La ciudad sigue con su prisa.|Y nosotros nos detenemos hasta que cabemos todos.|Gracias por levantar el teléfono, mi amor.|Ahora puedo volver a ese segundo cuando quiera.'),
 episodio('Baila conmigo',0,19,20,'baile','Tengo una propuesta para ti, Lore.|Sube un poquito el volumen y dame la mano.|Si me equivoco de vuelta, nos reímos.|Si se acaba la canción, la ponemos otra vez.|Quiero aprenderme tus pasos.|Sobre todo ese que das para acercarte a mí.'),
 episodio('Los lentes oscuros',4,11,14,'sol','El cielo salió azulísimo en estas fotos.|Y aun así me paso el rato mirándote a ti.|Me gusta el sol cuando te enciende el pelo de rojo.|Me gusta más cómo sonríes detrás de tus lentes.|Si me preguntas qué vi aquel día…|Te vi a ti, Lore. Y qué suerte la mía.'),
 episodio('A caballito',3,15,16,'x-locaciones','En una foto estamos todos mirando a la cámara.|En la siguiente ya nos ganó la risa.|Quisiera guardar también el sonido de esos segundos.|Poder darle play cuando el día se ponga pesado.|Gracias por estos ratitos de juego.|Son de los que me hacen bien dos veces, al vivirlos y al volverlos a ver.'),
 episodio('Dos tazas',1,23,30,'cafe/21','Mi amor, ¿sabes qué plan me hace ilusión?|Una mañana contigo sin estar viendo la hora.|Yo preparo el café. Tú eliges la música.|Y mientras se enfría, me cuentas qué soñaste.|Quiero hacerte espacio en mis días así.|Hasta en los martes en los que no pasa nada.'),
 episodio('Tu risa me delata',2,9,18,'vinilo/25','A veces intento ponerme serio contigo.|Me dura hasta que veo que ya te estás riendo.|Hay canciones que me recuerdan a ti desde la primera nota.|Y hay una risa que reconocería entre mil voces.|La tuya, Lore.|Ojalá me toque provocarla muchas veces más.'),
 episodio('Un deseo para 2027',1,28,29,'post-creditos','Si me toca pedir un deseo este año, ya lo tengo.|Quiero que hagamos más planes que empiecen con un “¿vamos?”.|Ir por algo rico, caminar sin rumbo, ver encenderse las luces.|Y al volver, preguntarte qué fue lo que más te gustó.|Mi respuesta seguramente la adivinas.|Haber ido contigo, mi amor.')
];
const series=[
 ['Lo que veo en ti','Tres cosas que quiero agradecerte, desde una tarde al aire libre hasta la tranquilidad de un abrazo.',[
 episodio('Un huequito a tu lado',4,3,5,'e7-2','Cada vez que te acercas para que salgamos juntos en la foto, lo pienso.|Qué bonito es tener un lugar a tu lado.|Hay días en que me cuesta contar lo que siento.|Quiero aprender a decírtelo incluso esos días.|Hoy empiezo por esto, Lore.|Gracias por dejarme ser parte de tu mundo.'),
 episodio('La tarde en el pasto',0,17,22,'lago','Me quedaría aquí, en el pasto, un rato más.|Con el sol en la cara y ustedes tan cerquita.|A veces hago una lista enorme de cosas por hacer.|Y se me olvida apuntar lo que más disfruto.|Gracias por recordarme cuánto vale una tarde libre.|La próxima la quiero apartar para nosotros.'),
 episodio('A un abrazo de ti',3,4,27,'hero','Mira cómo se nos juntan las caras en esta foto.|Casi puedo sentir otra vez el beso en tu mejilla.|Cuando tengas un día difícil, quiero preguntarte qué necesitas.|Y si solo quieres un abrazo, ahí me quedo.|Gracias por la calma que me das, mi amor.|También quiero que la encuentres conmigo.')]],
 ['Planes para dos','Una lista abierta para que tú elijas el destino, la canción y la próxima foto.',[
 episodio('Ventanilla para ti',1,6,13,'vuelo/35','Algún día quiero hacer una maleta contigo.|Te cedo la ventanilla si me dejas recargarme en tu hombro.|¿A dónde iríamos si pudiéramos salir mañana?|Yo llevaría una cámara y espacio para improvisar.|Tú elige el lugar, Lore.|Yo me encargo de que esta vez también salgas en todas las fotos.'),
 episodio('Descalzos',0,10,12,'playa/36','Quiero invitarte a caminar junto al mar.|De esas caminatas que acaban con los zapatos en la mano.|Podríamos escribir nuestros deseos en la arena.|Y escoger uno para empezar a cumplirlo al volver.|El mío es aprender a escucharte mejor.|Hasta cuando me cuentes algo que te dé miedo intentar.'),
 episodio('La próxima foto',4,24,26,'puzzle','Para la próxima foto tengo una idea.|Esta vez sostengo yo el teléfono.|Tú piensa en algo que quieras que vivamos juntos.|Yo voy a hacer lo mismo y contamos hasta tres.|Si salimos riéndonos, esa es la buena.|Te amo, Lore. ¿Qué se te ocurrió?')]]
];
const temporadas=[...peliculas.map(e=>[e.titulo,e.descripcion,[e]]),...series].map(([titulo,sinopsis,episodios],i)=>{
 const e=episodios[0];return {num:i+1,tipo:i<8?'pelicula':'serie',titulo,sinopsis,anio:2027,imagen:e.imagen,episodios,musica:e.musica,cancion:i<8?e.cancion:episodios.map(x=>x.cancion).join(' · '),creditos:[['Protagonista','Lore'],['Dedicada a','Mi amor']]};
});
return {pareja:{nombreA:'Tu amor',nombreB:'Lore',apodo:'Mi amor',apodos:['Mi amor'],anioInicio:2027},fotos,media,temporadas,arcades:['memory','puzzle','racha'],
 acceso:{demo:false,password:'lore',pistaPassword:'Tu nombre corto, en minúsculas.',estreno:''},notificacion:{whatsapp:'525662791327'},
 sitio:{url:'https://streaming-us-5.rotfstudio.com/lore2027/',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Amor y recuerdos',heroTag:'ESTRENO',heroTop:'Hecho para Lore',estrenoTexto:'8 películas y 2 series para Lore',sinopsis:'Lore, desde los nervios en la academia hasta aquel beso. Cinco canciones para contarte lo que siento por ti.',generos:['Romance','Recuerdos','Música'],filaRecomendada:peliculas[0].titulo},
 extras:[{img:foto(8),titulo:'Fuera de cuadro',texto:'Tanta gente alrededor y yo buscando tu cara en la pantalla.'},{img:foto(21),titulo:'Otra toma',texto:'Me quedo con esta. Casi se oye la carcajada.'},{img:foto(1),titulo:'La protagonista',texto:'Lore, me encanta esa manera tuya de mirar por encima de los lentes.'}],
 final:{titulo:'Una carta para Lore',imagen:foto(29),sinopsis:'Mi amor, quiero guardar también tu versión de esta historia.',preguntas:['¿Qué foto te hizo sonreír?','¿Qué canción quieres bailar conmigo?','¿Qué momento repetirías?','¿Cuál será nuestro próximo plan?'],
 carta:r=>`Lore, mi amor,\n\nAl vernos otra vez en estas fotos pensé en todo lo que me habría gustado decirte en la academia. Me daban nervios hasta tus miradas. Ahora me hace sonreír que aquel beso que tanto dudamos se haya vuelto uno de mis recuerdos favoritos.\n\nGracias por las risas, por los abrazos y por acercarte un poquito más cuando parece que ya no cabemos en la foto. Me gusta la vida contigo.\n\nMe guardo lo que quieres repetir, “${r[2]}”. Y para cuando me preguntes qué vamos a hacer juntos, ya tengo tu idea anotada, “${r[3]}”.\n\nQuiero escucharte con tiempo, hacerte reír a mitad de un baile y seguir encontrando motivos para darte un beso sin pensarlo tanto.\n\nTe amo.`},
 creditos:[['Para','Lore'],['Con todo mi amor','Gracias por cada abrazo'],...canciones.map(c=>['Banda sonora',c]),['Próxima escena','La que tú elijas']],
 postCreditos:{imagen:foto(31),etiqueta:'UNA ÚLTIMA ESCENA',texto:'Mi amor, todavía nos falta una foto.',anuncio:'Tú y yo',subtitulo:'En cuanto nos veamos.',sorpresa:'Y después, otro beso.'}};
})();

