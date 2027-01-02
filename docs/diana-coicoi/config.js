window.TDN=(()=>{
 const foto=i=>"assets/fotos/"+i+".webp";
 const pareja={nombreA:"Quien te ama",nombreB:"Diana",apodo:"Coicoi",apodos:["Coicoi"],ciudad:"",anioInicio:"♥",viajes:[]};
 const fotos={hero:foto(20),perfilB:foto(1),perfilPareja:foto(15),final:foto(26),postCreditos:foto(19)};
 [6,10,8,25,23,5].forEach((n,i)=>fotos["t"+i]=foto(n));
 const media={intro:"assets/diana.mp3",temporadas:["assets/diana.mp3",...["temporada-1","photograph","until-i-found-you"].map(n=>"../comun/medios/audio/"+n+".mp3")],
 canciones:["Una canción para Diana","Just the Way You Are — Bruno Mars","Photograph — Ed Sheeran","Until I Found You — Stephen Sanchez"],temaPrincipal:0,
 entradas:{"diana.mp3":198.7,"temporada-1.mp3":52,"photograph.mp3":198,"until-i-found-you.mp3":36.2},videoFinal:"assets/final.mp4"};
 const sitio={url:"https://streaming-us-5.rotfstudio.com/diana-coicoi/",coincidencia:100,clasificacion:"TP",clasificacionTexto:"Romance",heroTag:"PARA DIANA FLORES",heroTop:"Nuestro capítulo",sinopsis:"Coicoi, si pudiera guardar lo que siento en una película, empezaría con tu sonrisa. Dale al play y escucha lo que quiero decirte.",generos:["Romance","Cartas de amor"],filaRecomendada:"Mi persona favorita",estrenoTexto:"4 películas y una serie de 3 episodios para Diana"};
 function cap(titulo,descripcion,ids,frases){
 return {titulo,descripcion,duracion:6+ids.length*10,imagen:foto(ids[0]),escenas:ids.map((id,i)=>({img:typeof id==="number"?foto(id):"assets/"+id,poster:String(id).endsWith("mp4")?"assets/"+id.replace(".mp4",".webp"):"",texto:frases[i].split("|")}))};
 }
 const peliculas=[
 cap("Mi persona favorita","Una historia que empieza con algo pequeño, las ganas de contarle el día a alguien.",[6,2,"atardecer.mp4",11,19],[
 "Había una vez dos personas.|Cada una con un mundo entero por contar.",
 "Un día, al pasar algo bonito, apareció una pregunta.|¿A quién se lo cuento primero?",
 "El cielo se pintaba de colores.|Y de pronto ver el atardecer era también pensar en alguien.",
 "Así empieza esta historia de amor.|Con las ganas de compartir hasta el último minuto del día.",
 "Y si me haces esa pregunta, Coicoi…|Mi respuesta siempre eres tú."]),
 cap("Como tú sonríes","Una declaración para Diana, tal y como es.",[10,7,18,28,1],[
 "Me gustaría que pudieras verte un instante|con los ojos con los que te miro.",
 "Verías lo que pasa cuando sonríes.|A mí también se me escapa una sonrisa.",
 "Y cuando se te olvida la cámara…|ahí es cuando más me gusta mirarte.",
 "También quiero estar en los días sin ganas de sonreír.|Esos días te guardo un abrazo más largo.",
 "Diana, me encanta que seas tú.|Con todo lo que conozco y lo que me falta descubrir."]),
 cap("Fuera de cuadro","Lo que una fotografía guarda y lo que solo el corazón puede contar.",[8,16,13,21,24],[
 "Hay algo que ninguna cámara consigue guardar.|Las ganas de que un beso dure un poquito más.",
 "Una foto de la mesa se queda sin las voces.|Yo le pondría de fondo el sonido de tu risa.",
 "A veces quisiera darle la vuelta a una foto|y escribir por detrás lo que siento al mirarla.",
 "En esta pondría muy pocas palabras.|Qué suerte coincidir contigo.",
 "Y en todas dejaría espacio en blanco.|Para que tú también me cuentes lo que ves."]),
 cap("Un día sin prisa","Una invitación a imaginar un día juntos, desde la mañana hasta que se enciendan las luces.",[25,12,"playa.mp4",3,14],[
 "Te propongo un plan para cuando tengamos tiempo.|Dejar el reloj en casa.",
 "Elegir algo rico para compartir.|Pedir dos postres y probar de los dos.",
 "Si te apetece, podríamos caminar junto al agua.|Tú marcas el paso, yo te doy la mano.",
 "Y al encenderse las luces, elegir una canción.|Bailarla aunque nos equivoquemos de paso.",
 "Si pudiera pedir algo al terminar ese día…|Pediría otro igual contigo."])
 ];
 const serie=[
 cap("Gracias por estar","Una carta de gratitud en cuatro imágenes.",[23,"t5.webp",4,27],[
 "Coicoi, hoy quiero detenerme en una palabra.|Gracias.",
 "Por lo que significa saber que estás ahí|cuando todo parece hacer demasiado ruido.",
 "Por darme la ilusión de compartir mis alegrías.|Por dejarme ser parte de las tuyas.",
 "Y por algo tan sencillo como existir.|Qué bonito poder decir tu nombre con tanto amor."]),
 cap("Un lugar para tus sueños","Los deseos que quiero acompañar, incluidos los que todavía no tienen nombre.",[5,22,17,29],[
 "Quiero preguntarte más seguido qué te ilusiona.|Y quedarme a escuchar la respuesta entera.",
 "Si decides empezar algo nuevo,|quiero ser quien te recuerde lo mucho que puedes.",
 "Ojalá celebremos cada paso.|Hasta esos tan pequeños que solo tú sabes cuánto costaron.",
 "Y si un día cambias de sueño,|me encantará conocer el siguiente."]),
 cap("Lo que sigue","El final de esta carta queda abierto para dos.",[9,15,"hero.webp",26],[
 "Al principio de esta historia había una pregunta.|A quién contarle lo bonito del día.",
 "Ahora tengo otra, Diana.|¿Qué te gustaría que escribiéramos juntos?",
 "Yo quiero seguir eligiéndote en lo cotidiano.|Hacerte espacio en mis planes y tiempo en mis días.",
 "Coicoi, mi persona favorita…|Diana Flores, te amo con todo mi corazón."])
 ];
 const temporadas=[...peliculas.map(p=>[p]),serie].map((episodios,num)=>{
 const i=num%4;
 return {num,episodios,tipo:num===4?"serie":"pelicula",titulo:num===4?"Cartas para Coicoi":episodios[0].titulo,sinopsis:num===4?"Tres cartas para darte las gracias, soñar contigo y dejarte la siguiente página.":episodios[0].descripcion,anio:"♥",imagen:fotos["t"+num],musica:media.temporadas[i],cancion:media.canciones[i],creditos:[["Para","Diana Flores"],["Con todo mi amor","Para mi Coicoi"]]};
 });
 return {pareja,fotos,media,sitio,temporadas,arcades:["memory"],acceso:{demo:false,password:"diana",pistaPassword:"Tu primer nombre en minúsculas",estreno:""},notificacion:{whatsapp:"529933115699"},
 extras:[{titulo:"El álbum de Coicoi",img:foto(0),texto:"Hay fotos que me hacen sonreír antes de terminar de mirarlas."},{titulo:"Una toma más",img:foto(30),texto:"Si pudiera volver a hacer esta foto, me quedaría un ratito más a tu lado."},{titulo:"Mi escena favorita",img:foto(31),texto:"La que todavía nos falta vivir."}],
 final:{titulo:"Una carta para ti",imagen:fotos.final,sinopsis:"Cuéntame qué te hizo sonreír. Después de tus respuestas te esperan mi carta y un video.",preguntas:["¿Qué foto te gustaría guardar en un marco?","¿Qué te gustaría que hiciéramos un día sin prisas?","¿Qué título le darías a nuestro próximo capítulo?"],carta:()=>"Diana Flores, mi Coicoi,\n\nSi alguna vez te preguntas cuánto te quiero, vuelve a poner tu canción. Mientras suena, imagina que te tomo de la mano y te digo bajito lo que a veces no me cabe en un mensaje.\n\nEres mi persona favorita. Gracias por la alegría que me da pensar en ti. Quiero aprender a cuidarte como a ti te gusta, celebrar lo que consigas y saber quedarme en silencio cuando solo necesites compañía.\n\nMe hace ilusión que todavía tengamos tantas cosas por preguntarnos. Hoy te dejo estas fotos y una certeza.\n\nDiana Flores, te amo con todo mi corazón."},
 creditos:[["Protagonista","Diana Flores"],["Mi persona favorita","Coicoi"],["Tema principal",media.canciones[0]],...media.canciones.slice(1).map(n=>["Música",n]),["Con todo mi amor","Para ti, Diana"]],
 postCreditos:{imagen:fotos.postCreditos,etiqueta:"UNA ÚLTIMA ESCENA",texto:"Diana Flores, te amo con todo mi corazón.",anuncio:"Continuará…",subtitulo:"Contigo, página a página.",sorpresa:"Te debo un abrazo de esos que duran una canción entera."}};
})();
