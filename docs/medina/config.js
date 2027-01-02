window.TDN=(()=>{
const img=n=>'assets/'+n+(['abrazo','fiesta','beso'].includes(n)?'.jpg':'.webp'), song=i=>'assets/s'+i+'.mp3'
const tracks=["Aerosmith · I Don't Want to Miss a Thing","Extreme · More Than Words","FireHouse · Love of a Lifetime","Hoobastank · The Reason","Metallica · Nothing Else Matters","Bryan Adams · Heaven","Ed Sheeran · Perfect","Christina Perri · A Thousand Years","John Legend · All of Me","Coldplay · Yellow","Goo Goo Dolls · Iris"]
const entradas=Object.fromEntries([204,69,166,123,164,184,181,146,171,171,101].map((v,i)=>['s'+i+'.mp3',v]))
const intro=`Si nuestra historia fuera una serie, sería mi favorita. De esas que volvería a ver una y otra vez, sin cansarme jamás.

Por eso quise regalarte este pequeño universo nuestro, donde cada fotografía guarda un recuerdo, cada canción tiene un significado y cada capítulo es una razón más para sonreír.

Aquí encontrarás momentos que hemos vivido, emociones que nunca quiero olvidar y un pedacito de todo lo que siento por ti.

Porque entre millones de historias, la nuestra siempre será mi favorita.

Y lo más bonito es que todavía nos quedan muchos capítulos por escribir juntos. 🍿❤️`
const carta=`SIEMPRE TÚ ❤️

Hay historias que comienzan sin saber todo lo que el destino tiene preparado.

La nuestra comenzó con dos personas que, sin imaginarlo, terminarían compartiendo mucho más que momentos: sueños, planes, risas, responsabilidades y una familia.

Hemos vivido días que quisiera guardar para siempre y otros que nos hubiera gustado que fueran diferentes. Hemos aprendido que amar no siempre significa tenerlo todo resuelto, que a veces el camino se vuelve difícil y que no siempre sabemos cómo decir lo que sentimos.

Nuestra historia no ha sido perfecta. Ha tenido altas y bajas, momentos de felicidad, silencios, dificultades y lecciones que nos han hecho crecer.

Pero entre todo eso también hemos construido algo que es nuestro: recuerdos, experiencias, una familia y tantos momentos que forman parte de quienes somos hoy.

No sé qué nos tenga preparado el futuro, ni cuántos capítulos nos falten por escribir. Lo que sí sé es que nuestra historia merece ser contada, porque detrás de cada fotografía hay un recuerdo, detrás de cada sonrisa hay un momento y detrás de cada etapa hay dos personas que han recorrido un camino juntos.

Y si tuviera que ponerle un título a todo lo que hemos vivido, elegiría dos palabras:

SIEMPRE TÚ. ❤️

Porque esta historia todavía no termina…`
const historias=[
["Siempre tú",0,[63,14,15,1,45],"Medina, si nuestra historia fuera una serie, sería mi favorita.|Basta escuchar nuestro vals para volver a la boda.|Miro estas fotos y me dan ganas de detener la música un segundo.|Quisiera contarles a esos dos todo lo que llegarían a construir.|Aunque creo que prefiero que lo descubran juntos."],
["Antes de saberlo",2,[67,64,57,86,59],"Al principio éramos dos personas sin conocer el final.|¿En qué momento empezamos a hacer planes en plural?|Me hace sonreír pensar que pasó mientras vivíamos.|De pronto, imaginar el futuro era buscarte en él.|Y en medio de tantos planes fuimos haciendo una familia."],
["En el asiento de al lado",1,[6,22,35,37,81],"Tenemos una colección de retratos en el coche.|A veces apenas cabemos en la pantalla.|Otras veces queda hasta espacio para hacer una mueca.|Se me pueden olvidar las vueltas que dimos ese día.|Pero mira qué fácil es recordar cómo se siente tenerte al lado."],
["El color de la risa",9,[41,20,31,23,44],"Quise buscar el color de nuestras risas.|Probé con todas las luces de estas fotografías.|Con los días en que había gente alrededor.|Con los que nos acercamos para salir en el mismo cuadro.|Y al final lo encontré en tu cara cuando sonríes."],
["Lo que cuesta decir",3,[34,78,39,70],"Hay días en que no encuentro las palabras para acercarme.|A veces me quedo pensando en lo que pude decir mejor. Me gustaría aprender a pedir una pausa y volver a la conversación.|Preguntarte cómo te sientes y esperar a que termines.|Quiero que haya espacio para tu versión de la historia."],
["Nuestra familia",2,[36,40,53,29,19],"Una familia también se cuenta en fotos donde casi no cabemos.|Cada quien encuentra un espacio y la foto cambia por completo.|A veces me detengo a mirar todo lo que hay alrededor de nosotros.|Cuántos planes, cuántas decisiones, cuánta vida compartida.|Gracias por la parte de esta historia que construimos en familia."],
["La orilla",5,[8,28,61,62],"Hay recuerdos que me devuelven el sonido del agua.|Veo el sol en nuestras caras y casi puedo sentir el calor.|Me gustaría guardar un ratito de esa calma.|Sacarlo un día cualquiera cuando tengamos demasiada prisa. Y sentarme contigo a ver cómo cambia la luz."],
["Más de una toma",1,[9,11,12,10,51],"Nunca sé con cuál de estas fotos quedarme.|En una estamos pendientes de la cámara.|En otra parece que se nos olvidó que estaba ahí.|Me gusta ir de una a otra y buscar las pequeñas diferencias.|Si pudiera, guardaría también lo que pasó entre cada toma."],
["El peso de los días",4,[33,58,72,95,18],"Hay una parte de nuestra historia que la cámara no alcanza a ver.|Las responsabilidades que siguen ahí cuando se apaga la pantalla.|Los días en que nos hubiera gustado hacer las cosas de otra manera.|Gracias por lo que has puesto de ti en el camino.|Ojalá sepamos preguntar más seguido cómo repartir el peso."],
["Vestirnos de fiesta",6,[13,17,30,4,16],"A veces me gusta vernos con la ropa de fiesta.|Me acerco a la pantalla para mirar cada detalle.|La corbata, el brillo, esa manera de posar.|Entre tantas cosas bonitas siempre termino mirando lo mismo.|Lo bien que nos queda estar así de cerca."],
["Cuando baja el ruido",10,[89,32,46,85,90],"A veces quisiera bajar el volumen de todo lo que nos rodea.|Dejar por un rato las preguntas grandes.|Mirarte sin estar ensayando mi siguiente respuesta.|Decirte que también tengo dudas.|Y quedarme a escuchar lo que tú quieras contarme."],
["¿Bailamos otra vez?",0,["fiesta",27,2,5],"Hay una canción que tiene un lugar propio en esta historia.|I Don't Want to Miss a Thing, de Aerosmith. Fue nuestro vals de boda.|Cada vez que vuelve a sonar me acuerdo de nosotros.|Medina, ¿bailamos otra vez?"],
["La primera foto que elegiría",1,[21,47,42,24,52],"Imagina que solo pudiéramos conservar una foto.|¿Valdría hacer trampa y elegir una tira entera?|Yo buscaría una en la que se nos escape la risa.|O una donde salgamos tan cerca que apenas quede fondo.|Ya ves por qué terminé regalándote una serie."],
["Una tarde sin reloj",7,[68,76,49,91,102],"Tengo ganas de una tarde sin mirar la hora.|Dejar que el día se nos vaya platicando.|Preguntarte qué sueño te hace ilusión ahora.|Contarte cuál de los míos ha cambiado con el tiempo.|Y ver si hay alguno que queramos empezar juntos."],
["Cosas que agradezco",2,[43,50,48,93,96],"Gracias por las veces que me has hecho reír.|Por todos esos instantes que hoy podemos volver a mirar.|Por compartir conmigo planes que antes eran solo tuyos.|Por lo que aprendimos incluso cuando costó trabajo.|Y por la familia que hoy forma parte de nuestra historia."],
["Lo que no salió en la foto",4,[71,83,98,77,92],"Una foto dura mucho menos que un día.|No cuenta si veníamos cansados ni si algo nos preocupaba.|Tampoco explica lo que costó volver a entendernos.|Por eso quiero dejar aquí también las páginas difíciles.|Son parte del camino que hemos recorrido."],
["Volver a hablar",3,[82,94,100,73,87],"A veces un silencio se alarga más de lo que queríamos.|Quisiera saber romperlo sin intentar tener la razón.|Empezar con algo pequeño. ¿Cómo estás de verdad?|Hablarte de lo que me duele sin adivinar lo que sientes.|Y descubrir qué podemos hacer distinto la próxima vez."],
["Con los ojos abiertos",8,[26,38,75,88,97],"Hoy puedo mirar nuestra historia con todas sus vueltas.|Admitir que hubo cosas que me hubiera gustado cambiar.|Reconocer cuánto hemos crecido en el intento.|Y encontrar ternura en una foto que casi había olvidado.|Me gusta poder verla contigo."],
["Una pequeña costumbre",1,[65,84,99,74,104],"Te propongo guardar una foto de un día cualquiera.|Sin esperar a que pase algo extraordinario.|Escribir detrás una cosa que nos hizo sonreír.|Me gustaría que cada quien eligiera la suya.|Así podríamos ver el mismo día a través de los ojos del otro."],
["Planes a lápiz",4,[69,101,54,25],"Me gustaría hacer planes a lápiz.|Dejar un margen grande por si cambian nuestros sueños.|Reservar tiempo para la familia y también para nosotros.|Volver a preguntarnos qué nos haría ilusión compartir. Y dejar alguna tarde libre para improvisar."],
["Todavía",0,[103,7,3,"abrazo","beso"],"No sé cuántos capítulos nos quedan por escribir.|Sé que detrás de cada sonrisa hay un momento que importa.|Y que detrás de cada etapa seguimos estando tú y yo.|Si tuviera que elegir dos palabras para contarlo todo, serían…|Siempre tú. ❤️ Porque esta historia todavía no termina…"]
]
const episodios=historias.map(([titulo,k,ids,guion],i)=>{
 const lineas=guion.split('|'); if(lineas.length!==ids.length) throw Error(titulo)
 return {titulo,descripcion:lineas[0],imagen:img(ids.find(Number.isInteger)),duracion:i<12?56:46,musica:song(k),cancion:tracks[k],escenas:ids.map((n,j)=>({img:img(n),texto:lineas[j]}))}
})
episodios[11].interaccion={tipo:'quiz',pregunta:'¿Qué banda interpretó nuestro vals de boda?',opciones:['Aerosmith','Extreme','FireHouse'],correcta:0}
episodios[20].interaccion={tipo:'completar',frase:'Entre millones de historias, la nuestra siempre será ___.',opciones:['mi favorita','la más corta','un misterio'],correcta:0}
const series=['El álbum que te regalo','Lo que aprendimos','Capítulos por escribir']
const temporadas=Array.from({length:15},(_,i)=>{
 const peli=i<12,j=peli?i:12+(i-12)*3,eps=episodios.slice(j,j+(peli?1:3)),e=eps[0]
 return {num:i+1,tipo:peli?'pelicula':'serie',titulo:peli?e.titulo:series[i-12],imagen:e.imagen,anio:'Original',top10:i<3,sinopsis:peli?e.descripcion:['Una foto imposible de elegir, una tarde libre y una lista de gracias.','Tres miradas a los días difíciles y a lo que todavía podemos aprender.','Un plan pequeño, un sueño compartido y dos palabras para el futuro.'][i-12],episodios:eps,cancion:eps.map(x=>x.cancion).join(' • '),creditos:[['Para','Medina']]}
})
return {pareja:{nombreB:'Medina',nombreA:'Yo',ciudad:'Familia',viajes:[],anioInicio:'Siempre tú'},temporadas,
fotos:{hero:img('beso'),perfilB:img(17),perfilPareja:img(14),puzzle:img(63),...Object.fromEntries([8,15,1,43,19,41,30,67].map((n,i)=>['t'+i,img(n)]))},
media:{intro:'assets/intro.mp3',entradas,temaPrincipal:0,temporadas:tracks.map((_,i)=>song(i)),videoFinal:'assets/montaje.mp4'},
acceso:{password:'medina',pistaPassword:'Tu nombre de perfil, en minúsculas.'},notificacion:{whatsapp:'523329850890'},
sitio:{url:'https://streaming-us-5.rotfstudio.com/medina/',heroTag:'Para Medina',heroTop:'Nuestra historia favorita',sinopsis:intro.split('\n')[0],generos:['Romance','Familia','Recuerdos'],clasificacion:'TP',clasificacionTexto:'Para toda la familia',coincidencia:100,filaRecomendada:'Siempre tú'},
extras:[{titulo:'Un baile contigo',img:img('recuerdo1'),video:'assets/recuerdo1.mp4',texto:'De todos los pasos que hemos dado juntos, estos me hacen sonreír.'},{titulo:'Esa noche de rojo',img:img('recuerdo2'),video:'assets/recuerdo2.mp4',texto:'Me gustan tanto estas fotos que quise verlas todas juntas.'},{titulo:'En movimiento',img:img('v0'),video:'assets/v0.mp4',texto:'Hay momentos que necesitan más de una fotografía.'},{titulo:'Un dibujo de los dos',img:img('v1'),video:'assets/v1.mp4',texto:'Entre tantos retratos, también guardé este para ti.'},{titulo:'Para Medina',img:img(63),texto:intro}],
final:{imagen:img(15),titulo:'Una página para ti',sinopsis:'Ahora me gustaría saber cómo contarías tú nuestra historia.',preguntas:['¿A qué momento volverías si pudieras darle al botón de repetir?','¿Qué te gustaría que aprendiéramos a hacer mejor juntos?','¿Qué título le pondrías a nuestro próximo capítulo?'],carta:()=>intro+'\n\n'+carta},
creditos:[['Una historia para','Medina'],['Nuestro vals',tracks[0]],['Nuestra banda sonora',tracks.slice(1,5).join(' • ')],['Con música de',tracks.slice(5).map(t=>t.split(' · ')[0]).join(', ')],['','Gracias por nuestra familia.']],
postCreditos:{imagen:img('abrazo'),etiqueta:'Después del vals',texto:'Quedan páginas en blanco…',anuncio:'Nuestra historia continúa',subtitulo:'El siguiente capítulo lo escribimos juntos.',sorpresa:'Si pudiera pedirte un bis, sería otro baile contigo. ❤️'}}
})()

