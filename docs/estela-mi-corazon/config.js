window.TDN = (() => {
  const foto = n => 'assets/fotos/' + n + '.webp';
  const audio = [0,1,2,3].map(n => 'assets/audio/'+n+'.mp3');
  const temas = ['Todavía · La Factoría','Para Estela · Canción 1','Para Estela · Canción 2','Enloquéceme · OV7'];
  const episodio = (titulo,descripcion,portada,pista,tomas) => ({
    titulo, descripcion, imagen:foto(portada), duracion:46, musica:audio[pista], cancion:temas[pista],
    escenas:tomas.map(([n,...texto]) => typeof n === 'string' && ['vinilo','cafe','atardecer'].includes(n)
      ? {img:'assets/video/'+n+'.mp4',poster:foto(n),texto} : {img:foto(n),texto})
  });
  const obras = [
    episodio('Antes de la llamada','Un letrero rojo, unos ojos que me pusieron nervioso y una canción que todavía me lleva hasta ti.',4,0,[
      [17,'Llegué a trabajar a Kentucky.','¿Quién me iba a decir que ahí iba a conocerte?'],
      [4,'Me gustaban tus ojos, Estela.','Hasta se me olvidaba qué iba a decirte.'],
      ['vinilo','Fuimos novios. Luego cada quien siguió su camino.','Y de repente sonaba una canción…'],
      ['e7-1','En un segundo volvía a estar frente a ti.','Así guardé tu sonrisa durante veintidós años.']
    ]),
    episodio('¿Bueno, Estela?','El 24 de abril, una voz al otro lado del teléfono acortó veintidós años de distancia.',23,1,[
      [27,'Me pregunto cuántas veces ensayé ese saludo.','El 24 de abril, por fin sonó el teléfono.'],
      [25,'Y entonces escuché tu voz.','Qué raro y qué bonito volver a reconocerla.'],
      [22,'Una plática nos llevó a otra.','¿En qué momento se nos hizo de madrugada?'],
      [23,'Después de tanto tiempo, aquí estamos.','Gracias por contestar, mi corazón.']
    ]),
    episodio('Con sabor a amor','Una cuchara, un desayuno y ese corazón que apareció en la espuma. Nuestra historia también se cuenta en la cocina.',11,2,[
      [10,'Hoy me toca ponerme el gorro de chef.','Tengo una receta que quiero probar contigo.'],
      [11,'Tú me dices si le falta sal.','Yo me encargo de lavar todo lo que ensuciemos.'],
      [20,'Y si te da risa justo a la mitad del desayuno…','Ya me salió como quería.'],
      [14,'Mira lo que se dibujó en la espuma.','Hasta aquí te encuentro, mi corazón.']
    ]),
    episodio('Dos boletos y un beso','Una función para dos y una ciudad entera a nuestros pies. Si pudiera repetir una escena, ya sé cuál elegiría.',12,3,[
      [12,'Mira todas esas butacas vacías.','Y yo con la suerte de sentarme junto a ti.'],
      [21,'Aunque la película fuera de espanto…','Con esa sonrisa tuya, ¿quién se asusta?'],
      [13,'Después, la ciudad se hizo chiquita allá abajo.','Nos acercamos para que saliera todo en la foto.'],
      [19,'Y justo cuando tenía la mejor vista…','Me diste un beso y se me olvidó mirar.']
    ])
  ];
  const serie = [
    episodio('Entre tus brazos','Un álbum para mirar con calma y descubrir las distintas formas que tiene tu ternura.',5,2,[
      [1,'Hay páginas de tu historia que conozco por fotos.','De esta me gusta cómo sostienes a ese bebé.'],
      [3,'Y en esta, con ese sombrero enorme…','¿Te acuerdas de quién tomó la foto?'],
      [5,'Un día quiero sentarme contigo a verlas todas.','Tú me cuentas lo que pasaba fuera del cuadro.'],
      [7,'Gracias por dejarme conocer esas partes de tu vida.','Me enamora la forma en que cuidas.']
    ]),
    episodio('La gorra rosa','Un paseo en lancha y dos maneras de salir en la foto.',9,3,[
      [18,'La gorra rosa, mis lentes y la cámara lista.','Ahora sí, una foto seria.'],
      [26,'Bueno, lo intentamos.','Esta me gusta más. Aquí sí somos nosotros.'],
      [9,'En la lancha, tú con la cámara y yo con los remos.','Me apunto para otra vuelta cuando quieras.'],
      ['atardecer','La próxima vez me gustaría quedarme hasta que baje el sol.','Y bailar contigo en la orilla.']
    ]),
    episodio('La mesa de mañana','Un deseo para los días que vienen y una invitación con dos lugares reservados.',28,1,[
      ['cafe','Si me preguntas cómo me imagino el futuro…','Empiezo por servir dos tazas.'],
      [16,'Nos veo platicando hasta que se enfríe el café.','Y pidiendo algo dulce para compartir.'],
      [24,'Quiero ser ese hombro donde cierras los ojos un ratito.','Gracias por tus abrazos sin motivo.'],
      [28,'Estela, todavía me quedan muchas primeras veces.','Quiero vivirlas contigo. Te amo.']
    ])
  ];
  const temporadas = obras.map((e,num)=>({num,tipo:'pelicula',titulo:e.titulo,imagen:e.imagen,sinopsis:e.descripcion,episodios:[e],musica:e.musica,cancion:e.cancion}));
  temporadas.push({num:4,tipo:'serie',titulo:'Lo que veo en ti',imagen:foto(9),sinopsis:'Tres capítulos para recorrer tu álbum, volver al lago y hacer planes para dos.',episodios:serie,musica:audio[1],cancion:'Canciones para Estela y OV7'});
  temporadas.forEach((s,i)=>Object.assign(s,{anio:'Para Estela',clasificacion:'TP',top10:i===3,creditos:[['Protagonista','Estela'],['Dedicada a','Mi Corazón']]}));
  return {
    pareja:{nombreA:'Tu amor',nombreB:'Estela',apodo:'Mi Corazón',apodos:['Mi Corazón'],anioInicio:'Amor'},
    fotos:{hero:foto(28),perfilB:foto(27),perfilPareja:foto(23),t0:foto(9),t1:foto(21),t2:foto(12),t3:foto(13),t4:foto(14),t5:foto(11),final:foto(19),postCreditos:foto(24)},
    acceso:{password:'corazon',pistaPassword:'La segunda palabra de tu apodo, sin acento.',estreno:''},
    notificacion:{whatsapp:'525538953102'},arcades:['memory'],
    media:{temporadas:audio,temaPrincipal:1,entradas:{'0.mp3':66.5,'1.mp3':56.25,'2.mp3':77.6,'3.mp3':76.8},videoFinal:'assets/video/estela.mp4'},
    sitio:{url:'https://streaming-us-5.rotfstudio.com/estela-mi-corazon/',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Para ver juntos',heroTag:'ESTRENO',heroTop:'Nuestra historia',generos:['Romance','Recuerdos','Música'],filaRecomendada:obras[0].titulo,sinopsis:'Veintidós años después, bastó escuchar tu voz. Estela, estas cuatro películas y una serie son para ti.'},
    temporadas,
    extras:[{titulo:'El cartel de nuestra película',img:foto(8),texto:'Una historia escrita con una cuchara. En la próxima función te invito el postre.'},{titulo:'Un torbellino',img:foto(6),texto:'Así se siente por dentro cuando me miras y trato de hacerme el serio.'},{titulo:'Fuera de guion',img:foto(29),texto:'De todas las versiones de ti, me quedo con la que se siente libre de ser ella misma.'},{titulo:'Otra orilla',img:foto(2),texto:'Me encantaría saber qué recuerdas al mirar esta foto.'}],
    final:{titulo:'Ahora cuéntame tú',sinopsis:'Yo ya te conté lo que sentí al escuchar tu voz. Me encantaría conocer tu lado de la historia.',imagen:foto('hero'),
      preguntas:['¿Qué recuerdas de aquella llamada?','¿Qué momento de los dos te gustaría repetir?','¿Qué te gustaría que hiciéramos juntos por primera vez?'],
      carta:r=>`Estela, mi corazón:\n\nA veces miro la foto de aquel beso y me da risa. Teníamos toda la ciudad detrás y yo, que quería guardar la vista, terminé guardando el instante en que te acercaste a mí.\n\nGracias por volver a platicar conmigo hasta la madrugada, por decirme que me quieres y por esos abrazos que llegan sin que tenga que pedirlos. Me gusta quién soy cuando estoy contigo.\n\nPara nuestra próxima primera vez escribiste “${r[2]}”. Quiero que un día volvamos a leer esto y podamos decir que ya lo hicimos.\n\nY mientras llega ese día, ¿me regalas otro baile?\n\nTe amo.`},
    creditos:[['Para','Estela · Mi Corazón'],['Con cariño por','Cada madrugada de plática'],['Banda sonora','Dos canciones para Estela · La Factoría · OV7'],['','Gracias por volver a bailar conmigo']],
    postCreditos:{imagen:foto(24),etiqueta:'DESPUÉS DE LOS CRÉDITOS',texto:'Estela, la próxima canción también es nuestra.',anuncio:'¿Bailamos?',subtitulo:'Tú eliges la canción.',sorpresa:'Te amo, mi corazón.'}
  };
})();
