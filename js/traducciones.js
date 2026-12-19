/* =========================================================
   TRADUCCIONES AL ESPAÑOL de los textos de PunkAPI
   La clave es el id de la cerveza. Si falta una, la ficha muestra el inglés.
   ========================================================= */
const TRADUCCIONES = {
  1: {
    eslogan: "Clásico posmoderno. Punzante. Tropical. Lupulado.",
    descripcion: "Nuestra cerveza insignia, la que puso en marcha la revolución de la cerveza artesana. Es la versión original de James y Martin de una IPA americana, subvertida con contundentes lúpulos de Nueva Zelanda. Capas de lúpulos del nuevo mundo crean un auténtico alboroto de pomelo, piña y lichi antes de un final amargo y punzante que hace fruncir los labios.",
    maridaje: ["Carne asada picante con pico de gallo", "Tacos de pollo desmenuzado con salsa de mango, chile y lima", "Tarta de queso con salsa de maracuyá"],
    consejo: "Puede que te sorprenda, pero esta versión de Punk IPA no lleva dry hopping y aun así pega fuerte. Para sacar el máximo partido a los lúpulos de aroma, asegúrate de que quedan totalmente sumergidos y añádelos justo antes de terminar el hervido."
  },
  2: {
    eslogan: "Clásico posmoderno. Punzante. Tropical. Lupulado.",
    descripcion: "Punk IPA. Amplificada. En 2010 por fin le echamos la zarpa al equipo que necesitábamos para hacer dry hopping. Concentramos en ello toda nuestra energía y subimos el aroma y el sabor de nuestra cerveza insignia hasta crear una explosión incesante de frutas tropicales, con un toque de Caramalt para equilibrar la cantidad demencial de lúpulo.",
    maridaje: ["Carne asada picante con pico de gallo", "Tacos de pollo desmenuzado con salsa de mango, chile y lima", "Tarta de queso con salsa de maracuyá"],
    consejo: "Para conseguir el mejor perfil del dry hopping, recomendamos hacerlo tras la fermentación, durante 5 días. Los lúpulos deben añadirse a temperatura de bodega. Según nuestra experiencia, 14 °C dan el perfil más aromático."
  },
  3: {
    eslogan: "Cerveza ámbar relajada.",
    descripcion: "Una Amber Ale lupulada que ganó el premio a la mejor cerveza ámbar del mundo en los World Beer Awards de 2007. Malta y lúpulo están en perfecta armonía en esta cerveza increíblemente equilibrada. Con notas de galleta, amarga y con un golpe de lúpulo sorprendente, acabó transformándose en 5AM Saint.",
    maridaje: ["Pulled pork a la barbacoa en pan de masa madre", "Pavo asado con marinado de miel y hierbas y verduras asadas", "Pan de plátano y nueces con pepitas de chocolate"],
    consejo: "Mantén la temperatura de fermentación lo más cerca posible de 19 °C. Así la levadura creará un perfil más neutro y los lúpulos podrán brillar de verdad."
  },
  4: {
    eslogan: "Stout retorcida y despiadada.",
    descripcion: "El BrewDog original, Bracken, decidió hacer la cerveza que mejor lo reflejara: es el equivalente cervecero de un monstruo de chocolate grande y adorable. Suave, sedosa, oscura, achocolatada y digna de respeto. Este gigante bonachón nunca muerde, pero más te vale portarte bien.",
    maridaje: ["Vieiras selladas", "Venado a la sartén con ensalada de fruta", "Tarta de manzana caramelizada con helado de vainilla"],
    consejo: "Recomendamos añadir la malta chocolate al principio de la recogida del mosto para extraer sabor y color sin que pase demasiada astringencia. La cerveza tendrá una textura muy suave, peligrosamente fácil de beber para sus 8 % de alcohol."
  },
  5: {
    eslogan: "Lager agresiva y lupulada.",
    descripcion: "Nuestra primera incursión en las lager: Hop Rocker es una bestia lupulada de alto impacto hecha con un 100 % de malta. Desde 2007 estamos obsesionados con la calidad y usamos solo los mejores ingredientes para garantizar el sabor y el oficio de la cerveza de tu vaso. Hop Rocker es la prueba. La base de malta le da una complejidad dulce y equilibrada, y la combinación de lúpulos neozelandeses y alemanes une el jugo tropical del nuevo mundo con el picante a pimienta del viejo.",
    maridaje: ["Alitas de pollo con especias cajún", "Cheddar suave", "Tarta de limón"],
    consejo: "Cuando termine la fermentación, enfría la cerveza por debajo de 5 °C (si puedes), espera 10 días y trasiégala a otro cubo para separarla de la levadura. La que quede en suspensión seguirá haciendo su magia y creará sabores de lager muy limpios y nítidos."
  },
  6: {
    eslogan: "Imperial Stout ubicua.",
    descripcion: "En 2006, James y Martin asaltaron una cena cervecera de Michael Jackson, el aclamado escritor de cerveza y whisky, y lo convencieron para que probara una de sus cervezas caseras. Fue un momento decisivo en la prehistoria de BrewDog, y aquella cerveza fue la primera encarnación de la ubicua Paradox. Envejecida en distintas barricas a lo largo de los años, Paradox es oscura, decadente y envolvente. Se disfruta fresca; envejecida es un fenómeno.",
    maridaje: ["Taco de ternera con chile ancho", "Pastel de chocolate", "Peras al ron con salsa de chocolate negro"],
    consejo: "Lo bonito de esta cerveza es lo bien que se presta a infusiones y envejecimientos. Experimenta con distintos ingredientes mientras madura, pruébala a menudo para ver cómo evoluciona y envásala en su mejor momento."
  },
  7: {
    eslogan: "Imperial Stout ubicua.",
    descripcion: "Paradox. Recargada. En 2011 metimos a Paradox la marcha más alta para crear una Imperial Stout destinada a envejecer. Cargada de maltas muy tostadas que le dan cuerpo y un fondo torrefacto, con un surtido de lúpulos amargos, terrosos y resinosos, y elaborada con avena para una textura rotunda. Es el lienzo perfecto para el envejecimiento en barrica.",
    maridaje: ["Ternera curada y ahumada", "Tapenade de berenjena ahumada con pan de centeno", "Affogato de cerveza: 1/3 de vaso de Paradox con una bola de helado de vainilla"],
    consejo: "Deja que la fermentación llegue lo más lejos posible. Empapa virutas de roble en whisky para conseguir el carácter de la barrica."
  },
  8: {
    eslogan: "Pale Ale cítrica y viva.",
    descripcion: "Una concesión rubia y descarada para quienes pensaban que nuestra receta original de Punk IPA, con un 6 %, pegaba demasiado fuerte. También fue la primera vez que experimentamos con el dry hopping, lo que dio a Peroxide Punk una profundidad de sabor que no se espera de su modesta graduación. Cítrica, aromática y refrescante.",
    maridaje: ["Sashimi", "Picantón asado con verduras de primavera", "Panna cotta de limón y tomillo"],
    consejo: "Durante el macerado, intenta mezclar la malta sin voltearla ni salpicar demasiado. Si no, se disolverá más oxígeno en la mezcla y la cerveza acabará sabiendo un poco a caja de cartón."
  },
  9: {
    eslogan: "Pale Ale de Nueva Zelanda.",
    descripcion: "Una Pale Ale perfecta para lucir el perfil tropical de los lúpulos de Nueva Zelanda y los cítricos intensos de los estadounidenses.",
    maridaje: ["Membrillo", "Taquitos de pollo desmenuzado con salsa de mango", "Pera escalfada"],
    consejo: "Cuando la cerveza haya fermentado, déjala reposar de 2 a 3 días a la temperatura más baja posible (idealmente de 0 a 2 °C). Los sabores se integrarán y se convertirá en una cerveza equilibrada e increíble."
  },
  10: {
    eslogan: "Una experiencia amarga de verdad.",
    descripcion: "Una IPA ligera, nítida y amarga, elaborada con lúpulos ingleses y americanos. Un lote pequeño que se hizo una sola vez.",
    maridaje: ["Pollo tikka masala picante", "Quesadilla de pollo a la parrilla", "Pastel de caramelo y toffee"],
    consejo: "Los aromas terrosos y florales de los lúpulos pueden resultar abrumadores. Añade un poco de Cascade al final del hervido para levantar el perfil con un toque cítrico."
  },
  11: {
    eslogan: "Ale de barril oscura y con cuerpo.",
    descripcion: "Poco alcohol y mucho sabor: se elaboró para demostrar que una cerveza puede tener todo el sabor sin emborrachar. Además, es una de las cervezas originales de BrewDog que, de forma excepcional, salió en barril tradicional. Especiada, con malta y galleta, y facilísima de beber.",
    maridaje: ["Guiso de cordero con tubérculos", "Ensalada templada de queso de cabra", "Bizcocho de ron y pasas"],
    consejo: "No te pases con el macerado: solo 75 minutos a 65 °C para obtener la cantidad justa de azúcares fermentables. Si lo dejas demasiado tiempo, la cerveza acaba aguada y desagradable."
  },
  12: {
    eslogan: "IPA envejecida en whisky de Islay.",
    descripcion: "La magia oscura y poderosa de Islay impregna esta IPA tropical. Partiendo de la Punk IPA original, subimos la graduación al 8 % para darle un esqueleto capaz de aguantar el humo de turba importado directamente de Islay.",
    maridaje: ["Ostras", "Jamón ahumado con nogal americano", "Rocky road"],
    consejo: "Una vez terminada la fermentación primaria, trasiega a un fermentador secundario y añade las virutas de roble para imitar la auténtica experiencia de las barricas de Islay."
  },
  13: {
    eslogan: "Lager con lúpulos de EE. UU. y Nueva Zelanda.",
    descripcion: "¿Una lager que sabe a algo? Estás de broma, ¿no? Cult Lager se hace con un 100 % de malta y lúpulo en flor. Puede que estemos locos, ¿y qué? Prueba nuestra lager y seguro que coincides en que la fina línea entre la locura y la genialidad se ha vuelto un poco más borrosa.",
    maridaje: ["Pasta arrabbiata con gambas a la parrilla", "Pollo con especias mexicanas y salsa picante", "Galletas rellenas de mermelada de naranja"],
    consejo: "Cuando la fermentación esté casi terminada, deja que suba la temperatura de la cerveza. Así se eliminarán algunos de los sabores no deseados."
  },
  14: {
    eslogan: "Sabes que no deberías.",
    descripcion: "Una Pale Ale provocadora, neurótica y punk de peróxido. Combina actitud, estilo, sustancia y una pizca de baja autoestima, por si acaso; ¿qué diría tu madre? La seducción del descarado lúpulo con notas de maracuyá resulta irresistible. Y todo eso sin contar que no lleva aditivos, conservantes, pasteurización ni letra pequeña. Rematada con el mordisco habitual de BrewDog y un giro imaginativo.",
    maridaje: ["Cangrejo fresco con limón", "Salsa de mantequilla y ajo para mojar", "Ensalada de queso de cabra", "Barrita cremosa de limón con azúcar glas"],
    consejo: "Cuidado con recoger demasiado mosto del macerado. Cuando ya no quedan azúcares, pueden pasar al mosto compuestos con un sabor a grano muy desagradable."
  },
  15: {
    eslogan: "Ale fuerte con miel y especias.",
    descripcion: "Una ale fuerte elaborada con guaraná, amapola de California, nuez de cola y miel de brezo escocesa. Una conspiración de ingredientes transcontinentales con una devastadora dosis de imaginación BrewDog.",
    maridaje: ["Guiso picante de marisco", "Sopa de cebolla francesa", "Polvorones mexicanos"],
    consejo: "Consigue una miel de brezo de muy buena calidad, cuanto más aromática, mejor. La miel fermenta al 100 %, pero influye muchísimo en el perfil de ésteres de la cerveza: en este caso, ésteres muy florales."
  },
  16: {
    eslogan: "Imperial Ale envejecida en barrica.",
    descripcion: "Esta Abstrakt empezó siendo una simple Imperial Ale, pero con frambuesas y fresas escocesas frescas y 2 años de maduración en barricas de whisky Invergordon que habían albergado whisky durante más de 40 años, se transformó en algo nuevo.",
    maridaje: ["Rollitos de primavera de haggis", "Pechuga de pato glaseada con miel", "Cranachan"],
    consejo: "Añade los lúpulos cuando queden cinco minutos de hervido, en un guiño a los grandes productores de lambic de Bélgica."
  },
  17: {
    eslogan: "Lager negra ecológica.",
    descripcion: "Zeitgeist es una lager negra alternativa e idiosincrásica. Su inspiración se remonta a hace más de 200 años. Zeitgeist toma un clásico de siempre, una obra maestra olvidada, y le da vigencia y un toque vanguardista.",
    maridaje: ["Pollo frito cajún picante", "Dumplings de cerdo con salsa de soja intensa", "Tarta de zanahoria y canela con crema de queso"],
    consejo: "Fíjate en el color del mosto durante el hervido. Si no es lo bastante oscuro, alarga el hervido entre 10 y 15 minutos y vuelve a mirarlo. El mosto se oscurece mientras hierve."
  },
  18: {
    eslogan: "Cerveza de trigo especiada.",
    descripcion: "Prototipo de 2008: una ale de trigo de 4,7 % con bayas de enebro machacadas y piel de cítricos.",
    maridaje: ["Filete de lenguado escalfado con alcaparras", "Ensalada de frutas de verano", "Banana split"],
    consejo: "Asegúrate de tener espacio de sobra en el fermentador. Las cervezas con trigo suelen hacer mucha espuma durante la fermentación."
  },
  19: {
    eslogan: "IPA previsiblemente aleatoria.",
    descripcion: "La teoría del caos es el logro más infravalorado de la ciencia del siglo XX. Esta cerveza solo puede aspirar a acercarse al uso matemático de la palabra caos, muy distinto del habitual. El escaparate más puro del magnífico lúpulo Nelson Sauvin: pomelo, piña y caramelo cantan por encima del caos de la vida.",
    maridaje: ["Guiso mexicano picante de albóndigas", "Tacos de pulled pork con habanero y mango", "Tarta de calabaza especiada con nata de chocolate"],
    consejo: "Hazte amigo de la gente de tu tienda local de cerveza casera. Te avisarán cuando vayan a llegar ingredientes raros, como el Nelson Sauvin."
  },
  20: {
    eslogan: "Se avecina tormenta.",
    descripcion: "Una Double IPA de 9,2 % envejecida 21 meses en una barrica de Invergordon de 1965 con 30 kg de fresas frescas de las Highlands. Es un alboroto de whisky, caramelo y fresa, templado por un amargor que encoge los dedos de los pies y lleva al éxtasis a quien la prueba. ¿Quién necesita champán?",
    maridaje: ["Huevos escalfados con salmón ahumado", "Calamares con sal y pimienta", "Tarta de lima"],
    consejo: "Trasiega a un fermentador secundario y añade las fresas. Usa un tubo de purga en vez de un airlock: la fermentación puede volverse bastante salvaje cuando la levadura empiece a consumir el azúcar de las fresas."
  },
  21: {
    eslogan: "Mejor que una taza de café.",
    descripcion: "Esta cerveza salió como «Danish Beerhouse Coffee Imperial Stout» y también como «BrewDog Coffee Imperial Stout». Sus sabores profundos, oscuros y tostados la hacen perfecta para el brunch del domingo.",
    maridaje: ["Brownies de chocolate fundentes", "Filete empanado con puré de patata y queso", "Empanadillas de pollo picantes"],
    consejo: "Muele el café como si fueras a hacer un espresso para sacarle todo el partido."
  },
  22: {
    eslogan: "Barley Wine envejecida en roble.",
    descripcion: "Dos de los cerveceros más experimentales y atrevidos de Europa, BrewDog y Mikkeller, unieron fuerzas para crear una cerveza rebelde que sumara sus talentos. La Barley Wine fermentó bien y la levadura de champán la fue acercando al 12,5 %. Se elaboró con una sola variedad de lúpulo y parte iba a envejecer en barricas de roble.",
    maridaje: ["Stilton sobre galletas de jengibre", "Alcachofas estofadas", "Chuletas de cordero con higos caramelizados"],
    consejo: "Trasiega a un fermentador secundario antes de añadir un poco de levadura de champán."
  },
  23: {
    eslogan: "Pilsner artesana y rebelde.",
    descripcion: "Piensa en todo lo que sabes sobre las lager. Y olvídalo al instante. 77 redefinirá la experiencia para siempre. ¿Una lager que sabe a algo? Estás de broma, ¿no? 77 Lager se hace con un 100 % de malta y lúpulo en flor. No lleva conservantes, aditivos, sustitutos baratos ni otras porquerías. Puede que estemos locos. ¿Y qué? Pruébala y seguro que coincides en que la fina línea entre la genialidad y la locura se ha vuelto un poco más borrosa.",
    maridaje: ["Curry rojo tailandés aromático y picante", "Costillas a la barbacoa picantes con salsa de queso azul", "Ensalada templada de queso de cabra al horno"],
    consejo: "Cuidado con recoger demasiado mosto. Si recoges demasiado líquido (por debajo de 1008), la cerveza puede coger un sabor a grano muy marcado y no deseado."
  },
  24: {
    eslogan: "La IPA de antaño.",
    descripcion: "Como habría sido una IPA histórica. Parte de esta cerveza envejeció en un barco pesquero, en una barrica de roble, y se lanzó como «Atlantic IPA».",
    maridaje: ["Salchicha de venado ahumada", "Cheddar muy curado", "Fettuccine Alfredo"],
    consejo: "Airea bien el mosto para conseguir una fermentación limpia y sacar lo mejor de los lúpulos británicos."
  },
  25: {
    eslogan: "Double IPA de mentira.",
    descripcion: "Repleta de dos de nuestros lúpulos favoritos, Columbus y Centennial, tiene 198 (sí, ciento noventa y ocho) IBU teóricos. Usamos mucha caramalt, algo de malta ámbar y algo de malta chocolate para darle a esta pequeña cerveza todo el cuerpo posible y que aguante tanto lúpulo. Creemos que es la primera Imperial Mild de la historia. Imperial por su perfil de lúpulo. Una Mild con lupulado imperial. La Imperial Mild de BrewDog. How to Disappear Completely: cómo desaparecer por completo.",
    maridaje: ["Salchichas de cerdo picantes con puré de patata roja", "Estofado de ternera y nabo con pan crujiente recién hecho", "Tarta de queso con frutos rojos"],
    consejo: "Dry hopping: 37,5 g de Columbus, 37,5 g de Centennial, 37,5 g de Galena y 37,5 g de Horizon."
  },
  26: {
    eslogan: "Caos agridulce. Malta. Fruta. Mordisco.",
    descripcion: "Del desorden y la estabilidad surge la estampida. Frutos rojos y caramelo cabalgan junto a mermelada y chocolate. Especias y tostada se abren paso entre lichi y galleta. La aguja salta a todos los puntos de la brújula. Te empuja hacia el horizonte, hacia el punto de fuga. Y no se detiene...",
    maridaje: ["Cheddar fundido sobre tostada de centeno", "Tajín marroquí de pollo", "Tarta de queso con kiwi"],
    consejo: "No te pases con las maltas Crystal y Dark Crystal. En exceso desviarán el sabor del lichi y los cítricos hacia la fruta seca."
  },
  27: {
    eslogan: "Un hermoso accidente.",
    descripcion: "Una joya olvidada en el rincón más profundo y oscuro del almacén. Envejecida en una barrica de whisky de las Highlands, es una montaña rusa viscosa y a cámara lenta de cacao en polvo, toques de barcos pirata en llamas, caramelo salado, bayas ácidas y nubes tostadas.",
    maridaje: ["Chorizo al vino tinto", "Chuletón con mantequilla aromatizada", "Baked Alaska"],
    consejo: "Déjala en madera todo el tiempo que te atrevas. Si puedes, olvídate de ella durante cuatro años."
  },
  28: {
    eslogan: "Un hermoso accidente.",
    descripcion: "Una joya olvidada en el rincón más profundo y oscuro del almacén. Envejecida en una barrica de whisky de las Lowlands, ofrece chocolate decadente, vainilla tostada, fruta especiada, una textura hipnótica y nuevas capas que aparecen en cada sorbo.",
    maridaje: ["Paté de hígado de pato", "Guiso de carnero", "Trufas de chocolate al kirsch"],
    consejo: "Déjala en madera todo el tiempo que te atrevas. Si puedes, olvídate de ella durante cuatro años."
  },
  29: {
    eslogan: "Stout intergaláctica. Intensa. Ahumada. Afrutada.",
    descripcion: "Nuestra cerveza más compleja: Tokyo* es una Imperial Stout elaborada con cantidades ingentes de maltas especiales, jazmín y arándanos rojos, con un dry hopping a cubos de nuestros lúpulos favoritos y un cuidadoso envejecimiento sobre virutas de roble francés tostado. Todo es cuestión de moderación. Todo con moderación, incluida la propia moderación...",
    maridaje: ["Rosbif a las hierbas con salsa de arándanos rojos", "Jamón asado con miel y salsa de frutos negros", "Pastel de frutos negros"],
    consejo: "En caso de duda, divide la malta en dos y haz un doble macerado. Macera y recoge, limpia, y vuelve a macerar y recoger. No te molestes en lavar el grano: no quieres más agua ahí dentro. Mantén la fermentación algo más cálida de lo habitual, entre 21 y 23 °C, y no te asustes si tarda un mes..."
  },
  30: {
    eslogan: "¿Quién ha pedido la levadura belga?",
    descripcion: "El viejo mundo se encuentra con el nuevo en esta mezcla transatlántica de ingredientes. El carácter belga se integra con la resina y el pomelo, y la piña y el plátano redondean una avalancha desenfrenada de lúpulos afrutados.",
    maridaje: ["Mejillones con patatas fritas", "Curry verde tailandés", "Posset de limón"],
    consejo: "Acondiciónala en botella con un poco más de azúcar de lo normal para conseguir las auténticas burbujas finas belgas."
  },
  31: {
    eslogan: "Double IPA belga negra.",
    descripcion: "Elaborada cuando nuestros buenos amigos de Stone nos visitaron en 2009. Negra como el pecado, lupulada como el infierno: ningún nombre ha dado tanto en el clavo. La malta muy tostada es un lienzo precioso para el amargor salvaje del lúpulo, las agujas de pino y la ralladura de naranja.",
    maridaje: ["Crème brûlée de chocolate con frambuesas", "Rosbif con tomillo, romero y pimienta negra y judías verdes salteadas", "Hamburguesa de ternera Angus con queso"],
    consejo: "También hicimos dos versiones envejecidas en barrica: Bashah 2009 Highland Park and Black Raspberry Reserve y Bashah 2009 Imperial and Tayberry Reserve. Prueba a envejecerla en roble o con fruta para crear tu propia reserva."
  },
  32: {
    eslogan: "Ale lupulada sin alcohol.",
    descripcion: "Hacer una cerveza artesana llena de sabor con un 0,5 % no es fácil. Repleta de lúpulos Centennial, Amarillo, Columbus, Cascade y Simcoe, con un dry hopping llevado al límite y 55 IBU, Nanny State es una fuerza a tener en cuenta. Con una base de 8 maltas especiales, seducirá tus papilas y te dejará con ganas de más.",
    maridaje: ["Pasta con setas"],
    consejo: "Pon lúpulo en todas las fases: macerado, recogida del mosto, hervido y final del hervido. No hay mucho cuerpo de malta, así que cuanto más lúpulo, mejor."
  },
  33: {
    eslogan: "Súper Imperial Stout.",
    descripcion: "Esta cerveza trata de superar límites y de llevar la innovación cervecera a un nivel totalmente nuevo. Oscura y decadente: la ciruela, la melaza y el café tostado suenan más fuerte que en cualquier stout que hayas probado.",
    maridaje: ["Langosta Thermidor", "Foie gras a la sartén", "Chocolate blanco con vainilla"],
    consejo: "Este nivel de alcohol se puede alcanzar con un congelador doméstico. Usa un recipiente con un grifo cerca del fondo para sacar la cerveza concentrada sin congelar que queda bajo el hielo. Quizá tengas que repetirlo tres o cuatro veces."
  },
  34: {
    eslogan: "Belgian Blonde.",
    descripcion: "Trashy Blonde con un giro belga. El aceite de clavo, la manzana roja y una textura más seca la diferencian de su hermana mayor.",
    maridaje: ["Ensalada de pescado a la parrilla", "Bizcocho de ángel", "Pad thai"],
    consejo: "No tengas miedo de dejar subir la temperatura de fermentación un par de grados más para resaltar el carácter belga."
  },
  35: {
    eslogan: "Una cerveza digna de bigote.",
    descripcion: "Una cerveza de malta negra deliciosamente robusta, con un decadente sabor a cacao oscuro y seco que sirve de fondo tentador para los lúpulos Cascade.",
    maridaje: ["Revuelto de huevo con verduras", "Pizza margarita", "Tarta crujiente de frutos rojos"],
    consejo: "Si no encuentras Cascade muy fresco, sustitúyelo por Amarillo o Ahtanum."
  },
  36: {
    eslogan: "Wheat Stout negra y lupulada.",
    descripcion: "Pensamos que sería genial que Jeremy Moynier, de Stone Brewing Co., hiciera su propia cerveza mientras estaba aquí, decidiéndolo todo, hasta el nombre. El resultado es un lote especial de 20 hl de BlackDog, una stout de trigo oscura de 5,5 % con Columbus, Simcoe y Chinook y, por supuesto, mucho dry hopping.",
    maridaje: ["Enchiladas picantes de pollo con salsa de chile verde", "Tabla de chorizo ahumado y queso curado"],
    consejo: "Si empapas virutas de roble en bourbon y luego las infusionas en la cerveza, no solo tendrás un auténtico sabor a bourbon: ¡también subirá la graduación! Añade sal al gusto, pero con cuidado: en exceso arruinará el equilibrio."
  },
  37: {
    eslogan: "Imperial Ale explícita. Cítrica. Resinosa. Intensa.",
    descripcion: "Con una carga triple de los lúpulos norteamericanos más grandes que ha creado la humanidad, sostenida por una base de malta caramelo, esta cerveza es profunda, astringente y resinosa, y lleva la lupulina al extremo. No hay nada inescrutable, ningún misterio en su historia. No busca que la entiendan. Es una cerveza incapaz de sentir empatía: solo sobrecarga de lúpulo.",
    maridaje: ["Alitas picantes con salsa de queso azul", "Vieiras a la sartén con salsa de chile", "Tarta de queso cremosa con chocolate y caramelo"],
    consejo: "¡Lleva tanto lúpulo que puede romperte el equipo! Ten cuidado al final del trasvase para no arrastrar demasiado sedimento al fermentador."
  },
  38: {
    eslogan: "IPA para devotos.",
    descripcion: "Esto es una IPA amplificada: el estilo más evocador de la resistencia artesana con el volumen fuera de escala. Lupulada en el hervidor, en seco y en frío para lograr un aroma profundo a fruta, resina y especias. Un ataque total a tus papilas mientras el líquido, increíblemente suave, ofrece un crescendo de malta, miel, aceites de lúpulo y un torpedo de amargor que dura y dura.",
    maridaje: ["Ensalada de albaricoque a la brasa", "Reblochon entero al horno", "Crème brûlée de caramelo salado"],
    consejo: "Hará falta una buena inversión en equipo para bajar la cerveza a -40 °C y retirar suficiente agua. Antes de embotellar, infusiona la cerveza final con un puñado de tus lúpulos americanos favoritos durante 12 horas."
  },
  39: {
    eslogan: "Red Ale existencial.",
    descripcion: "Una fusión de sabores de malta caramelo y contundentes lúpulos de Nueva Zelanda. Una cerveza fácil de beber a la que hincarle el diente.",
    maridaje: ["Pastrami", "Sándwich de queso suizo y rábano picante", "Cheddar curado con chutney de cebolla y pasas", "Crocante de cacahuete"],
    consejo: "Muele la malta lo más cerca posible del momento de elaborar. Cuanto más fresca, más intensos serán los sabores a caramelo del mosto."
  },
  40: {
    eslogan: "Amber Bitter con lúpulos del Pacífico.",
    descripcion: "La primera cerveza que hicimos en 2009 en nuestra nueva sala de cocción de 5000 litros de Fraserburgh. Tiene la malta y el cuerpo de una bitter inglesa, pero el corazón y el alma de los vibrantes lúpulos cítricos estadounidenses.",
    maridaje: ["Bombones de haggis", "Pollo asado con romero y limón", "Galletas de avena y arándanos rojos"],
    consejo: "Asegúrate de que los lúpulos estén bien desmenuzados y mezclados al añadirlos para el aroma. El mosto no está hirviendo, así que no los remueve. Si no se infusionan bien, no tendrás el máximo sabor."
  },
  41: {
    eslogan: "Belgian Quad infusionada con vainilla.",
    descripcion: "Hecha con la levadura de una botella de Westvleteren 12 y envejecida con vainas de vainilla. Solo en botellas de 375 ml. Edición limitada de 3200 botellas. La primera de nuestra serie Abstrakt.",
    maridaje: ["Langosta al horno con mantequilla tostada", "Crumble de manzana con natillas", "Tarta de zanahoria y café"],
    consejo: "Para aprovechar la levadura de otra cerveza acondicionada en botella, prepara un starter con un poco de mosto y hazla crecer. Cuando haya fermentado 1 litro, puede pasar directamente a tu mosto para iniciar la fermentación principal."
  },
  42: {
    eslogan: "Scotch Ale envejecida en barrica de whisky.",
    descripcion: "Scotch Ale imperial envejecida en barrica de whisky. La cerveza perfecta para cuando llueve de lado. Regaliz, ciruela y pasas templan el alcohol y dan una cerveza capaz de mantener a raya el frío escocés.",
    maridaje: ["Kedgeree", "Caldo escocés con pan de masa madre", "Clootie dumpling"],
    consejo: "La auténtica miel de brezo añade una preciosa nota floral imposible de conseguir de otra forma."
  },
  43: {
    eslogan: "IPA rosa, ahumada y vibrante.",
    descripcion: "Hardcore IPA con frambuesas, envejecida en barricas de Caol Ila. Con cuerpo y cautivadora, su robusta base de malta aporta una primera capa de miel, canela y galleta. Pronto entran en acción las bayas escocesas, con un tira y afloja entre lo dulce y lo ácido. Cuando la cerveza se desliza por la lengua, los lúpulos exigen tu atención y la consiguen. Con 100 IBU, el amargor golpea el fondo de la garganta mientras los sabores resinosos y de piel de naranja especiada dan profundidad a la fruta.",
    maridaje: ["Queso azul fuerte", "Cranachan", "Salchichas picantes al estilo de Chicago"],
    consejo: "Empapa virutas de roble en whisky Caol Ila para conseguir el carácter de la barrica. Congela las frambuesas antes de añadirlas a la fermentación secundaria."
  },
  44: {
    eslogan: "Arte líquido.",
    descripcion: "Elaborada para el 10.º aniversario de la Tate Modern. Una cerveza de estilo saison con jengibre y piel de naranja. Edición muy limitada de 4000 botellas con corcho y bozal, con una etiqueta serigrafiada diseñada por Johanna Basford. Solo disponible en la Tate Modern.",
    maridaje: ["Sopa tom yum", "Curry de pollo encurtido al estilo de Andhra", "Tarta de caramelo de mantequilla"],
    consejo: "Para un golpe fresco y picante, pon también un poco de jengibre en el acondicionamiento en frío."
  },
  45: {
    eslogan: "Imperial Red Ale con triple dry hopping.",
    descripcion: "La segunda entrega de la serie conceptual Abstrakt. Todas las ventajas de una red ale con malta y galleta, cubierta de toneladas de lúpulo. Recomendamos envejecerla 6 meses. Prueba una ahora y guarda otra para después.",
    maridaje: ["Ensalada de endivias con gorgonzola fuerte", "Solomillo con ensalada fresca", "Peras escalfadas con canela"],
    consejo: "Dejar mucho lúpulo en contacto con la cerveza durante demasiado tiempo creará sabores no deseados. En caso de duda, trasiega a otro recipiente y añade más lúpulo. Sigue añadiendo azúcar hasta alcanzar la graduación."
  },
  46: {
    eslogan: "Una Double IPA especial para nuestros amigos daneses.",
    descripcion: "Elaborada para los maniacos de la cerveza de Dinamarca, esta Double IPA vibraba con kumquat, kiwi y piel de naranja, todo unido por un cuerpo de malta con notas de panal.",
    maridaje: ["Salami en lonchas gruesas sobre pan de tigre", "Pastel de cerdo con chile", "Crumble de pera escalfada y queso azul"],
    consejo: "Aquí es mejor pasarse con la levadura para asegurarse de que la cerveza fermente del todo."
  },
  47: {
    eslogan: "Imperial Stout con café, mucho cacao y chile.",
    descripcion: "Imperial Stout elaborada con café, cacao, chiles naga (los más picantes del mundo) y levadura de champán. Posiblemente nuestra Abstrakt más aclamada hasta la fecha.",
    maridaje: ["Machaca de ternera en tortillas de maíz", "Tarta de chile y chocolate negro", "Queso Époisses"],
    consejo: "Asegúrate de poder retirar el café, el cacao y los chiles de la cerveza cuando los sabores estén en su punto."
  },
  48: {
    eslogan: "Alquimia oscura y enigmática.",
    descripcion: "Elaborada por primera vez en 2010, Alice Porter volvió como cerveza de temporada en 2015. Se creó para la boda de la Alice Porter de carne y hueso con el rey de la cerveza de Leeds, Matt Gorecki.",
    maridaje: ["Hamburguesa de ternera con beicon y cheddar ahumado con manzano", "Camembert con ajo asado", "Trufas de parmesano"],
    consejo: "La adición de lúpulo Sorachi Ace al final del hervido da un sutil sabor a vainilla que ayuda a aligerar la cerveza."
  },
  49: {
    eslogan: "Scotch Ale navideña.",
    descripcion: "Una Scotch Ale decadente de 4,5 % elaborada con miel de brezo escocesa. Una cerveza robusta, con mucha malta y mucho sabor, y con una graduación que permite beberla todo el día (de Navidad). Santa Paws es nuestro antídoto contra el caos de las fiestas. Todos los sabores del pudin de Navidad en forma líquida.",
    maridaje: ["Sopa de cebolla francesa", "Faisán estofado", "Salsa de caramelo y chocolate caliente"],
    consejo: "La malta Weyermann ahumada con haya da a la cerveza un delicado carácter ahumado."
  },
  50: {
    eslogan: "Imperial Stout de cranachan.",
    descripcion: "Esta Imperial Stout se inspira en el famoso postre escocés y se elaboró con una montaña de maltas oscuras, mucha avena, miel de brezo escocesa y frambuesas locales. Después pasó a barricas de roble para madurar durante 6 meses.",
    maridaje: ["Cheddar curado con chutney de miel y frambuesa", "Estofado de ternera con verduras de invierno y un toque de miel", "Parfait escocés de cranachan con frambuesa"],
    consejo: "La lactosa, o azúcar de la leche, no fermenta. Añade una textura cremosa a la cerveza. Experimenta con distintos tipos de miel para variar el perfil de sabor."
  },
  51: {
    eslogan: "Imperial Stout en colaboración.",
    descripcion: "Colaboración especial entre Nøgne Ø, Mikkeller y BrewDog, con una receta basada en las grandes stouts de los tres: Nøgne Ø Dark Horizon, Mikkeller Black y BrewDog Tokyo*.",
    maridaje: ["Solomillo con aceite de trufa", "Falda de ternera dulce y melosa", "Fondant de chocolate y cerezas negras"],
    consejo: "Alarga todo lo posible el macerado para obtener el máximo de azúcares fermentables. Hierve durante más tiempo para evaporar agua y concentrar más el azúcar."
  },
  52: {
    eslogan: "Imperial Stout belga.",
    descripcion: "Imperial Stout belga envejecida sobre coco tostado y cacao. La levadura belga aporta una dimensión totalmente nueva al estilo: una cerveza que recuerda a una nube tostada sobre las brasas y bañada en chocolate negro. Tremendamente seductora y envolvente, esta cerveza más negra que la medianoche se sirve con una espuma color café tan densa que casi podrías ponerte de pie encima, y deja un encaje épico en el vaso.",
    maridaje: ["Venado con virutas de cacao", "Tarta invertida de manzana", "Pastel de toffee y nubes"],
    consejo: "Añade el coco y las virutas de cacao después de la fermentación primaria y déjalos infusionar al menos 6 meses a baja temperatura."
  },
  53: {
    eslogan: "Cerveza sofisticada a lo Bergman.",
    descripcion: "Una Double IPA con moras de los pantanos añadidas en el tanque de acondicionamiento. Una cosa es segura: esta Double IPA de inspiración sueca no es tan inocente como parece. A un cuerpo seductor de maltas intensas y una cantidad generosa de lúpulos Citra, Nelson Sauvin y Bramling Cross se suman moras escandinavas frescas que le dan su final ácido.",
    maridaje: ["Cangrejos de río con mantequilla de chile y cilantro", "Smörgås con crema", "Bizcocho de cardamomo con azúcar glas y mermelada de mora de los pantanos"],
    consejo: "Añade las moras de los pantanos al trasegar la cerveza tras la fermentación primaria. Tritúralas hasta hacer una pasta para extraer el máximo sabor."
  },
  54: {
    eslogan: "Serie IPA de un solo lúpulo - 2011.",
    descripcion: "El bueno de Bramling Cross es elegante, refinado, seguro, (aburrido) y discreto. Discreto, claro, hasta que lupulas una cerveza a lo bestia con él. Este es un Bramling Cross reinventado que muestra lo que se puede hacer con lúpulos ingleses si usas suficiente cantidad. El pobre suele perderse en un triste torrente de brown ales conformistas hechas por cerveceros adormilados. Pero ya no. Esta cerveza demuestra que los lúpulos británicos tienen alma: es un alboroto de moras, peras y ciruelas. Me recuerda a la mermelada de mora, manzana y jengibre que hacía mi abuela.",
    maridaje: ["Tarta templada de moras", "Fish and chips con vinagre", "Curry korma aromático con naan de limón y ajo"],
    consejo: "Conseguir un buen Bramling Cross es clave. La mayoría de los lúpulos ingleses se venden en flor (no en pellets), así que usar lúpulo fresco, cerca de la cosecha (septiembre), dará a esta cerveza la intensidad justa de frutos negros."
  },
  55: {
    eslogan: "Serie IPA de un solo lúpulo – 2011.",
    descripcion: "El noroeste del Pacífico de Estados Unidos es la cuna del lúpulo Citra. América no es solo animadoras, una versión tonta del fútbol, vaqueros con goma y hamburguesas con queso. Allí cultivan lúpulos extraordinarios, y Citra es un ejemplo brutal que encarna todo lo bueno de los lúpulos americanos y algo más. Difícil de resistir, esta cerveza va cargada de cítricos descarados, pomelo, naranja, pino resinoso y toques de grosella negra. Endiabladamente adictiva.",
    maridaje: ["Salmón con limón y hierbas", "Cheddar curado con chutney de mango", "Tacos de pollo desmenuzado con pico de gallo"],
    consejo: "Otro lúpulo que hay que tratar con respeto. Si te pasas en el hervidor o en el dry hopping, la cerveza se convertirá en un desastre con sabor a ajo."
  },
  56: {
    eslogan: "Serie IPA de un solo lúpulo – 2011.",
    descripcion: "Nelson es un lúpulo de los que se aman o se odian. Nos parece bien: si quisiéramos contentar a todo el mundo, estaríamos haciendo Fosters. Afilado como una cuchilla, este lúpulo neozelandés se abre paso entre tus papilas y es brutalmente resinoso; casi te raspa la lengua con su intenso sabor a maracuyá. Tiene una enorme profundidad de fruta tropical, con grosella espinosa astringente equilibrada por la robusta base de malta. Echa otra gamba a la barbacoa, colega, y listo. Nueva Zelanda está cerca de Austria, ¿no?",
    maridaje: ["Ensalada de halloumi a la parrilla con vinagreta de naranja y granada", "Camembert al horno con ajo ahumado y galletas saladas de trigo con sal y pimienta", "Pastelitos de cangrejo con salsa de crema de limón y hierbas"],
    consejo: "Nelson es un lúpulo increíble en la proporción correcta. En exceso, la cerveza empezará a saber a cebolla y ajo."
  },
  57: {
    eslogan: "Serie IPA de un solo lúpulo - 2011.",
    descripcion: "¿Un lúpulo que sabe a chicle? ¿En serio? Nosotros tampoco lo creíamos. ¡Pero es verdad! Es un lúpulo único, un auténtico cabronazo. Alimonado, profundo y terroso, con una suavidad que disimula su potencia. Es alimonado como un limón que antes estaba enfadado y ahora está cansado de tanta rabia. Este lúpulo de origen japonés se disfruta más intentando hacer sushi con tu pez de colores o convenciendo a tu novia (o novio) de que se disfrace de geisha en San Valentín.",
    maridaje: ["Sashimi", "Salmón a la parrilla con mantequilla de hierbas y cítricos", "Cabello de ángel con albahaca, limón, piñones y pollo a la parrilla"],
    consejo: "Sorachi Ace es un lúpulo que hay que manejar con cuidado. En exceso, tu cerveza puede saber a pepinillos con eneldo y limón."
  },
  58: {
    eslogan: "Imperial Pilsner de los blogueros.",
    descripcion: "Una Imperial Pilsner en colaboración con escritores de cerveza. Tradición. Homenaje. Revolución. Queríamos mostrar la impresionante base de la tradición cervecera checa, el noble lúpulo Saaz, y también quitarnos el sombrero ante las cervezas modernas que nos hacen vibrar y la gente que las crea.",
    maridaje: ["Ensalada vietnamita de calamar", "Mazorca a la brasa con mantequilla de pimentón", "Tarta de fresa y ruibarbo"],
    consejo: "Asegúrate de tener un starter de levadura lo bastante grande para completar la fermentación y el lagering con éxito."
  },
  59: {
    eslogan: "Pilsner con lúpulo Citra.",
    descripcion: "Elaborada por Pivovar Group en BrewDog para sus propios bares: Pivo en Leeds, Sheffield Tap en Sheffield y Euston Tap en Euston. Después maduró en frío 2 meses y se le hizo un dry hopping con Citra.",
    maridaje: ["Queso havarti", "Pollo frito con especias cajún", "Cuadraditos de limón"],
    consejo: "Haz el dry hopping tres días antes de envasar para conseguir el sabor a lúpulo más fresco posible."
  },
  60: {
    eslogan: "Imperial Wheat Beer.",
    descripcion: "Imperial Wheat Beer / Weizenbock elaborada por un alemán nostálgico con pantalones de cuero. Piensa en pan de plátano, chicle y David Hasselhoff.",
    maridaje: ["Hamburguesa de portobello a la parrilla", "Salchichas de pollo con puré cremoso", "Tarta de merengue con caramelo y plátano"],
    consejo: "Si te cuesta conseguir esa auténtica retención de espuma, sube la temperatura del macerado a unos 70 °C."
  },
  61: {
    eslogan: "Imperial Black IPA.",
    descripcion: "Nuestra sexta Abstrakt: esta Imperial Black IPA combinaba maltas oscuras con un triple dry hopping monumental, con un equipo de estrellas formado por algunos de nuestros lúpulos americanos favoritos. Tostada y resinosa.",
    maridaje: ["Lomo de venado con polvo de café", "Costillas de ternera al estilo de Memphis", "Brownies de chocolate y naranja"],
    consejo: "Hierve hasta alcanzar la densidad inicial deseada (unos 17 litros)."
  },
  62: {
    eslogan: "Ale de trigo de estilo americano con bayas de enebro.",
    descripcion: "Una variante de la Bad Pixie de 2008, pero con más lúpulo. Al cambiar la piel de limón por Ahtanum conseguimos un golpe vibrante, floral y cítrico que equilibra la ligera acidez del trigo. Seca y efervescente, es perfecta para el único día de verano de Escocia.",
    maridaje: ["Rollmops de arenque", "Schnitzel de pollo", "Gelatina de ginebra y flor de saúco"],
    consejo: "Tritura un momento las bayas de enebro en un robot de cocina para romperlas; si no, pueden atascar el fermentador."
  },
  63: {
    eslogan: "La cerveza más fuerte del mundo.",
    descripcion: "The End of History: el nombre viene de la famosa obra del filósofo Francis Fukuyama. Es a la cerveza lo que la democracia a la historia. La definición de complejidad. Lo floral, el pomelo, el caramelo y el clavo se intensifican con el calor del alcohol.",
    maridaje: ["Paloma torcaz asada con morcilla", "Solomillo de venado con salsa de enebro", "Bizcocho de albaricoque y coco"],
    consejo: "Esta tendrás que bajarla nada menos que hasta -70 °C. La taxidermia no es opcional."
  },
  64: {
    eslogan: "Imperial Red Ale.",
    descripcion: "La hermana mayor de 5AM Saint. El dry hopping con Chinook dio a Hops Kill Nazis un carácter de lúpulo estadounidense potente y reconocible al instante: enormes aromas resinosos (piensa en una secuoya gigante) con un filo amargo de pomelo. Las maltas caramelo aportan sabores a toffee y azúcar quemado, una base grande y compleja que sostiene el intenso lupulado.",
    maridaje: ["Ensalada de rúcula con almendras garrapiñadas y queso azul", "Pollo tikka Madrás", "Tarta de nueces pecanas"],
    consejo: "El rojo es un tono difícil de conseguir en una cerveza. Experimenta con distintas cantidades de malta Crystal para ajustar el color."
  },
  65: {
    eslogan: "Stout picante elaborada por el equipo del bar de Aberdeen.",
    descripcion: "Inventada y elaborada por Dan Bloxham, digan lo que digan los demás. Una stout de estilo estadounidense, amarga y de cuerpo medio, con la calidez del wasabi, un sutil toque terroso y una pizca de salsa de soja.",
    maridaje: ["Rollitos de sushi California con cangrejo fresco y soja con wasabi", "Estofado tailandés de ternera con chile y cilantro", "Bizcocho jugoso de zanahoria y cilantro"],
    consejo: "En el macerado, empieza solo con maltas pálidas y añade los copos de avena en la segunda mitad. Si no encuentras wasabi auténtico, usa rábano picante para conseguir ese calor en la cerveza."
  },
  66: {
    eslogan: "Lager fermentada en el océano.",
    descripcion: "Dicen que basta una gota para calmar la más feroz de las tormentas. Un equilibrio de dulce, salado y umami, cítricos, pícea y caramelo. Fermentada en el fondo del mar del Norte, que resulta tener la temperatura perfecta para que fermenten las lager.",
    maridaje: ["Bacalao a la sal con mantequilla de limón y eneldo", "Pastel de ternera, ostras y cerveza", "Tarta de manzana y romero"],
    consejo: "Mantén la temperatura de fermentación lo más estable posible para que la levadura lager haga lo suyo."
  },
  67: {
    eslogan: "Imperial Brown Ale envejecida en barricas de vino tinto español.",
    descripcion: "Una Imperial Ale decadente, robusta y envolvente. Una montaña rusa de bayas endiabladas, vainilla suave, nubes tostadas y gominolas; malta caramelo equilibrada con un amargor moderado y un filo tostado.",
    maridaje: ["Hígado de ternera con cebolla confitada", "Coq au vin", "S'mores"],
    consejo: "Cuidado con que se atasque la recogida del mosto. Este macerado lleva muchas maltas especiales que pueden dar problemas si llegan a las placas de filtrado."
  },
  68: {
    eslogan: "Imperial Brown Ale envejecida en barricas de ron.",
    descripcion: "AB:18 empezó su vida como Imperial Brown Ale antes de que la bombardeáramos con tayberries y frambuesas moradas escocesas y la encerráramos dos años en barricas de ron, que le aportaron intensos sabores a fruta negra y la calidez del roble.",
    maridaje: ["Arenques ahumados con huevos escalfados", "Paletilla de cordero a fuego lento con salsa de menta", "Cobbler de manzana y grosella negra"],
    consejo: "Mezcla la cerveza envejecida con una black ale recién hecha, en proporción 70-30, para añadir estallidos de grosella negra y cítricos."
  },
  69: {
    eslogan: "English India Pale Ale.",
    descripcion: "Recrea las IPA épicas que en el siglo XIX hacían la monumental travesía por mar de Inglaterra a la India. De cuerpo medio, con un perfil de malta complejo respaldado por un amargor intenso y el carácter amaderado y terroso del lúpulo inglés.",
    maridaje: ["Jamón glaseado con miel y zanahorias asadas picantes", "Cheddar curado con chutney picante", "Cobbler de melocotón"],
    consejo: "En cervezas con tanta malta, merece la pena comprobar una cucharada del macerado con un poco de solución de yodo. Así sabrás si todo el almidón se ha convertido en azúcares fermentables. Si el color es muy oscuro, alarga el macerado 10 minutos y vuelve a comprobarlo."
  },
  70: {
    eslogan: "Russian Imperial Stout.",
    descripcion: "Esta stout del viejo mundo recrea a la perfección las de exportación de antaño, elaboradas con fuerza imperial para que no se congelaran al cruzar el mar Báltico hacia el nevado Moscú. Con mucho cuerpo y enormes sabores a chocolate, café y tostado, emplea varios lúpulos que aportan amargor y complejidad suficientes para equilibrar el gran dulzor de la malta y los intensos sabores a moca y melaza.",
    maridaje: ["Filete sellado con salsa de pimienta", "Queso azul fuerte con galletas de avena", "Tarta de queso y chocolate"],
    consejo: "Añade la malta chocolate al terminar el macerado, cuando empieces a lavar el grano. Extraerás sabor y color, pero evitarás que pasen taninos ásperos al mosto."
  },
  71: {
    eslogan: "Imperial Porter envejecida en ron - Colaboración con Lost Abbey.",
    descripcion: "Nuestra primera cerveza envejecida en barricas de ron: Lost Dog es una Imperial Porter en colaboración con nuestros amigos de Lost Abbey. La cerveza base estaba llena de notas de toffee, chocolate y tostado, equilibradas con un sutil lúpulo especiado. Las barricas de ron añaden un toque cálido de vainilla especiada.",
    maridaje: ["Brochetas de ternera satay", "Pastel de venado y arándanos rojos", "Pastel de moras y moca"],
    consejo: "Envejecer en barrica sube la graduación. Para imitar las barricas de ron, empapa virutas de roble en ron y añádelas a la cerveza mientras madura."
  },
  72: {
    eslogan: "Imperial Stout rubia deconstruida.",
    descripcion: "Los sabores y aromas que esperarías de una stout, pero sin maltas oscuras. La textura plena viene del trigo y la avena, mientras que la malta ahumada y los ingredientes especiales aportan los sabores complejos que normalmente dan las maltas muy tostadas.",
    maridaje: ["Vieiras caramelizadas con puré de manzana quemada", "Pollo cajún ennegrecido", "Blondies con salsa de chocolate"],
    consejo: "Añade todos los ingredientes especiales al fermentador cuando termine la fermentación. No tengas miedo de ir poco a poco y probar sobre la marcha. En el macerado, empieza con la malta pálida y después mezcla todas las maltas de manera uniforme. Añade los copos de avena en la segunda mitad."
  },
  73: {
    eslogan: "Imperial Stout de ron y pasas.",
    descripcion: "Elaborada en 2010 por Chris Sartori, de Stone Brewing Company. Una stout de chocolate negro con final de fruta negra seca. Simcoe aporta amargor con sutiles notas afrutadas que contrastan con un perfil de malta cargado de chocolate y café. El final es cálido, con vainilla e intensa profundidad de fruta negra.",
    maridaje: ["Conejo estofado con ciruelas pasas", "Queso gouda", "Trufas de chocolate negro"],
    consejo: "Aparta un poco de mosto durante la recogida, infusiona en él las pasas y después aplástalas. Así soltarán sus aromas a fruta negra en el mosto."
  },
  74: {
    eslogan: "La Black IPA de los accionistas.",
    descripcion: "Elaborada en la jornada cervecera para accionistas de nuestra fábrica de Fraserburgh. Con un enorme dry hopping y envejecida sobre virutas de roble tostado, esta IPA era un alboroto de limón, vainilla y malta tostada.",
    maridaje: ["Hamburguesa clásica americana con queso", "Barritas de chocolate con chile"],
    consejo: "Implica a tantos Equity Punks como puedas. Puedes tostar las virutas de roble tú mismo en un horno."
  },
  75: {
    eslogan: "Imperial Stout de cereza envejecida en barrica.",
    descripcion: "Una Imperial Stout de cereza envejecida en barricas de whisky que antes tuvieron jerez. Basada en el clásico postre alemán Selva Negra. Sabores intensos a cereza, ciruela, pasas y grosella, unidos a chocolate amargo, espresso y un carácter con cuerpo de café con nata.",
    maridaje: ["Paté de faisán", "Pato asado con glaseado de cereza", "Tarta de chocolate con compota de frutos negros"],
    consejo: "Para imitar el envejecimiento en barrica de jerez, empapa virutas de roble en jerez durante 48 horas e infusiónalas en la cerveza al terminar la fermentación primaria."
  },
  76: {
    eslogan: "India Pale Ale de un solo lúpulo.",
    descripcion: "Una edición especial de nuestra serie IPA is Dead: IPA is Dead Simcoe. Lupulada hasta el infierno con lúpulos cítricos de amargor y aroma de la costa oeste de Estados Unidos. Amarga, con naranja, mandarina y flores, esta IPA muestra lo mejor del oeste.",
    maridaje: ["Pollo asado a la cerveza", "Pizza de jamón y piña", "Bizcocho de chocolate con salsa de naranja"],
    consejo: "Consigue el Simcoe más fresco para obtener el mejor perfil."
  },
  77: {
    eslogan: "Porter agresiva con dry hopping.",
    descripcion: "Una avalancha de lúpulos de varios continentes da a esta porter un aroma complejo, especiado, resinoso y cítrico, con una enorme carga de malta como contrapunto tostado. Si profundizas en el sabor, aparecen toffee de panal, chocolate amargo y toques de humo de leña.",
    maridaje: ["Hamburguesa de ternera con queso azul", "Costillas glaseadas", "Bizcocho de chocolate"],
    consejo: "Macera a mayor temperatura para dejar más azúcares no fermentables en el mosto. Así la porter tendrá un perfil más dulce."
  },
  78: {
    eslogan: "Una fusión épica de la vieja Bélgica, la nueva ola americana y el whisky escocés.",
    descripcion: "Esta receta es para la base de Belgian Tripel. Una mezcla de dos enormes cervezas envejecidas en roble: mitad Belgian Tripel muy lupulada y mitad Triple India Pale Ale. Ambas pasaron dos años en barricas de whisky de grano y, al mezclarlas, cada una aporta su carácter. La Belgian Tripel llega cargada de ésteres complejos, especiados y afrutados, y de un contundente lúpulo cítrico.",
    maridaje: ["Pastelitos de cangrejo con cilantro y chile", "Ensalada de queso de cabra con nueces, rábano y naranja sanguina", "Bizcocho de pistacho"],
    consejo: "Elabora el doble de Belgian Tripel de la que pensabas envejecer: ¡sola también está increíble!"
  },
  79: {
    eslogan: "Barley Wine - Colaboración con 3 Floyds.",
    descripcion: "Esta Barley Wine americana de edición limitada se elaboró en colaboración con la cervecera 3 Floyds. Tenía la calidez, el alcohol y el humo de un whisky de Islay, con la malta dulce y el amargor devastador de una Barley Wine. El humo de turba destaca, respaldado por un perfil de lúpulo complejo y afrutado.",
    maridaje: ["Tabla de quesos con Stilton azul", "Tarta de chocolate negro amargo", "Chili de ternera con chile Scotch bonnet"],
    consejo: "Para aumentar el carácter ahumado de esta Barley Wine, busca madera ahumada o barricas de whisky en las que envejecerla."
  },
  80: {
    eslogan: "India Pale Ale de un solo lúpulo – 2012.",
    descripcion: "Challenger es conocido por sus características herbales y afrutadas. Cuando se usa solo en una cerveza como IPA is Dead, aporta ligeras notas amaderadas, toques florales y un delicado té verde, junto a notas cítricas más reconocibles. Como lúpulo de doble uso, también ofrece un gran potencial de amargor, ideal en una IPA seca y amarga.",
    maridaje: ["Pastel de ternera y cebolla caramelizada", "Khua kling de pollo (curry tailandés seco)", "Bizcocho de limón glaseado"],
    consejo: "El lúpulo Challenger viene de granjas inglesas: intenta conseguir lúpulo fresco, sin secar, y haz una cerveza de lúpulo húmedo."
  },
  81: {
    eslogan: "India Pale Ale de un solo lúpulo – 2012.",
    descripcion: "Con todo el intenso sabor tropical que esperarías del australiano Galaxy, esta cerveza respalda un fuerte aroma y sabor cítrico con un fondo suave de maracuyá y mango. Chispeante y dulce, pero no demasiado, Galaxy tiene un carácter afrutado, suave y acogedor.",
    maridaje: ["Curry tailandés de pollo con chile verde y hierba limón", "Cheddar curado con galletas saladas", "Galletas de jengibre y ralladura de naranja"],
    consejo: "Usa Galaxy fresco para conseguir el mejor sabor."
  },
  82: {
    eslogan: "India Pale Ale de un solo lúpulo – 2012.",
    descripcion: "HBC 369 aporta intensos sabores afrutados con una finísima capa de caramelo por encima. HBC 369 (el lúpulo) puede dar notas de arándanos, pera y puede que hasta boniato. HBC 369 (la cerveza) era equilibrada: un solo lúpulo aportaba un aroma complejo y un amargor seco.",
    maridaje: ["Fajitas picantes de ternera y jalapeño", "Maíz picante a la parrilla con queso feta", "Tarta de arándanos"],
    consejo: "¡HBC 369 se conoce ahora como Mosaic!"
  },
  83: {
    eslogan: "India Pale Ale de un solo lúpulo – 2012.",
    descripcion: "El limón y la lima destacan en esta cerveza lupulada, acompañados de frutas tropicales para un sabor muy redondo y satisfactorio. Motueka es un lúpulo que hemos usado en muchísimas recetas; tiene resina suficiente para equilibrar su intenso carácter afrutado.",
    maridaje: ["Pad thai de tofu con zumo de lima y cilantro", "Tacos de pescado con aguacate", "Tarta de lima"],
    consejo: "Cuidado con las adiciones de Motueka. Tiene un intenso carácter cítrico que suele suavizarse combinándolo con otros lúpulos."
  },
  84: {
    eslogan: "Pegada de la costa oeste. Cítrica. Viva. Brillante.",
    descripcion: "Nuestra West Coast IPA de estilo californiano tiene ligeras notas de toffee y caramelo sobre malta de galleta, que sostienen un enorme aroma cítrico y fresco, con hierba limón, ralladura de lima y piel de pomelo, además de notas tropicales, cortesía de unos potentes lúpulos estadounidenses.",
    maridaje: ["Tacos de pescado al estilo de Baja California", "Pollo jerk", "Crumble de manzana"],
    consejo: "Puede ser tentador echarle aún más lúpulo a Dead Pony Club, pero prueba a añadir un poco más en cada elaboración en vez de pasarte la primera vez."
  },
  85: {
    eslogan: "El nuevo negro. Tostada. Lupulada. Afrutada.",
    descripcion: "Una bomba de lúpulo oscura que combina los excesos de malta de una stout con la carga insaciable de lúpulo de una IPA. Primero, grosella negra especiada y caramelo; después, un final amargo y afilado con pomelo y resina. Seca, amarga e intensa: es ante todo una IPA con un cambio de imagen a base de malta oscura. Nació como una IPA solo con Simcoe, y hemos experimentado añadiendo un poco de Cascade y Mosaic para darle más profundidad.",
    maridaje: ["Langostinos a la parrilla con salsa de chile y lima", "Hamburguesa con queso azul", "Bizcocho de chocolate y jengibre sin harina"],
    consejo: "El objetivo es hacer una cerveza negra que sepa a IPA. No te pases con las maltas negras o tostadas para lograr el color: ocultarían demasiado el precioso sabor cítrico y tropical del Simcoe. Puede que cueste encontrar Carafa, pero te dará un gran color sin los típicos sabores tostados y astringentes."
  },
  86: {
    eslogan: "Triple IPA con triple lupulado.",
    descripcion: "Lo más lejos que puedes llevar una IPA: Anarchist Alchemist contiene el triple de malta y tres de nuestros lúpulos favoritos. Nelson Sauvin, Amarillo y Centennial aportan un abanico de sabores: fruta tropical, uva blanca, mandarina, pomelo, pino, naranja especiada... ¡y la lista sigue!",
    maridaje: ["Tarta de queso azul y cebolla", "Curry de cabra de Goa", "Arroz con leche con kumquats en almíbar"],
    consejo: "El mayor reto de esta cerveza es que fermente por completo. Mantén el macerado a 65 °C durante 90 minutos para lograr la máxima fermentabilidad. Usa levadura para densidades muy altas o levadura de champán para rematar los últimos puntos."
  },
  87: {
    eslogan: "Imperial Stout de aniversario con cacao, café y chile.",
    descripcion: "Nuestra stout de aniversario se basó en AB:04, una de nuestras cervezas más codiciadas. Cada año es un poco distinta, con sutiles variaciones debidas solo al entorno y a la fermentación. Lo que no cambia es el intenso chocolate negro, el café amargo y la calidez del chile de esta stout monumental.",
    maridaje: ["Ternera cajún ennegrecida", "Cheddar madurado en cueva", "Bizcocho de chocolate y chile sin harina"],
    consejo: "Ten mucho cuidado al macerar: con tanta malta puede costar lavar el grano. Añade miel en el hervido, y chile naga y vainilla durante la maduración (empápalos en un alcohol neutro para desinfectarlos)."
  },
  88: {
    eslogan: "American Pale Ale.",
    descripcion: "Esta Pale Ale directa, de estilo estadounidense, usa algunos de nuestros lúpulos favoritos sobre una base de malta tostada. La elaboramos con Sir Tom Hunter en nuestra fábrica de Fraserburgh. Si quieres darle un toque solidario a tu versión, comparte esta Pale Ale cítrica con tus amigos. O no, tú decides.",
    maridaje: ["Jalapeños a la parrilla rellenos de Monterey Jack", "Wrap de maíz a la barbacoa y ternera con especias para fajitas", "Churros con canela y chocolate blanco"],
    consejo: "Para que la cerveza quede más seca, macera a una temperatura algo más baja (62-63 °C): aumentará la proporción de azúcares fermentables."
  },
  89: {
    eslogan: "Una mezcla de dos Imperial Saison envejecidas en barrica.",
    descripcion: "Una de las cervezas más complejas que hemos intentado. Una mezcla de dos Imperial Saison envejecidas en barrica, una negra y otra roja, que después volvió a envejecer en barricas de ron: es una cerveza enorme e intrincada. Una base cálida y ahumada de pasas y ciruela, seguida de contundentes sabores a coco, menta y grosella negra. Hay un largo fondo de toffee de melaza, antes de que el final se oscurezca hacia el regaliz y el anís estrellado con un toque de dulzor de miel.",
    maridaje: ["Terrina de caza", "Pastel de frutas especiado", "Mousse de chocolate, cereza y avellana"],
    consejo: "Puede ser difícil lograr el equilibrio perfecto entre las dos cervezas. Prepara varias mezclas pequeñas con distintos porcentajes para ver cuál prefieres."
  },
  90: {
    eslogan: "India Pale Ale implacable. Lúpulo. Amargor. Lúpulo.",
    descripcion: "Lupulada más allá de donde se pueden medir los IBU: solo los paladares más curtidos superarán el amargor intensamente resinoso de Jack Hammer para llegar al pomelo, la ralladura de naranja y la malta seca de galleta que hay detrás. Podrías hacerla con menos lúpulo, pero, en serio, ¿para qué?",
    maridaje: ["Curry phall", "Burrito de cerdo con salsa de habanero, mango y chile", "Bizcocho de jengibre y pomelo"],
    consejo: "Ten en cuenta que probablemente sea la cerveza más lupulada que hagas en tu vida. Usa lúpulo fresco para un enorme golpe de pomelo. Ten todo lo demás en la despensa y compra el lúpulo lo último, lo más cerca posible del día de elaboración."
  },
  91: {
    eslogan: "India Pale Ale que mejora el rendimiento.",
    descripcion: "Never Mind the Anabolics: una India Pale Ale de 6,5 % elaborada con grandes cantidades de ingredientes naturales que mejoran el rendimiento. Creada para conmemorar los Juegos Olímpicos de 2012 y su alegre circo publicitario.",
    maridaje: ["Ensalada de pollo a la parrilla con beicon y aguacate", "Hummus de pimiento rojo con pan plano", "Bizcocho de té matcha"],
    consejo: "Mezcla los polvos hasta hacer una pasta antes de añadirlos al hervidor. Así evitarás que se formen grumos y tendrás todo el sabor."
  },
  92: {
    eslogan: "Imperial Scotch Ale con ron y pasas.",
    descripcion: "Envejecida en barrica de whisky con pasas empapadas en ron. Cálida, achocolatada y alcohólica, con un refrescante amargor resinoso y un fondo persistente de galleta tostada. El roble tostado es cortesía de las barricas, y los sabores especiados, dulces y de fruta negra vienen de las pasas al ron.",
    maridaje: ["Stroganoff de venado", "Perrito caliente con chili", "Tarta de queso con toffee y chocolate"],
    consejo: "Empapa virutas de roble en ron e infusiónalas en la cerveza para conseguir el acabado de barrica de ron."
  },
  93: {
    eslogan: "Imperial Black Belgian Ale.",
    descripcion: "Una Imperial Black Belgian Ale envejecida en viejas barricas de whisky escocés Invergordon, con montañas de frambuesas, tayberries y moras en cada una. Decadente, pero ligera y seca, sería una base fantástica para envejecer con casi cualquier fruta negra; usamos esas porque eran locales.",
    maridaje: ["Cordero tandoori con granada", "Solomillo Wellington con salsa de vino tinto", "Tarta de chocolate y frambuesa"],
    consejo: "No te preocupes demasiado por controlar la temperatura con la levadura belga: ¡basta con que no pase de 30 °C!"
  },
  94: {
    eslogan: "White IPA con Motueka.",
    descripcion: "Una White IPA elaborada con mucho trigo, fermentada con levadura belga y con un poco de cilantro para rematar. Ah, y esta lleva montañas de lúpulo Motueka. Y además, mucho dry hopping.",
    maridaje: ["Huevos rancheros", "Curry suave de pollo con cilantro y chile", "Panna cotta con salsa de naranja y frambuesa"],
    consejo: "El cilantro, en semilla o en polvo, se puede añadir en el hervido o al terminar la fermentación. Cada opción aporta características distintas a la cerveza."
  },
  95: {
    eslogan: "IPA herbal con cero IBU.",
    descripcion: "International Arms Race fue un nuevo tipo de colaboración y combate entre la cervecera artesana estadounidense Flying Dog y BrewDog. Las dos intentaron hacer una IPA sin absolutamente nada de lúpulo.",
    maridaje: ["Pollo a la parrilla con romero y tomillo", "Sopa ligera de verduras y hierbas con tostadas de centeno", "Helado de Earl Grey con salsa de lavanda"],
    consejo: "Deja infusionar las hojas de laurel más tiempo en el hervido para extraer algo de amargor. Es muy importante para equilibrar una cerveza que, si no, quedaría dulce."
  },
  96: {
    eslogan: "Black Barley Wine con jengibre, frambuesas y chipotle.",
    descripcion: "AB:11 es una Imperial Black Barley Wine elaborada con jengibre, frambuesas negras y chile chipotle. Una montaña rusa de 12,8 % con la viveza del jengibre y el ahumado del chipotle, unidos por la acidez de los frutos negros y el cuerpo decadente de una Black Barley Wine.",
    maridaje: ["Taquitos de ternera con mole picante", "Pato asado a las hierbas con salsa de frutas", "Bizcocho de chocolate negro y chile sin harina"],
    consejo: "Usa chipotle morita para añadir un sutil toque ahumado a la cerveza."
  },
  97: {
    eslogan: "Double IPA con moras.",
    descripcion: "Una versión escocesa de Hello My Name is Ingrid, con moras. La malta caramelo aporta dulzor para equilibrar la acidez de las moras, que pierden azúcar durante la fermentación.",
    maridaje: ["Jamón glaseado con miel y piña", "Alitas picantes con salsa de queso azul", "Tarta de moras con helado de vainilla"],
    consejo: "Para añadirlas fácilmente, congela las moras y deja que se descongelen. Así se convertirán en puré."
  },
  98: {
    eslogan: "Rye IPA - Colaboración con Flying Dog.",
    descripcion: "Un choque de reyes. Una base de malta con toffee especiado frente a un maremoto de lúpulos estadounidenses. Cítricos, nectarina y jugosas frutas tropicales se superponen en esta cerveza compleja.",
    maridaje: ["Enchiladas de frijoles negros y aguacate con mole", "Cheddar con especias mexicanas", "Tortitas con sirope de arce"],
    consejo: "Reparte bien el centeno y la caramalt por todo el macerado. Si se juntan en una zona, pueden atascar la recogida del mosto."
  },
  99: {
    eslogan: "India Pale Ale solo con Simcoe.",
    descripcion: "Piña, cítricos y papaya: hecha solo con Simcoe, Hoppy Christmas es una IPA antinavideña que evoca sabores de verano. Un poco de malta caramelo le da un punto de complejidad. Simcoe, posiblemente nuestro lúpulo favorito, lleva el peso: el pino, la fruta tropical y el amargor son sus especialidades.",
    maridaje: ["Pavo especiado con arándanos rojos", "Coles de Bruselas con sriracha", "Arroz con leche y jengibre"],
    consejo: "Consigue el Simcoe más fresco para obtener el mejor perfil."
  },
  100: {
    eslogan: "Prototipo de Cocoa Psycho envejecido en barrica.",
    descripcion: "Una receta temprana de Cocoa Psycho que nos encantó, pero que no encajaba con lo que buscábamos. Encerramos esta stout de chocolate y café dos años en barricas, que le dieron nubes tostadas, vainilla especiada, melaza y calidez alcohólica.",
    maridaje: ["Chili de ternera con cacao en polvo", "Beicon cubierto de chocolate negro", "Tiramisú con espresso intenso"],
    consejo: "Lleva una enorme cantidad de maltas tostadas. Ten cuidado de no pulverizarlas al molerlas."
  },
  101: {
    eslogan: "Russian Imperial Stout. Intensa. Decadente. Moca.",
    descripcion: "Las vainas de vainilla y las virutas de roble tostado redondean esta enorme Russian Imperial Stout, elaborada con una gran carga de malta, virutas de cacao y granos de café. Las maltas oscuras se combinan con Cascade para dar un amargor contundente, capaz de compensar el gran dulzor del chocolate.",
    maridaje: ["Falda de ternera ahumada y dulce, desmenuzada", "Venado en costra de espresso con salsa de cerezas negras", "Affogato con helado de vainilla"],
    consejo: "Pon el café y las virutas de cacao en una gasa y sumérgela en el mosto como una bolsita de té. Haz varias adiciones pequeñas y cortas: cuanto más tiempo los dejes, más aceites pesados se extraerán."
  },
  102: {
    eslogan: "Lager con dry hopping.",
    descripcion: "Una Session Pilsner con dry hopping. Con un 4,2 %, esta lager de tono ámbar tiene un golpe de malta, con el carácter tostado de la Munich y un ligero dulzor de caramelo. A partir de ahí, da un giro brusco hacia el lúpulo, con clásicos estadounidenses cargados de cítricos.",
    maridaje: ["Pita de falafel y hummus", "Bratwurst con salsa picante", "Tarta de fresas"],
    consejo: "Mantén la temperatura de fermentación lo más cerca posible de 12 °C (o por debajo). Así la levadura creará una cerveza más nítida y limpia."
  },
  103: {
    eslogan: "Imperial Smoked Porter – Colaboración con Beavertown.",
    descripcion: "Una Imperial Smoked Porter con nariz de grosella espinosa y arándanos, rellena de café, cubierta de chocolate y tostada en una hoguera en la playa: Catherine's Pony es robusta e imponente, con una textura hercúlea. Intensa y suave, con sabores tostados y ahumados que compiten con un amargor firme. Un lupulado muy agradable redondea el paladar.",
    maridaje: ["Filete a la llama", "Guiso de venado y verduras de invierno", "Cupcakes de chocolate, beicon y sirope de arce"],
    consejo: "El aroma ahumado viene de la mezcla de malta Carafa y malta ahumada. Si no encuentras malta ahumada fresca, haz la tuya en una barbacoa, ¡con cuidado!"
  },
  104: {
    eslogan: "India Pale Ale de un solo lúpulo.",
    descripcion: "Cítricos. Muchos cítricos. Piensa en naranja sanguina, ralladura de naranja, pomelo, mandarina y limón; la fruta se equilibra con notas florales en el más clásico de los lúpulos de la nueva ola. Amarillo añade un carácter vivo que encaja de maravilla con toques de toffee y panal.",
    maridaje: ["Bratwurst con mostaza picante", "Beicon americano frito con copos de chile", "Galletas con pepitas de chocolate negro"],
    consejo: "Usa los lúpulos más frescos para lograr el mayor impacto. Parece obvio, pero en una cerveza de un solo lúpulo quieres que esté en su mejor momento."
  },
  105: {
    eslogan: "Rye Pale Ale con lúpulos estadounidenses.",
    descripcion: "Con dry hopping de algunos de nuestros lúpulos héroes, que aportan aromas increíblemente afrutados de naranja, pomelo, pino punzante y resina, respaldados por sabores de malta especiada y tostada: toffee, galleta, pan de centeno y corteza.",
    maridaje: ["Tacos de pescado picantes", "Macarrones con queso y beicon", "Crumble de pera"],
    consejo: "La malta Munich añade un dulzor de galleta, y el centeno, un carácter especiado a pan."
  },
  106: {
    eslogan: "Imperial Weizenbock envejecida en roble.",
    descripcion: "Piensa en un banoffee: mucho plátano dulce y cremoso, y toffee caliente y pegajoso. Esta cerveza es muy compleja, ideal para golosos.",
    maridaje: ["Dumplings chinos de cerdo dulce", "Hamburguesa de venado con cebolla caramelizada", "Banoffee"],
    consejo: "Hierve aún más tiempo para conseguir más sabores caramelizados."
  },
  107: {
    eslogan: "India Pale Ale de un solo lúpulo.",
    descripcion: "Originaria de Eslovenia, Dana nació del cruce del alemán Hallertau Magnum con variedades eslovenas autóctonas. Como debe hacer todo buen falso lúpulo noble, aporta un picante rústico y terroso a una base de malta tostada descomunal.",
    maridaje: ["Fideos picantes al estilo asiático", "Tostada de ternera con chipotle ahumado", "Tarta de boniato"],
    consejo: "Los lúpulos nobles (y sus descendientes) tienen un perfil muy distinto al de otros lúpulos, por sus diferentes fracciones de aceites. ¡Guárdalos en frío para conservar todos sus aceites volátiles, especiados y delicados!"
  },
  108: {
    eslogan: "India Pale Ale de un solo lúpulo.",
    descripcion: "El noroeste del Pacífico de Estados Unidos cultiva lúpulos extraordinarios, y El Dorado es un ejemplo brutal. Un recién llegado, cargado de frutas tropicales, pera, sandía, algodón de azúcar y fruta de hueso.",
    maridaje: ["Ensalada de sandía y feta con reducción de balsámico", "Pollo a la parrilla marinado en soja y chile", "Crème brûlée con coulis de albaricoque"],
    consejo: "El Dorado funciona bien solo, pero combina de maravilla con un lúpulo de alfa más alto para el amargor; así reservas El Dorado para el aroma y el sabor."
  },
  109: {
    eslogan: "India Pale Ale de un solo lúpulo.",
    descripcion: "Un East Kent Goldings reinventado que muestra lo que se puede hacer con lúpulos ingleses si usas suficiente cantidad. En esta reencarnación amplificada, espera un golpe de lavanda, un alboroto afrutado de moras y peras especiadas, chicle, ciruelas y la ilusión del tomillo.",
    maridaje: ["Venado marinado con romero y tomillo", "Fish and chips", "Galletas de lavanda con pepitas de chocolate"],
    consejo: "Infórmate sobre la cosecha de lúpulo de cada año. Unos años son mejores que otros."
  },
  110: {
    eslogan: "India Pale Ale de un solo lúpulo.",
    descripcion: "Waimea tiene un sabor del nuevo mundo y da a esta IPA notas únicas de cítricos recién exprimidos: piensa en tangelo fresco e intenso, cítricos y agujas de pino. Tiene una enorme profundidad de sabor, con grosella espinosa astringente equilibrada por la robusta base de malta.",
    maridaje: ["Alitas de pollo a la barbacoa picantes", "Pollo con naranja y sésamo", "Fondue de chocolate con fruta"],
    consejo: "Usa los lúpulos más frescos para lograr el mayor impacto."
  },
  111: {
    eslogan: "Pilsner lupulada.",
    descripcion: "Toma la frescura que quita la sed de una Pilsner alemana y combínala con limón y miel para lograr una gratificante versión moderna de un clásico.",
    maridaje: ["Pollo jerk jamaicano", "Perrito caliente con cebolla a la parrilla y kétchup picante", "Galletas de mantequilla con mermelada de frambuesa"],
    consejo: "La malta acidulada baja el pH, ayuda a la fermentación y contribuye a crear el mordisco nítido de las lager. Cuidado con usar más del 10 % en cualquier receta: ¡convertirá el macerado en gelatina!"
  },
  112: {
    eslogan: "Ale fuerte con palomitas de caramelo salado.",
    descripcion: "Una Imperial Ale con palomitas de caramelo salado. Envejecida en barricas de bourbon y ron, esta ale de 12,8 % tiene sabores complejos y retorcidos. Caramelo amargo, madera, humo, especias, melaza y vainilla se entrelazan en una textura suave y ligeramente masticable. Las palomitas aportan sutiles toques de salmuera ahumada.",
    maridaje: ["Beicon crujiente sobre pan plano", "Jamón glaseado con corteza crujiente", "Bizcocho de chocolate, caramelo y palomitas"],
    consejo: "Si empapas virutas de roble en bourbon y las infusionas en la cerveza, no solo tendrás un auténtico sabor a bourbon: ¡también subirá la graduación! Añade sal al gusto; en exceso arruinará el equilibrio."
  },
  113: {
    eslogan: "Un homenaje a nuestro amigo de cuatro patas favorito.",
    descripcion: "La cerveza se llamó Bracken's Porter en homenaje a nuestro amigo de cuatro patas favorito, que por desgracia murió en 2013. Achocolatada, robusta, cálida, tranquila y muy divertida: se parecen mucho. Bracken, te echamos de menos y esperamos que te guste tu cerveza. Larga vida al BrewDog original.",
    maridaje: ["Brochetas teriyaki de pollo y verduras a la parrilla", "Hamburguesa cubierta de chili (Sloppy Joe)", "Tarta de queso y chocolate con beicon caramelizado"],
    consejo: "Intenta imitar el agua rica en carbonatos de Londres para resaltar el perfil de malta oscura."
  },
  114: {
    eslogan: "Pilsner de Bohemia.",
    descripcion: "Lo falso es el nuevo negro. Lo falso es lo que se lleva. Arte falso, marcas falsas, pechos falsos y lager falsa. Queremos aportar lo nuestro a las feas secuelas del sueño de la lager. Saluda a Fake Lager: una falsa obra maestra del siglo XXI, viva y floral, con el amargor añadido de BrewDog.",
    maridaje: ["Pastelitos de cangrejo fritos con salsa de aguacate", "Bollo de cerdo desmenuzado con salsa picante", "Tarta de lima"],
    consejo: "Cuando termine la fermentación primaria, enfría esta cerveza todo lo que puedas y déjala madurar todo el tiempo que tengas."
  },
  115: {
    eslogan: "Imperial Red Ale.",
    descripcion: "10 Heads High se basa libremente en nuestra increíble cerveza prototipo de 2011, Hops Kill Nazis. Es una Imperial Red Ale de 7,8 %, sin concesiones y cargada de lúpulos americanos. Piensa en una Imperial India Red Ale o en una 5AM Saint con turbo. Sea como sea, ¡es una cerveza buenísima!",
    maridaje: ["Pasta arrabbiata", "Cheddar especiado", "Bizcocho de almendras tostadas"],
    consejo: "Logra el color rojo con la proporción de maltas Caramalt, Crystal y Dark Crystal. El truco es conseguir el color sin demasiado carácter a fruta seca."
  },
  116: {
    eslogan: "Wheat Bier lupulada.",
    descripcion: "Nuestra versión de la clásica Kristallweizen alemana. Una cerveza de trigo clara, con capas de chicle y vainilla en perfecto equilibrio con los lúpulos americanos y neozelandeses.",
    maridaje: ["Ensalada de cítricos con aliño balsámico", "Langosta", "Galletas de jengibre y naranja"],
    consejo: "Fermenta a temperaturas más altas o más bajas para elegir los ésteres que darán sabores a clavo o a plátano."
  },
  117: {
    eslogan: "Scotch Ale con leche y miel.",
    descripcion: "La criatura de George Woods, nuestro cervecero de lotes pequeños. Una Scotch Ale con azúcar de leche, peligrosamente fácil de beber.",
    maridaje: ["Camembert con ajo asado y chile", "Alitas de pollo al estilo coreano", "Batido de chocolate"],
    consejo: "Esta lleva mucha malta. Macera por etapas y reparte la malta Pale Ale por toda la mezcla para darle estabilidad. Si empieza a hundirse, para, espera unos minutos mientras mezclas y vuelve a empezar."
  },
  118: {
    eslogan: "American Brown Ale democrática.",
    descripcion: "Una Brown Ale intensa y con notas de frutos secos, con un perfil de malta profundo y variedades estadounidenses cítricas y especiadas. Suave pero infinitamente compleja, con chocolate y fruta suficientes para equilibrar el amargor y una redondez suave a roble.",
    maridaje: ["Rosbif", "Calabaza asada", "Crocante de avellana"],
    consejo: "Añade las avellanas y las virutas de roble durante el acondicionamiento en frío."
  },
  119: {
    eslogan: "Stout de aniversario con cacao, café y chile.",
    descripcion: "Nuestra stout de aniversario se basó en AB:04, una de nuestras cervezas más codiciadas. Cada año es un poco distinta, con sutiles variaciones debidas solo al entorno y a la fermentación. Lo que no cambia es el intenso chocolate negro, el café amargo y la calidez del chile de esta stout monumental.",
    maridaje: ["Ternera cajún ennegrecida", "Queso azul", "Tarta de queso y chocolate sin harina"],
    consejo: "Ten mucho cuidado al macerar: con tanta malta puede costar lavar el grano. Añade miel en el hervido, y chile naga y vainilla durante la maduración (empápalos en un alcohol neutro para desinfectarlos)."
  },
  120: {
    eslogan: "Saison vibrante y lupulada.",
    descripcion: "Reelaborada como cerveza de primavera, esta creación de los accionistas Equity Punk conserva su característico filo especiado y afrutado. Una mezcla perfecta de Belgian Saison y US IPA, con granos de pimienta machacados y miel de brezo para lograr una cerveza realmente única.",
    maridaje: ["Mejillones con salsa de ajo y hierbas", "Sándwich de cangrejo y queso fundido", "Galletas de mantequilla"],
    consejo: "Busca una miel de brezo muy buena para conseguir los ésteres especiados adecuados."
  },
  121: {
    eslogan: "Imperial Pilsner de Nueva Zelanda.",
    descripcion: "Elaborada en colaboración con Soren, de la estelar cervecera neozelandesa 8-Wired, es una Imperial Pilsner con dos de nuestros lúpulos neozelandeses favoritos: Nelson Sauvin y Motueka. Con un 7,1 % peligrosamente fácil de beber, lleva un toque de malta Munich que le da un punto extra de caramelo y galleta para acompañar a unos lúpulos tropicales para relamerse. Espera un auténtico alboroto de lúpulo neozelandés.",
    maridaje: ["Pollo cajún ennegrecido y especiado", "Vindaloo de panceta de cerdo", "Tarta de ruibarbo"],
    consejo: "Alarga el macerado a 63-64 °C para que el mosto sea más fermentable."
  },
  122: {
    eslogan: "Double IPA de arándano rojo.",
    descripcion: "Enviamos esta cerveza a Noruega, donde se la conoció como «Hello, my name is Censored» (hola, me llamo Censurado). Imagina tú mismo el porqué. Era una explosión de frutos rojos, con un filo amargo y resinoso y capas de acidez seca de bayas.",
    maridaje: ["Fårikål (guiso de carnero) con un toque picante", "Fenalår (cordero curado en sal)", "Krumkake con mermelada de arándanos rojos"],
    consejo: "Usar arándanos rojos machacados hará la cerveza aún más seca y resaltará su astringencia natural."
  },
  123: {
    eslogan: "Imperial Red Saison envejecida en barrica de vino blanco.",
    descripcion: "Esta Imperial Saison envejecida en barricas de vino blanco francés tiene multitud de sabores entrelazados. Enormes aromas a melocotón, sirope, mandarina, jerez, toffee y pasas, seguidos de una acidez dinámica y vigorizante.",
    maridaje: ["Sopa especiada de zanahoria y cilantro", "Langostinos picantes con chile", "Tarta de ralladura de naranja"],
    consejo: "La miel ayudará a que la cerveza quede más seca, ya que la levadura saison sigue fermentando mucho después que la mayoría de las levaduras ale."
  },
  124: {
    eslogan: "Imperial Black Saison envejecida en barrica de vino tinto.",
    descripcion: "Una Black Saison elaborada con avena y trigo para lograr una textura sedosa, con lúpulos especiados y malta Carafa para el color, y envejecida en barricas de vino tinto. En nariz hay cola, chocolate, café, caramelo de menta, roble cálido y especias. Sus innumerables sabores recorren la melaza, el plátano maduro, el espresso, el brandy y una limpia calidez herbal.",
    maridaje: ["Jamón curado español", "Empanada de ternera", "Tarta de cerezas negras"],
    consejo: "Añadir granos del paraíso ayuda a resaltar el picante a pimienta de la levadura."
  },
  125: {
    eslogan: "Cerveza berlinesa de frutas.",
    descripcion: "Nuestra receta ácida para todas las cervezas Blitz de frutas usa un proceso llamado kettle souring. Consiste en sumergir una bolsa de malta en el mosto para que las bacterias crezcan en él.",
    maridaje: ["Salmón a la parrilla con una salsa ligera de limón", "Bisque de langosta", "Tarta de queso con salsa de frambuesa (o de melocotón y maracuyá)"],
    consejo: "Hacer cervezas ácidas es un arte, y se basa sobre todo en probar y equivocarse. Experimenta con distintas temperaturas para infusionar el grano. Entre 40 y 50 °C, los lactobacilos crecerán y darán un perfil limpio."
  },
  126: {
    eslogan: "Wee Heavy renovada. Exquisita. Malta. Fruta.",
    descripcion: "Elaborada con más de diez tipos de malta y mezclada con miel de brezo escocesa, es un panteón a los dioses de la complejidad y el matiz; una cerveza que celebra la confluencia de ideas. Compleja, indulgente y envolvente, Dogma hace algo más que un guiño a la historia para que reflexiones sobre la naturaleza misma de la cerveza.",
    maridaje: ["Cheddar curado con chutney de cebolla roja", "Jamón glaseado con miel", "Bizcocho con chocolate y caramelo"],
    consejo: "Hay mucha malta especial en el macerado. Recoge el mosto despacio y con calma: si aumentas demasiado el flujo y arrastras el lecho de grano, será bajo tu responsabilidad."
  },
  127: {
    eslogan: "Double IPA de arándanos.",
    descripcion: "Elaborada en colaboración con Jeppe, de Evil Twin Brewing (y bautizada en honor a su madre), esta Double IPA apuesta fuerte por la fruta. Lleva solo lúpulo Mosaic, con muchos sabores tropicales, de maracuyá y cítricos. Cargada con bastante más de 100 kg de arándanos, la original era una bomba de lúpulo superafrutada.",
    maridaje: ["Chuletas de cordero con reducción de arándanos", "Tabla de jamón curado y cheddar fuerte especiado", "Tarta templada de arándanos"],
    consejo: "Aplasta los arándanos antes de añadirlos al hervidor. Ayudará a extraer el sabor y dará al mosto un bonito tono morado."
  },
  128: {
    eslogan: "American Barley Wine - Colaboración con Oskar Blues.",
    descripcion: "En colaboración con los increíbles Oskar Blues, de Colorado, creamos esta enorme y retorcida Barley Wine de estilo americano de 10,5 %. Grandes aromas alcohólicos y una viscosidad dulce, junto a potentes lúpulos C que aportan un amargor intenso para equilibrar a este monstruo de malta con mucho cuerpo.",
    maridaje: ["Stilton", "Filete a la sartén", "Fondant de chocolate negro"],
    consejo: "Envejece esta cerveza en la bodega unos meses para que se suavicen los sabores cálidos a alcohol."
  },
  129: {
    eslogan: "Stout para un desayuno escocés.",
    descripcion: "Una stout escocesa de chocolate para el desayuno, elaborada con café brasileño Sertão, cacao venezolano y (como elemento escocés) avena. Suave, achocolatada e intensa, con textura de panal y un rico carácter de café con frutos rojos. Elaborada con nuestros amigos blogueros de The Beer Cast y Hopzine.",
    maridaje: ["Puntas de falda de ternera ahumada", "Torrijas con beicon caramelizado", "Coco Pops (con stout en los cereales)"],
    consejo: "Infusiona las virutas de cacao y el chocolate en el mosto caliente durante poco tiempo para extraer mejor los sabores."
  },
  130: {
    eslogan: "Session Scotch Ale.",
    descripcion: "Una Scotch Ale en pequeño, con sabores a malta seca y tostada y toques de humo. Abundan el toffee, la galleta y el dulce de azúcar, con el amargor especiado de lúpulos de todo el mundo.",
    maridaje: ["Sopa de cebolla francesa", "Faisán estofado", "Salsa de caramelo y chocolate caliente"],
    consejo: "La malta Weyermann ahumada con haya da a la cerveza un delicado carácter ahumado."
  },
  131: {
    eslogan: "Serie Unleash the Yeast.",
    descripcion: "Nuestra serie Unleash the Yeast fue un experimento épico sobre cómo cambian el aroma y el sabor al cambiar la levadura. Elaboramos un mosto con una ligera nota de caramelo y algo de galleta tostada, y lo lupulamos con Amarillo y Centennial para darle un amargor cítrico. Todo lo demás depende de la levadura. American Ale usó una cepa de fermentación limpia que aporta leves notas afrutadas.",
    maridaje: ["Bocaditos de brie frito", "Hamburguesa americana con queso", "Tarta de manzana escalfada"],
    consejo: "Juega con la temperatura de fermentación para sacar el mejor perfil de sabor de cada levadura."
  },
  132: {
    eslogan: "Serie Unleash the Yeast.",
    descripcion: "Nuestra serie Unleash the Yeast fue un experimento épico sobre cómo cambian el aroma y el sabor al cambiar la levadura. Elaboramos un mosto con una ligera nota de caramelo y algo de galleta tostada, y lo lupulamos con Amarillo y Centennial para darle un amargor cítrico. Todo lo demás depende de la levadura. La levadura Bavarian Weizen añade las notas tradicionales de las cervezas de trigo: plátano y clavo.",
    maridaje: ["Paella picante", "Bratwurst alemana con salsa de mostaza picante y ensalada con vinagreta", "Huevos Benedict cremosos"],
    consejo: "Juega con la temperatura de fermentación para sacar el mejor perfil de sabor de cada levadura."
  },
  133: {
    eslogan: "Serie Unleash the Yeast.",
    descripcion: "Nuestra serie Unleash the Yeast fue un experimento épico sobre cómo cambian el aroma y el sabor al cambiar la levadura. Elaboramos un mosto con una ligera nota de caramelo y algo de galleta tostada, y lo lupulamos con Amarillo y Centennial para darle un amargor cítrico. Todo lo demás depende de la levadura. Las levaduras de estilo abadía añaden notas especiadas y afrutadas muy características y dejan la cerveza más seca.",
    maridaje: ["Rosbif con salsa picante", "Galletas de jengibre", "Tarta de naranja"],
    consejo: "Juega con la temperatura de fermentación para sacar el mejor perfil de sabor de cada levadura."
  },
  134: {
    eslogan: "Serie Unleash the Yeast.",
    descripcion: "Nuestra serie Unleash the Yeast fue un experimento épico sobre cómo cambian el aroma y el sabor al cambiar la levadura. Elaboramos un mosto con una ligera nota de caramelo y algo de galleta tostada, y lo lupulamos con Amarillo y Centennial para darle un amargor cítrico. Todo lo demás depende de la levadura. La levadura Pilsner fermenta sin ésteres afrutados ni fenoles especiados, aunque puede añadir un toque de caramelo de mantequilla.",
    maridaje: ["Pastelitos de cangrejo picantes", "Ensalada tailandesa picante de pepino y zanahoria", "Dumplings con relleno dulce"],
    consejo: "Juega con la temperatura de fermentación para sacar el mejor perfil de sabor de cada levadura."
  },
  135: {
    eslogan: "India Pale Ale de un solo lúpulo.",
    descripcion: "Con pino, cítricos, resina y notas herbales, Vic Secret es un lúpulo de doble uso (sabor y amargor), perfecto para elaborar una IPA de un solo lúpulo.",
    maridaje: ["Pato asado", "Gorgonzola y pan de centeno y nueces con jamón ahumado a la miel", "Tarta de queso con frambuesa y café"],
    consejo: "Siempre puedes añadir más lúpulo, pero quitarlo es difícil. Haz varias adiciones durante el dry hopping para lograr el mejor perfil."
  },
  136: {
    eslogan: "Una porter que cambia el paradigma.",
    descripcion: "Brixton Porter ofrece sabores rotundos a chocolate y café con un ligero ahumado y toques de fruta de otoño, todo sobre una base ligera y de poco alcohol. Compleja e intrigante, con un amargor especiado, pero muy fácil de beber.",
    maridaje: ["Chuletón a la parrilla", "Garbanzos al horno con curry", "Brownie de chocolate y nueces"],
    consejo: "Cuando termine la fermentación primaria, deja la cerveza en contacto con la levadura unas 48 horas. Si te pasas, puede empezar a coger sabores a levadura y pan."
  },
  137: {
    eslogan: "Rye Pale Ale, prototipo de 2013.",
    descripcion: "Elaborada con montañas de maltas de trigo, centeno, Cara y Crystal, fermentada con levadura American Ale y amargada con Amarillo y Centennial, esta cerveza de 4,2 % es lo que pasa cuando algo con clase, como una cerveza de trigo europea, se va a vivir a Las Vegas. Chispeantes lúpulos cítricos y un amargor contundente refuerzan esta pale de poco alcohol.",
    maridaje: ["Pollo al horno con mozzarella y tomate", "Ensalada de gambas especiadas", "Tarta de queso con fresa"],
    consejo: "Reparte las maltas de centeno y trigo de manera uniforme por el macerado."
  },
  138: {
    eslogan: "Red Rye IPA, prototipo de 2013.",
    descripcion: "Interstellar es una Red Rye IPA con sabores especiados a centeno y unos estupendos aromas especiados, afrutados y terrosos gracias a los lúpulos Willamette y Amarillo.",
    maridaje: ["Salmón ahumado con virutas de roble", "Costillas a la barbacoa picantes y pegajosas", "Scottish tablet (dulce escocés de azúcar y mantequilla)"],
    consejo: "Cuidado con la malta de centeno al recoger el mosto: puede atascar el macerado y alargar mucho la recogida."
  },
  139: {
    eslogan: "American Pale Ale de cumpleaños.",
    descripcion: "Un alboroto de lúpulos C, con capas de pomelo, ralladura de lima, agujas de pino, hierba recién cortada y resina punzante sobre malta tostada con un toque de dulzor de caramelo.",
    maridaje: ["Ensalada vietnamita picante de fideos finos", "Tacos de pescado picantes con mango y chile", "Pan de plátano"],
    consejo: "Un poco de malta Munich realzará la base de galleta y dará un equilibrio muy necesario frente a los potentes lúpulos estadounidenses."
  },
  140: {
    eslogan: "Black IPA con café.",
    descripcion: "Un golpe fresco y tropical de esta Black IPA, con fondo de café tostado. Una cerveza equilibrada, fácil de beber y, aun así, compleja.",
    maridaje: ["Carne asada picante con frijoles negros y arroz mexicano", "Cerdo bañado en mole", "Granos de espresso cubiertos de chocolate"],
    consejo: "Elige bien el café para esta cerveza. Para un golpe de café fresco y afrutado, busca granos de arábica de tueste ligero."
  },
  141: {
    eslogan: "Stout de arándanos y beicon.",
    descripcion: "Lumberjack Stout es una bestia intensa inspirada en lo que desayunaría un leñador de verdad. Sabores a melaza, chocolate, humo, bayas, café y más, con poco amargor, lo que inclina claramente esta cerveza hacia la malta.",
    maridaje: ["Tortitas con pepitas de chocolate y sirope de arce", "Beicon frito con trocitos crujientes de panal", "Bizcocho de café"],
    consejo: "Añadir más malta ahumada potenciará el carácter a beicon."
  },
  142: {
    eslogan: "Barley Wine de estilo estadounidense.",
    descripcion: "Una combinación contundente de intensos sabores a malta y lúpulos amargos e incesantes. Aromas a caramelo y nube tostada, con pasas y fruta seca, junto a un fondo especiado de resina. Con malta tostada, fruta negra dulce y una textura suave y masticable, te dará una falsa sensación de seguridad antes de que la intensa resina de pino traiga un enorme final amargo.",
    maridaje: ["Stilton curado", "Pastel de ternera en hojaldre con puré de boniato", "Tarta de chocolate y praliné de pecanas"],
    consejo: "Deja reposar esta cerveza en la bodega unos meses para redondear su sabor."
  },
  143: {
    eslogan: "Imperial IPA infusionada con Limonnik (no apta para gays).",
    descripcion: "Una Double IPA infusionada con Limonnik y con triple dry hopping. La acidez seca de las bayas y un intenso lúpulo cítrico se funden con una base de malta seca a pan, reforzada por un toque de calidez alcohólica. Se elaboró como protesta contra la legislación anti-LGBT de Rusia en torno a los Juegos Olímpicos de Sochi.",
    maridaje: ["Mini pasteles de cerdo rusos", "Stroganoff de ternera", "Pastel de chocolate y frutas"],
    consejo: "Si no encuentras bayas de Limonnik, ¡los escaramujos son una alternativa fácil de conseguir!"
  },
  144: {
    eslogan: "Scotch Ale envejecida en barrica.",
    descripcion: "La Scotch Ale Santa Paws envejecida en barricas de bourbon: ligera, seca y tostada, con vainilla, toques de chocolate y galleta de jengibre y un leve lúpulo especiado.",
    maridaje: ["Ternera cajún ennegrecida", "Pulled pork", "Millionaire's shortbread (galleta con caramelo y chocolate)"],
    consejo: "Usa virutas de roble empapadas en bourbon en la fermentación secundaria para lograr el carácter de la barrica."
  },
  145: {
    eslogan: "Belgian Quad infusionada con café.",
    descripcion: "En nariz, clavo y nuez moscada, café con leche, sutiles notas de fruta negra y toques de piel de limón confitada. En boca, un espresso suave y afrutado, chocolate con leche y pasas cálidas al brandy se baten en un duelo de baile de alto nivel contra el carácter belga, especiado y a pimienta. La impresión general recuerda al pan de malta o al bizcocho de jengibre.",
    maridaje: ["Pato asado", "Gorgonzola y pan de centeno y nueces con jamón ahumado a la miel", "Tarta de queso con frambuesa y café"],
    consejo: "Para una guarda tradicional, envejece esta cerveza en tanque o botella de 2 a 3 meses a temperatura de bodega."
  },
  146: {
    eslogan: "India Pale Ale de un solo lúpulo.",
    descripcion: "Una variedad de lúpulo muy amarga que se cultivó por primera vez en EE. UU. hace unos 40 años. Comet ha resucitado: esta versión alemana tiene rotundos sabores resinosos a pomelo que añaden un enorme aroma a lúpulo fresco a esta IPA.",
    maridaje: ["Pizza margarita con copos de chile", "Satay tailandés de cacahuete picante", "Panna cotta con teja de pomelo"],
    consejo: "Experimenta con otros lúpulos de alfa alto en el dry hopping para descubrir sus aromas y sabores."
  },
  147: {
    eslogan: "India Pale Ale de un solo lúpulo.",
    descripcion: "Un nuevo lúpulo americano que entonces no tenía nombre y hoy se conoce como Equinox. Pino y resina con notas de fruta especiada y pomelo mordiente. Naranja y piña en compota con un filo resinoso.",
    maridaje: ["Sopa de tortilla picante con frijoles negros y pollo", "Cordero tikka masala picante", "Pudin de pan con frutas"],
    consejo: "Con las nuevas variedades de lúpulo, los cultivadores están descubriendo sabores totalmente inesperados que pueden dar un carácter único a tus cervezas."
  },
  148: {
    eslogan: "India Pale Ale de un solo lúpulo.",
    descripcion: "Como cabe esperar de un lúpulo neozelandés, Kohatu aporta muchísima fruta tropical, pero con abundantes notas de lima y golpes de piña. Muy afrutado, con notas de melón dulce y jugoso y fruta de hueso.",
    maridaje: ["Rollito de sushi de atún con mayonesa picante", "Curry verde tailandés", "Tarta invertida de piña"],
    consejo: "Los lúpulos neozelandeses escasean: júntate con otros cerveceros para conseguirlos o pregunta en tu cervecera local si te venden una pequeña cantidad."
  },
  149: {
    eslogan: "IPA de maracuyá - Colaboración con 2Cabeças.",
    descripcion: "Punk multiplicada por Jack Hammer, dividida entre maracuyá y con algo de espíritu brasileño en la ecuación. Una IPA redonda, con muchísimo sabor tropical reforzado por el maracuyá, que, como era de esperar, domina el aroma de esta IPA veraniega.",
    maridaje: ["Chuletas de cordero a la parrilla con reducción de frutas", "Salteado de ternera con jengibre y chile", "Suflé de maracuyá"],
    consejo: "Prueba a añadir parte del maracuyá en el acondicionamiento en frío."
  },
  150: {
    eslogan: "Rye Pale Ale lupulada.",
    descripcion: "Una Rye Ale cargada con una avalancha de sabores cítricos y resinosos. Columbus, nuestro amigo de alfa alto, aporta un enorme estallido cítrico, y Ahtanum lo respalda con contundente fruta tropical. El centeno añade un toque especiado a la base de caramelo de las maltas especiales y da un cálido sabor a galleta de jengibre; después, poco a poco, lúpulo, cebada y centeno se combinan en un crescendo a naranja, galleta y casi chocolate.",
    maridaje: ["Cordero tikka masala picante", "Hamburguesa de ternera picante y frijoles negros", "Muffins de manzana escalfada y canela"],
    consejo: "Las adiciones de Columbus y Ahtanum crean una mezcla perfecta de resina y limón."
  },
  151: {
    eslogan: "India Pale Ale floral y afrutada.",
    descripcion: "Tiene grandes aromas florales respaldados por algunos de nuestros sabores a lúpulo afrutado favoritos. Amarga, viva y refrescante, nuestra Jasmine IPA es una cerveza de primavera perfecta para beber al aire libre (bajo una estufa de terraza y con guantes puestos).",
    maridaje: ["Satay de pollo", "Pastelitos de pescado tailandeses", "Bizcocho de miel y almendra"],
    consejo: "Para hacer dry hopping con jazmín, usa una muselina o un paño a modo de bolsita de té, con un objeto pesado dentro (asegúrate de que esté limpio). Así el jazmín quedará sumergido y se extraerá mejor el sabor."
  },
  152: {
    eslogan: "Imperial Red Ale democrática.",
    descripcion: "Un carácter algo psicótico, de naranja que se cree pomelo, intensifica el amargor del lúpulo y planta cara a la base intensa y dulce de malta. El resultado es una Red Ale enorme, tan fácil de beber como esperarías de una cerveza con la mitad de graduación.",
    maridaje: ["Ensalada de remolacha y naranja sanguina", "Tacos de ternera a la parrilla con cilantro y mango", "Helado de sorbete de naranja"],
    consejo: "Experimenta con distintos zumos de cítricos para lograr un amplio abanico de sabores y aromas."
  },
  153: {
    eslogan: "Stout de aniversario con cacao, café y chile.",
    descripcion: "Nuestra stout de aniversario se basó en AB:04, una de nuestras cervezas más codiciadas. Cada año es un poco distinta, con sutiles variaciones debidas solo al entorno y a la fermentación. Lo que no cambia es el intenso chocolate negro, el café amargo y la calidez del chile de esta stout monumental.",
    maridaje: ["Ternera cajún ennegrecida", "Queso azul", "Tarta de queso y chocolate sin harina"],
    consejo: "Ten mucho cuidado al macerar: con tanta malta puede costar lavar el grano. Añade miel en el hervido, y chile naga y vainilla durante la maduración (empápalos en un alcohol neutro para desinfectarlos)."
  },
  154: {
    eslogan: "Double IPA de espino amarillo.",
    descripcion: "Elaborada con espino amarillo, una baya ácida y amarga de la costa finlandesa. Aromas vivos y vibrantes a mandarina y melocotón, con golpes de lima, envuelven la base de malta a caramelo y frutos secos. La fruta es tan intensa que da a la nariz un carácter de mermelada. En boca hay un cálido dulzor a galleta, con frutas tropicales que acompañan a un enorme amargor de pomelo y naranja.",
    maridaje: ["Korvapuusti (bollos de canela y cardamomo)", "Pollo picante a la mermelada de naranja con pan de patata", "Tarta de queso con espino amarillo"],
    consejo: "Las características del espino amarillo varían según el país de origen. Prueba las bayas antes de añadirlas para decidir cómo usarlas."
  },
  155: {
    eslogan: "Witbier con hibisco.",
    descripcion: "Vote Sepp es una cerveza de trigo de un solo lúpulo y poca graduación, con flor de hibisco, que le da un tono rosa impresionante. Lo que le falta en complejidad lo compensa de sobra con un equilibrio perfecto de acidez, amargor y cuerpo.",
    maridaje: ["Rollitos de sushi de cangrejo con fresas", "Sándwich fundido de pollo y corazones de alcachofa", "Ensalada caprese (mozzarella, tomate, albahaca, pimienta negra y sal marina)"],
    consejo: "Añade el hibisco al mosto caliente dentro de una bolsita de té."
  },
  156: {
    eslogan: "Session Farmhouse IPA - Colaboración con Stone y Magic Rock.",
    descripcion: "Una Session IPA elaborada con una mezcla variada de cereales, lupulada con Simcoe y Amarillo y fermentada con levadura saison, para una profundidad increíble en una cerveza de poco alcohol. Especiada, afrutada, compleja, refrescante y seca.",
    maridaje: ["Fletán con mantequilla tostada y alcaparras", "Ensalada cremosa de gorgonzola y mandarina", "Daal picante con naan de ajo"],
    consejo: "Empieza la fermentación a 20 °C y deja que suba hasta 25 °C. Aumentará el carácter afrutado de la levadura."
  },
  157: {
    eslogan: "Double India Pale Ale.",
    descripcion: "Russian Doll fue una serie experimental que mostraba los efectos de variar la cantidad y la proporción de maltas en la receta. La Barley Wine tenía aromas intensos y masticables a fruta negra, equilibrados con un pico de lúpulos vivos. Toffee, mermelada de albaricoque y piel de pomelo, embutidos en la cabeza de nuestra pequeña familia Russian Doll.",
    maridaje: ["Tarta de Stilton", "Focaccia de cebolla caramelizada y jamón", "Crumble de frutos negros"],
    consejo: "Envejece la cerveza en botella unos meses a temperatura de bodega para que disminuya el ardor del alcohol."
  },
  158: {
    eslogan: "Imperial Pilsner muy lupulada.",
    descripcion: "Elaborada para la apertura de nuestro primer bar en Italia, BrewDog Firenze. Una Imperial Pilsner megalupulada, con la complejidad de la malta tostada y lúpulos tropicales del nuevo mundo.",
    maridaje: ["Salmón sellado con limón y hierbas", "Linguine con cangrejo", "Biscotti de almendra"],
    consejo: "Deja reposar esta cerveza un mes para que se suavice."
  },
  159: {
    eslogan: "Smoked Porter en colaboración con Victory Brewing.",
    descripcion: "En boca hay un gran dulzor de malta oscura, equilibrado por la mezcla del especiado Mittelfruh y el cítrico Galena. Cacao en polvo, chocolate negro intenso y bayas maduras se combinan con un amargor a azúcar quemado. La textura es densa y masticable, con un punto a melaza que no empalaga, porque contrasta con el lúpulo y el amargor de la malta tostada.",
    maridaje: ["Bratwurst ahumada con mostaza", "Filete a la brasa", "Piña a la parrilla"],
    consejo: "Una buena porter depende de una larga fermentación y guarda. Controla la temperatura todo lo posible."
  },
  160: {
    eslogan: "American Wheat lupulada.",
    descripcion: "Una exquisita mezcla de melocotón, naranja sanguina y plátano que da una bebida muy refrescante, a caballo entre los dos lados del Atlántico.",
    maridaje: ["Ensalada de fresas y cítricos", "Tacos de pescado y maíz con salsa de granada", "Parfait de frutos rojos"],
    consejo: "Aquí, usar un starter para que la levadura esté lo más viva y sana posible marcará la diferencia."
  },
  161: {
    eslogan: "Black IPA con cáscara de café.",
    descripcion: "Una colaboración entre BrewDog y CAP con cáscara, la cereza del café verde sin tostar.",
    maridaje: ["Chili con carne", "Hamburguesa con queso pepper jack en pan brioche", "Bizcocho de café"],
    consejo: "Reparte la cáscara a partes iguales entre el macerado y el final del hervido para sacarle todo el partido."
  },
  162: {
    eslogan: "Bomba de lúpulo dentro de otra.",
    descripcion: "La cantidad de lúpulo varía en toda la gama. Nos encanta el lúpulo, así que las cuatro cervezas son grandes, amargas y tremendas; pero ajustando cuánto usamos de cada uno al final del hervido y en el dry hopping podemos equilibrar la base de malta con sabores inesperados. Las cuatro llevan Simcoe en el whirlpool y, aun así, aporta un carácter distinto a cada una.",
    maridaje: ["Fondue de cheddar curado", "Chuletas de cerdo con mermelada de naranja picante", "Crème brûlée intensa"],
    consejo: "Encuentra el equilibrio experimentando con las cantidades de lúpulo y la base de malta."
  },
  163: {
    eslogan: "Bomba de lúpulo dentro de otra.",
    descripcion: "La cantidad de lúpulo varía en toda la gama. Nos encanta el lúpulo, así que las cuatro cervezas son grandes, amargas y tremendas; pero ajustando cuánto usamos de cada uno al final del hervido y en el dry hopping podemos equilibrar la base de malta con sabores inesperados. Las cuatro llevan Simcoe en el whirlpool y, aun así, aporta un carácter distinto a cada una.",
    maridaje: ["Brochetas de pollo picantes", "Tacos de pescado con salsa picante", "Bizcocho de limón glaseado"],
    consejo: "Encuentra el equilibrio experimentando con las cantidades de lúpulo y la base de malta."
  },
  164: {
    eslogan: "Bomba de lúpulo dentro de otra.",
    descripcion: "La cantidad de lúpulo varía en toda la gama. Nos encanta el lúpulo, así que las cuatro cervezas son grandes, amargas y tremendas; pero ajustando cuánto usamos de cada uno al final del hervido y en el dry hopping podemos equilibrar la base de malta con sabores inesperados. Las cuatro llevan Simcoe en el whirlpool y, aun así, aporta un carácter distinto a cada una.",
    maridaje: ["Pollo asado con verduras y arroz salvaje", "Pico de gallo fresco con tortilla de maíz", "Tarta de zanahoria"],
    consejo: "Encuentra el equilibrio experimentando con las cantidades de lúpulo y la base de malta."
  },
  165: {
    eslogan: "Pilsner del siglo XXI. Afilada. Robusta. Honesta.",
    descripcion: "Elaborada con un 100 % de malta, diez veces más lúpulo que la mayoría de las lager industriales y cinco semanas de maduración en frío, esta Pilsner especiada y robusta es la lager renacida. Espera un carácter de malta con cuerpo en la punta de la lengua, notas cítricas especiadas a su paso por el paladar y un final amargo y firme, a limón y pimienta, para rematar.",
    maridaje: ["Ceviche mexicano", "Patatas gajo con queso azul desmenuzado", "Barrita fundente de limón"],
    consejo: "¿Lo más importante al hacer una lager? ¡La temperatura de fermentación! Haz todo lo posible por mantener el ambiente entre 9 y 12 °C. Antiguamente la lager se hacía en invierno, porque el frío daba un perfil de fermentación mucho mejor. Si fermentas con demasiado calor, tu cerveza sabrá a pan con levadura."
  },
  166: {
    eslogan: "BrewDog contra Weihenstephan.",
    descripcion: "BrewDog vs. Weihenstephan India Pale Weizen abrió un nuevo camino para nuestras colaboraciones. Tomamos un concepto sencillo (para lo que somos nosotros) y nos unimos a la cervecera más antigua del mundo para mezclar los estilos emblemáticos de ambas. India Pale Weizen tiene los aromas y sabores clásicos de una hefeweizen, plátano, clavo y chicle, con su turbidez característica. Encima hay un tapiz de lúpulos cítricos estadounidenses. Es una simbiosis perfecta de cerveza tradicional y moderna.",
    maridaje: ["Nachos con barbacoa coreana", "Sopa pho de ternera", "Gofres con manzana caramelizada y azúcar glas"],
    consejo: "Deja que la temperatura de fermentación suba un par de grados más de lo normal para crear los característicos aromas a plátano y chicle."
  },
  167: {
    eslogan: "Imperial Rye Porter con tres cafés.",
    descripcion: "Un triple golpe de café de HasBean da a nuestra 17.ª cerveza conceptual Abstrakt un carácter intenso, tostado y a moca oscuro. Usamos espresso en el macerado, café de émbolo en el hervido y granos tostados enteros en el whirlpool y el fermentador.",
    maridaje: ["Falda de ternera ahumada 12 horas", "Pastelitos de chocolate y pistacho", "Dulce de leche"],
    consejo: "Usa café recién molido para lograr el mejor golpe aromático."
  },
  168: {
    eslogan: "Hola, me llamo Yuzu.",
    descripcion: "Con un nombre que se desvía un poco de nuestra serie Hello My Name Is, Konnichiwa Kitsune es una Imperial IPA de inspiración japonesa, infusionada con yuzu y elaborada con Amarillo, Cascade y Citra. Estos contundentes lúpulos del nuevo mundo aportan naranja, pomelo y lima para respaldar el yuzu. Grandes notas de mandarina, equilibradas con una base de malta a caramelo y galleta.",
    maridaje: ["Ensalada de atún fresco sellado y rúcula", "Tarta de limón y merengue", "Pollo al horno con reducción de yuzu"],
    consejo: "Exprime el zumo de yuzu directamente en la cerveza cuando termine la fermentación primaria. Puede parecer mejor echarlo en el mosto caliente, pero el zumo se cocerá y perderá parte de su frescura cítrica."
  },
  169: {
    eslogan: "Ale con mucha malta y poco alcohol.",
    descripcion: "Prototype Challenge 2014. All Day Long es una mild como ninguna otra. Esta cerveza compleja y de poco alcohol fue el tercero de nuestros prototipos de 2014. Con un cargamento de siete maltas especiales y algunos de nuestros lúpulos favoritos, al principio es resinosa y después pasa a algo parecido a la mermelada de naranja amarga sobre una gruesa corteza de pan. Va por todos los que decían que BrewDog nunca haría una mild...",
    maridaje: ["Tostada con mermelada de naranja con trozos", "Tostada de gambas con salsa de chile dulce", "Tarta de limón"],
    consejo: "En cualquier cerveza de poco alcohol, si al acabar la fermentación primaria huele o sabe a mosto, déjala acondicionar sobre la levadura entre 24 y 48 horas más. Puede redondear muy bien el perfil."
  },
  170: {
    eslogan: "Pale Ale de estilo estadounidense.",
    descripcion: "Hop Fiction es una Pale Ale de estilo estadounidense explosivamente tropical. Nos remangamos, llenos de polvo de lúpulo, y pusimos técnicas avanzadas al servicio de esta cerveza de temporada. Sus increíbles aromas y sabores se deben a una combinación de lúpulos tempranos y tardíos. Muchísimos cítricos suaves y redondos y fruta de hueso se apilan sobre una base seca y ligera de galleta. Ficción de lúpulo, realidad cervecera.",
    maridaje: ["Jalapeños rellenos de queso crema", "Pasta con pesto de espárragos", "Cupcakes de beicon y sirope de arce"],
    consejo: "No te asustes por la cantidad de lúpulo. En serio, estas cervezas la aguantan."
  },
  171: {
    eslogan: "Cerveza sin gluten. Toffee. Pino. Pastel de frutas.",
    descripcion: "Una base de malta caramelo se apoya en un amargor estridentemente resinoso, mientras un fondo alborotado de cítricos y fruta tropical fluye en oleadas desde dos titanes de EE. UU.: Centennial y Amarillo. Y además resulta que no tiene gluten.",
    maridaje: ["Ensalada china de pollo", "Fletán a la parrilla con limón", "Crumble de manzana"],
    consejo: "Añade 0,75 g de Brewers Clarex al fermentador durante el trasvase."
  },
  172: {
    eslogan: "Edición café vietnamita.",
    descripcion: "Esta es la edición Vietnamese Coffee. Con un 12,7 % de alcohol, Black Eyed King Imp es una cerveza superintensa y retorcidamente compleja, con notas potentes de vainilla dulce, espresso, melaza suave y chocolate amargo que el envase apenas consigue contener.",
    maridaje: ["Sándwich de beicon con brown sauce", "Falda de ternera ahumada 20 horas", "Helado de chocolate fudge"],
    consejo: "Comprar café en grano de primera marca una enorme diferencia. Muélelo muy grueso para sacarle todo el partido."
  },
  173: {
    eslogan: "Milk Stout beatnik.",
    descripcion: "Elaborada con nuestros Equity Punks, esta stout intensa y suave lleva una mezcla de seis maltas que da una cerveza negra acogedora y resonante. De principio a fin tiene un tostado intenso que recuerda al chocolate negro, entrelazado con un delicado toque de coco y caramelo.",
    maridaje: ["Curry rojo de ternera y coco", "Sopa de calabaza con almendras tostadas", "Macaroons bañados en chocolate"],
    consejo: "Tuesta ligeramente las virutas de coco para que interactúen mejor con el mosto caliente."
  },
  174: {
    eslogan: "Extracto de «A Treatise on Food and Diet», del Dr. Jonathan Pereira, 1843.",
    descripcion: "Con un 8,5 %, es clara como una Pilsner de gran consumo, seca como una lambic, amarga como cualquier Double IPA y con todo el aroma a lúpulo que somos capaces de meter en una cerveza. Los fermentables fueron Maris Otter Extra Pale y mucho azúcar, y maceramos a muy baja temperatura para lograr la máxima fermentabilidad y atenuación. Se fermentó hasta el límite, por lo que es seca, limpia y brillante. Usamos Citra, Amarillo y Centennial en abundancia en el hervidor y los disparamos también con total generosidad con nuestro cañón de lúpulo de alta tecnología.",
    maridaje: ["Alitas de pollo picantes con habanero y salsa ranchera", "Quesadillas de pollo y jalapeño", "Tarta de queso estilo Nueva York"],
    consejo: "Deja el macerado a temperaturas más bajas durante más tiempo para convertir el máximo de almidón en azúcares fermentables. La cerveza tendrá más alcohol y será más seca."
  },
  175: {
    eslogan: "Oscura tormenta sonora.",
    descripcion: "Tostada, oscura y compleja, Stereo Wolf es una stout de 5,2 % con una cacofonía de fruta y especias que viene del lúpulo. El chocolate negro acecha junto a un amargor resonante hasta llegar a su persistente final seco. Equilibrar malta tostada y lúpulos del nuevo mundo con un 5,2 % no es poca cosa, pero Stereo Wolf lo hace sin despeinarse.",
    maridaje: ["Costillas de cerdo al estilo de Misisipi", "Estofado de ternera suavemente especiado", "Galletas con trozos de chocolate"],
    consejo: "Special W es una malta especial con un perfil intenso de frutos secos, pasas y caramelo. Da a la base de malta un punto central sobre el que pueden apoyarse los lúpulos."
  },
  176: {
    eslogan: "Rye IPA lupulada.",
    descripcion: "Cerveza piloto: «Sunshine on Rye» usa muchísima malta especiada y cilantro para llevarse bien con una cantidad inhumana de lúpulo.",
    maridaje: ["Cabra con especias jerk", "Ramen tonkotsu", "Pan de jengibre"],
    consejo: "El cilantro indio acentúa el carácter cítrico de los lúpulos. Usa especias frescas para resaltar esa relación."
  },
  177: {
    eslogan: "Barley Wine inglesa.",
    descripcion: "Double Barley Wine destilada en hielo, elaborada por Chris, de Stone Brewing Co. (ver Sunmaid Stout), y los cerveceros de BrewDog. Tan robusta, resinosa y tremenda como la barba que le da nombre.",
    maridaje: ["Sopa de apio y Stilton", "Suflé de caramelo salado"],
    consejo: "Fermenta primero con la cepa American Ale y, al cabo de una semana, añade American Ale II para subir de verdad la graduación. Usa un starter para que la levadura esté lista y con ganas antes de la segunda adición."
  },
  178: {
    eslogan: "Session IPA de mora de los pantanos.",
    descripcion: "Esta cerveza tiene todo lo mejor de Hello My Name is Ingrid, con una excepción importante. Con un 4,4 %, Little Ingrid es una versión más ligera de nuestra celebración, infusionada con moras de los pantanos, de todo lo épico de Suecia. El vivo equilibrio cítrico de sus cuatro lúpulos es tan marcado como en la original.",
    maridaje: ["Scones con mermelada de mora de los pantanos", "Ostras con salsa de chile y eneldo", "Tarta de ruibarbo"],
    consejo: "Conseguir moras de los pantanos frescas puede implicar un viaje a Suecia, pero vaya si merecen la pena."
  },
  179: {
    eslogan: "India Pale Ale de un solo lúpulo.",
    descripcion: "Serie IPA is Dead 2015. Aunque suele combinarse con otros en las American Pale Ale e IPA, Chinook puede brillar de verdad cuando encabeza una cerveza él solo. La razón principal es su pino atronador, con un puñado de especias que te salta a la cara mientras estás tumbado en la playa. Un auténtico peso pesado del sector.",
    maridaje: ["Quesadillas de Monterey Jack con pollo especiado para fajitas", "Cóctel de langostinos marinados con chile, lima y cilantro", "Tarta de lima margarita"],
    consejo: "Chinook es un lúpulo que puede brillar solo, así que no seas tímido y échaselo a lo grande a esta IPA."
  },
  180: {
    eslogan: "India Pale Ale de un solo lúpulo.",
    descripcion: "Serie IPA is Dead 2015. Extremadamente floral, este lúpulo tan infravalorado es pariente del Galaxy y se cultivó por primera vez en el estado australiano de Victoria. Al principio se llamaba igual que cierta lager europea, pero intervinieron los abogados y perdió el prefijo «St-». Ella muestra sutiles notas especiadas, pero es ante todo un auténtico ramo de flores que evoca el hemisferio sur.",
    maridaje: ["Sándwich de cheddar en pan de centeno oscuro", "Samosas de cordero con salsa de chile", "Tarta de queso"],
    consejo: "Estas cervezas necesitan llegar a la densidad final para lucirse. Si la fermentación se resiste, prepara un starter y vuelve a inocular levadura viable para terminar el trabajo."
  },
  181: {
    eslogan: "India Pale Ale de un solo lúpulo.",
    descripcion: "De las llanuras centroeuropeas de Alemania llega algo muy diferente. Con un estallido de mandarina y naranja, Mandarina Bavaria aporta una base de sabor muy característica. Se debe a su progenitor, Cascade, y a un contenido de mirceno francamente enorme, del 70 %. Si para ti Alemania es solo lúpulos nobles, terrosos y especiados, Mandarina Bavaria te hará cambiar de idea.",
    maridaje: ["Rosbif con lavanda y tomillo", "Pollo kung pao picante", "Tarta de queso con caramelo y esencia de rosas"],
    consejo: "Ya hemos hablado de la importancia del lúpulo fresco, pero esta cerveza exige de verdad el más fresco de todos."
  },
  182: {
    eslogan: "India Pale Ale de un solo lúpulo.",
    descripcion: "Serie IPA is Dead 2015. Pioneer procede de los campos de lúpulo de Kent y, a quien espere algo clásicamente inglés, lo sorprende con un estallido inesperado de limón. Enmarcado por un carácter herbal y a cedro, este lúpulo británico de alfa alto tiene una viveza poco habitual en estas islas.",
    maridaje: ["Pollo teriyaki frito", "Pollo jalfrezi", "Fondant de chocolate y toffee"],
    consejo: "Añade y retira los lúpulos del dry hopping en un plazo de 3 días para captar lo mejor de ellos."
  },
  183: {
    eslogan: "India Pale Ale de lúpulo terminal.",
    descripcion: "Salvajemente amarga y excepcionalmente seca, esta IPA nace para morir en un día fijado. Muestra con orgullo su corta vida. No hay mejor momento para beberla que en cuanto le echas la zarpa. Un amargor increíble respaldado por aromas incesantes a resina, cítricos y fruta jugosa. Born To Die es una elegía a los lúpulos que se sacrificaron para crearla. Un lote pequeño increíblemente ambicioso y gratificante.",
    maridaje: ["Filete poco hecho con cebolla caramelizada", "Falda de ternera desmenuzada a la barbacoa", "Tarta de queso con caramelo salado"],
    consejo: "En esta cerveza, cuanto más fresco, mejor. Usa lúpulo fresco en la elaboración y en el dry hopping. Acondiciónala lo justo para que se suavice el potente aroma a hierba, y a beber."
  },
  184: {
    eslogan: "IPA de melón fresco.",
    descripcion: "Cerveza piloto con 200 kg de melón fresco y 5 kg de pepino fresco, añadidos tras la fermentación para crear el refresco de verano perfecto.",
    maridaje: ["Carpaccio de ternera", "Sopa fría de remolacha", "Ensalada coreana de sandía"],
    consejo: "Ten un buen robot de cocina para triturar todo el melón y el pepino, y cuela las semillas del melón."
  },
  185: {
    eslogan: "Bitter de Sorachi Ace.",
    descripcion: "Cerveza piloto: un giro a la bitter inglesa, con lúpulo Sorachi Ace de principio a fin para lucir su peculiar carácter a eneldo y limón.",
    maridaje: ["Pasteles piroshki griegos", "Salmón escalfado con salsa verde", "Tartaletas de masa filo con fresas"],
    consejo: "El toque de centeno añade un punto especiado que combina muy bien con los lúpulos."
  },
  186: {
    eslogan: "Session Stout gastronómica.",
    descripcion: "Cerveza piloto: stout de trufa y chocolate. Sus notas profundas, terrosas y tostadas la convierten en el sueño de cualquier gastrónomo.",
    maridaje: ["Pithivier de setas", "Faisán asado con col de Saboya", "Macarons de ganache de chocolate negro"],
    consejo: "Un poco de trufa da para mucho. Añade 5 g, espera 2 días y pon más si hace falta."
  },
  187: {
    eslogan: "Sinergia de lúpulo y levadura.",
    descripcion: "Saison lupulada con cítricos y fruta tropical.",
    maridaje: ["Pad thai", "Paella", "Salchicha de venado ahumada y curada"],
    consejo: "El macerado escalonado saca lo mejor de las materias primas. Si no puedes hacerlo, macera 60 minutos a 65 °C."
  },
  188: {
    eslogan: "Cerveza piloto: whisky sour deconstruido.",
    descripcion: "Un whisky sour deconstruido y reconstruido en forma de cerveza.",
    maridaje: ["Tarrina de salmón fresco y ahumado", "Pastel salado de frutos secos especiado", "Donuts de limón y semillas de amapola"],
    consejo: "Donuts de limón y semillas de amapola."
  },
  189: {
    eslogan: "Una Navidad alternativa.",
    descripcion: "Piensa en una tarta Bakewell con especias navideñas.",
    maridaje: ["Ensalada de arroz salvaje con setas silvestres", "Tortitas de manzana y jengibre", "Pudin de Navidad"],
    consejo: "En el hervido: canela, anís estrellado, clavo y pimienta de Guinea. Tras la fermentación, añade puré de frambuesa, concentrado de cereza, extracto de almendra amarga, virutas de roble americano y vainas de vainilla de Tahití."
  },
  190: {
    eslogan: "Pale Ale ligera.",
    descripcion: "Un especial de verano solo en barril, con una explosión de lúpulo al final del hervido y dry hopping hasta el infinito.",
    maridaje: ["Tacos de pescado a la parrilla", "Ensalada griega", "Queso de cabra"],
    consejo: "¡Asegúrate de que el lúpulo del dry hopping tenga mucho contacto con la cerveza! Si usas lúpulo en flor, ponle peso dentro de un saco de muselina."
  },
  191: {
    eslogan: "Black Barley Wine con lúpulos estadounidenses.",
    descripcion: "Elegida democráticamente por ti y la comunidad cervecera de BrewDog. Una maravillosa base de malta a tostada quemada, cargada de lúpulos americanos que aportan sabores florales y cítricos, con una cálida vainilla alcohólica y roble tostado.",
    maridaje: ["Tabla de embutidos (con salami italiano)", "Ensalada de lechuga con queso azul", "Volcán de chocolate negro intenso"],
    consejo: "Infusiona las virutas de roble y la vainilla en bolsas separadas durante el acondicionamiento en frío. Prueba cada 2 o 3 días: en cuanto el perfil te guste, podrás retirarlas fácilmente."
  },
  192: {
    eslogan: "Imperial Stout de aniversario.",
    descripcion: "Dog D es una cerveza muy especial que celebra 8 años de BrewDog. Como Dog A, B y C antes que ella, es una Imperial Stout con ingredientes especiales, solo que esta vez también la hemos envejecido en barrica. Cae en el vaso como materia oscura, con una espuma tostada profunda. La nariz es sutil pero poderosa, y en boca una base de toffee de melaza sostiene el lúpulo especiado y el calor del chile naga.",
    maridaje: ["Ternera desmenuzada con sriracha", "Tacos de ternera al chipotle", "Fondant de chocolate y chile"],
    consejo: "Infusiona el café en el mosto caliente durante periodos cortos para extraer mejor los aceites aromáticos sin ganar demasiado amargor."
  },
  193: {
    eslogan: "Una cerveza de lo más cautivadora.",
    descripcion: "Hinterland es una cerveza larga de crear y aún más larga de apreciar. En el aroma, un amargor tostado, profundo y reverberante y chocolate negro dulce. También humo de leña, vainilla intensa, moca y mazapán. Al probarla, Hinterland se va revelando a medida que pasa de la temperatura de bodega a algo más cálido: todo lo anterior, más fruta seca y ganache, hasta un final rotundamente cálido que evoca el licor de chocolate o el brandy de ciruela.",
    maridaje: ["Hamburguesa de búfalo con cheddar especiado", "Venado con especias cálidas (cardamomo) y boniato", "Helado de vainilla natural"],
    consejo: "Hacia el final de la fermentación, deja que la temperatura suba libremente. La levadura terminará de fermentar y eliminará los malos sabores de la cerveza."
  },
  194: {
    eslogan: "Belgian Tripel ácida.",
    descripcion: "Tripel ácida de 9 %, infusionada con melocotón y albaricoque, en colaboración con algunos de nuestros escritores de cerveza favoritos: Adrian Tierney-Jones, Matt Curtis y Jonny y Brad, de The Craft Beer Channel.",
    maridaje: ["Ensalada de verano con verduras encurtidas", "Costillas a la barbacoa", "Tarta de arándanos y almendra"],
    consejo: "Volvimos a elaborar un 20 % del volumen original de mosto, lo acidificamos en el hervidor y lo añadimos durante la fermentación para darle un final ácido."
  },
  195: {
    eslogan: "IPA de bayas nórdicas.",
    descripcion: "Mora de los pantanos, arándano rojo, arándano azul y espino amarillo se funden con lúpulos cítricos en un aroma intensamente dulce, afrutado y floral, con notas de malta tostada y estallidos tropicales. Esta IPA amarga y resinosa remata con un golpe de limón en la boca: la acidez de cereza y arándano lleva esta pale ale en una nueva dirección antes de un final largo y seco.",
    maridaje: ["Ensalada templada de queso de cabra", "Trifle o tarta de chocolate"],
    consejo: "La mezcla de bayas y lúpulos crea un sabor muy intenso; es una cerveza estupenda para gastar lúpulos que te sobren."
  },
  196: {
    eslogan: "Sour IPA infusionada con fruta.",
    descripcion: "Maravillosamente ácida, amarga, con pino y llena de frambuesas, arándanos y guindas. Ah, y es morada.",
    maridaje: ["Calabaza asada con mozzarella", "Tarta Selva Negra"],
    consejo: "Busca las bayas más maduras posibles para que aporten todo su jugo. Puedes congelarlas hasta que las tengas todas."
  },
  197: {
    eslogan: "Gose de mango lupulada.",
    descripcion: "Gose de mango lupulada y acidificada en el hervidor. Un delicado equilibrio de mango dulce y jugoso, lima ácida y salinidad.",
    maridaje: ["Okra frita", "Ceviche de lubina", "Dulce de azúcar con sal marina"],
    consejo: "Intenta usar los mangos más jugosos y maduros posibles."
  },
  198: {
    eslogan: "Altbier retro del norte de Alemania.",
    descripcion: "En esta Altbier retro al estilo del norte de Alemania hemos bajado el dry hopping a cero, pero hemos subido la malta para crear aromas enormes. Notas tostadas, de toffee y florales se disputan la supremacía en el vaso. Cuando llega al paladar, el amargor acerado se combina con la intensa malta seca y la sutil calidez del alcohol en un ataque a toda máquina a tus papilas.",
    maridaje: ["Gouda curado", "Salchicha bratwurst alemana", "Buñuelos de pera escalfada"],
    consejo: "Asegúrate de que el hervido sea lo bastante fuerte como para borbotear. Así se activan los sabores y no quedan compuestos no deseados, como el DMS."
  },
  199: {
    eslogan: "Ale de calabaza especiada y cítrica.",
    descripcion: "Le estamos dando la vuelta a Halloween. Pumpkin King no es la típica ale de calabaza untuosa y empalagosa. Sí, hay un enorme golpe embriagador de especias en nariz, pero le siguen sabores cítricos vivos y una textura ligera. Clásicos del otoño, dulces y especiados, como la nube tostada y la manzana de caramelo, son solo algunas de las notas complejas de nuestra retorcida versión, que tiene un 5,4 %.",
    maridaje: ["Sopa cremosa de sirope de arce y beicon", "Estofado especiado de pollo y verduras", "Tarta de calabaza"],
    consejo: "Experimenta con las especias para dar con el equilibrio que te guste. Por si no lo sabías, el anís estrellado tiene un sabor muy fuerte."
  },
  200: {
    eslogan: "Saison ligera de prueba.",
    descripcion: "Una vuelta a los orígenes de la Saison: un ligero toque especiado y terroso con destellos de limón y pimienta para una cerveza capaz de calmar la sed de cualquier temporero.",
    maridaje: ["Chuleta de cerdo con patatas fritas al romero", "Steak tartar", "Gofres belgas"],
    consejo: "Fermenta entre 21 y 24 °C para que esta saison quede lo más seca posible."
  },
  201: {
    eslogan: "El cóctel se encuentra con la cerveza.",
    descripcion: "Una ingeniosa mezcla de cóctel con lúpulos a pomelo, jengibre especiado y menta refrescante.",
    maridaje: ["Tamal", "Croquetas de bacalao", "Tarta de queso con menta"],
    consejo: "Usa más jengibre recién rallado en el macerado para darle a la cerveza un carácter muy especiado."
  },
  202: {
    eslogan: "Braggot de trigo y cítricos.",
    descripcion: "Braggot con miel de azahar. Floral y fácil de beber, con un toque cítrico.",
    maridaje: ["Caballa glaseada con soja y miel", "Jarretes de cordero con especias marroquíes", "Baklava"],
    consejo: "Si puedes, añade la miel de azahar al final de la fermentación para carbonatar la cerveza: así no se escapará su delicado aroma."
  },
  203: {
    eslogan: "Pale Ale lupulada y superligera.",
    descripcion: "Doodlebug es nuestra fusión de poca graduación y niveles enormes de lúpulo tropical: piensa en una mezcla de Hop Fiction y How to Disappear Completely y casi habrás acertado. Con un 2,8 %, Doodlebug sale solo en barril y va repleta de Amarillo, Chinook y Mosaic: una bomba zumbante de lúpulo con muy poco alcohol.",
    maridaje: ["Crema de garbanzos ligeramente especiada con curry", "Calamares fritos con una salsa suave", "Galletas de limón"],
    consejo: "El trigo y los copos de avena pueden ayudar a dar cuerpo a la cerveza y compensar la falta de alcohol."
  },
  204: {
    eslogan: "Kölsch con dry hopping.",
    descripcion: "No Label es una cerveza posmoderna, posgénero y no binaria: la primera del mundo hecha con lúpulos transgénero. Elaborada con plantas de lúpulo que cambiaron espontáneamente de hembra a macho, No Label va a su aire. Equilibra la sequedad ligera a galleta de la malta con delicados toques de ésteres afrutados de la fermentación. Por último, el dry hopping añade una capa de sabores tropicales y a pino del nuevo mundo que da un giro único a esta clásica Kölsch. Todos los beneficios se donaron a Queerest of the Queer, organizadores de eventos LGBTQI+.",
    maridaje: ["Ensalada de fresas y albahaca con feta", "Rape al horno con limón", "Cobbler de melocotón"],
    consejo: "Haz el dry hopping con una bolsa de muselina para tener más posibilidades de lograr la claridad característica de la Kölsch."
  },
  205: {
    eslogan: "Saison especiada de ruibarbo.",
    descripcion: "Saison especiada con pimienta en grano y ruibarbo.",
    maridaje: ["Chuletillas de cordero con raita de pepino", "Dal de guandú", "Crema cuajada de vainilla"],
    consejo: "Prepárate para darle tiempo de sobra a la levadura Saison. No es raro que la fermentación dure de 6 a 8 semanas."
  },
  206: {
    eslogan: "Una refrescante dosis de lúpulo.",
    descripcion: "El nivel de dry hopping de BrewDog aplicado a una cerveza con una base 100 % de malta Pilsner, y con menos de un 4,5 %, da un estilo que coquetea con varios otros. Piensa en aromas a hierba recién cortada, ortiga, uva blanca, melón y mandarina, con sabores parecidos que llevan a un final seco y amargo.",
    maridaje: ["Palmeritas de tomate y romero", "Bratwurst con chucrut", "Bizcocho de limón glaseado"],
    consejo: "Deja madurar la cerveza a baja temperatura de 3 a 4 semanas antes de añadir los lúpulos en seco."
  },
  207: {
    eslogan: "Equilibrio entre malta y lúpulo.",
    descripcion: "Las brown ales son el contrapunto perfecto para los lúpulos C resinosos: sus notas de pino contrastan de maravilla con las notas más dulces y a frutos secos de la malta. Lo mejor de dos mundos.",
    maridaje: ["Sopa de calabaza y salvia", "Sándwich de rosbif y rábano picante", "Dulce de azúcar y mantequilla"],
    consejo: "Un agua rica en carbonatos acentuará las notas de malta para equilibrar mejor los contundentes lúpulos."
  },
  208: {
    eslogan: "Red Rye IPA.",
    descripcion: "Este exterminador con tentáculos pega fuerte: diez golpes, para ser exactos. Cada adición de lúpulo suma capas intensas de profundidad a esta Red Rye IPA. Caramelo tostado y toffee de panal de las maltas Crystal, la riqueza del cacao de la malta muy tostada y el toque especiado del centeno. La viveza cítrica del Citra y la resina robusta del Chinook. Este lote pequeño y exclusivo combina una intensidad directa con una complejidad retorcida. La lata luce una increíble ilustración personalizada de Joe Wilson.",
    maridaje: ["Ensalada de rúcula y mozzarella con aliño de pimienta", "Fletán frito con buñuelos de boniato", "Tarta de pomelo y naranja sanguina"],
    consejo: "Un 20 % de maltas especiales puede crear problemas al recoger el mosto. Cuidado con no arrastrar el lecho de grano hacia las placas."
  },
  209: {
    eslogan: "Berliner Weisse afrutada.",
    descripcion: "Ácida y seca, con un golpe de frutos de verano, como un crumble de ruibarbo.",
    maridaje: ["Salmón a la parrilla", "Bastones fritos de macarrones con queso", "Tarta de queso con coulis de frambuesa"],
    consejo: "Añade fruta al final del hervido durante 10 minutos y más fruta en la maduración. No hiervas más de 15 minutos."
  },
  210: {
    eslogan: "Black IPA de temporada.",
    descripcion: "Este estilo, en el filo entre una India Pale Ale y una stout, nos encanta de verdad. Las Black IPA son un gran escaparate de la habilidad de nuestro equipo, que equilibra muchos sabores complejos y retorcidos al mismo tiempo. Los cítricos, el mango y el pino de los lúpulos, tres de nuestros favoritos de siempre, contrastan en todo momento con la sequedad tostada de la malta.",
    maridaje: ["Brochetas de langostinos", "Fletán con ensalada de mango y tomate", "Helado de menta y chocolate"],
    consejo: "Pesa las maltas con la mayor precisión posible para lograr el equilibrio adecuado."
  },
  211: {
    eslogan: "IPA infusionada con cítricos.",
    descripcion: "Contundentes aromas a lúpulo resinoso salen disparados del vaso; ligeras notas florales y cítricas juegan con un enorme carácter a pino. Muestra Citra, Simcoe y Amarillo en su mejor momento. Una gran dosis de piel de pomelo aporta remolinos de frescura que acentúan el dry hopping y se apoyan en la base de malta seca a galleta.",
    maridaje: ["Ceviche mexicano", "Curry verde tailandés con cilantro y lima", "Suflé de pomelo"],
    consejo: "Ralla solo la superficie de la piel de los cítricos para liberar sus compuestos más aromáticos. Evita la parte blanca: daría un amargor intenso y desagradable."
  },
  212: {
    eslogan: "Berliner Weisse con cítricos japoneses.",
    descripcion: "Los cítricos japoneses intensifican la acidez de este clásico alemán.",
    maridaje: ["Alitas de pollo ahumadas", "Ramen de miso", "Tarta de queso con yuzu"],
    consejo: "Límpialo todo dos veces. Lo único que quieres es la acidez limpia de los lactobacilos."
  },
  213: {
    eslogan: "IPA del equipo piloto.",
    descripcion: "Un experimento de equilibrio de lúpulos en el equipo piloto. Pomelo, naranja y resina en primer plano.",
    maridaje: ["Pakora de coliflor con chutney de mango", "Penne con tomate y queso ahumado", "Helado de caramelo salado con cacahuetes"],
    consejo: "No hagas dry hopping: te interesa saber lo bien que equilibraste los lúpulos en la sala de cocción."
  },
  214: {
    eslogan: "IPA con lúpulo Enigma.",
    descripcion: "Un juego travieso con un lúpulo nuevo en el equipo piloto. Espera notas de grosella roja, melón y cítricos. Una posibilidad intrigante para el futuro.",
    maridaje: ["Jalapeños rellenos con salsa de queso azul", "Chuleta T-bone con cebolla frita", "Tarta de zanahoria con crema de queso"],
    consejo: "Enigma tiene un alfa ácido muy alto, así que cuidado con pasarte con el lúpulo de amargor."
  },
  215: {
    eslogan: "Oatmeal Milk Stout. Oscura. Tostada. Aterciopelada.",
    descripcion: "Lo bueno se hace esperar. Esta suave y tostada Oatmeal Milk Stout arrasó en nuestro Prototype Challenge de 2015. El café tostado y el chocolate conducen a una riqueza decadente y con cuerpo, de profundidades casi inexploradas, con la textura aterciopelada de la avena y un toque de trigo. La acompañan en todo momento los lúpulos Magnum y Sorachi Ace; este último aporta una intensa vainilla suave y frutos negros en su largo y gratificante final.",
    maridaje: ["Buñuelos de ostras", "Estofado de jarrete de ternera", "Un batido Shakin' Jesse"],
    consejo: "Hay mucha malta especial en el macerado. Recoge el mosto despacio y con calma: si aumentas demasiado el flujo y arrastras el lecho de grano, será bajo tu responsabilidad."
  },
  216: {
    eslogan: "Session IPA de un solo lúpulo.",
    descripcion: "Nos encanta el lúpulo. Adoramos y veneramos su capacidad para transformar la cerveza. Podría decirse que tenemos una adicción terminal. Para celebrar este fetiche, convertimos a nuestros favoritos en protagonistas de ediciones limitadas de un solo lúpulo. Sin actores secundarios, sin extras, sin concesiones. El lúpulo es el héroe. Una base de malta a galleta da paso a pino resinoso con explosivas notas cítricas y culmina en un golpe de mango y un largo final amargo. Es pura fusión de lúpulo, una implosión sensorial. Nuestro as en la manga: devastadoramente singular y deliciosamente amarga. Un as en cada ocasión.",
    maridaje: ["Sándwich Reuben", "Hamburguesa de halloumi y chile dulce", "Tarta de merengue con maracuyá"],
    consejo: "Prueba a añadir una pequeña parte del lúpulo al hervidor antes de que hierva, como lúpulo de primer mosto."
  },
  217: {
    eslogan: "Ale de colaboración censurada.",
    descripcion: "Esta cerveza inspirada en el mezcal es el resto del naufragio de una colaboración con los antiguos cerveceros artesanos Ballast Point. Creada para capturar los sabores del mezcal, arde lentamente con notas de turba y madera ligera y un intenso carácter afrutado.",
    maridaje: ["Aguachile de gambas", "Solomillo marinado en mezcal", "Panna cotta de albahaca con fresas"],
    consejo: "Clava tu puta bandera en el mástil: independencia o muerte."
  },
  218: {
    eslogan: "Nuestra IPA implacable con un giro belga.",
    descripcion: "Jack Hammer lleva mucho tiempo arrasando en solitario. Ahora, la IPA amarga y retorcida por excelencia ha engendrado cuatro descendientes Hammer Head. Monk Hammer es el primero de nuestros híbridos supercargados. Un santo varón de capa oscura con un golpe nada santo. La levadura belga y los lúpulos americanos se unen a escala cardenalicia. Prepárate para un pomelo de proporciones bíblicas, inclina la cabeza ante una ola de levadura especiada y afrutada y santíguate antes del más amargo de los finales. Deja que tus sentidos sucumban a esta encarnación del siglo XXI. Monk Hammer: adorar a diario.",
    maridaje: ["Pizza de pollo al pesto", "Coles de Bruselas guisadas a la cerveza", "Crème brûlée"],
    consejo: "El oxígeno es fundamental para esta cepa de levadura, así que airea bien el mosto."
  },
  219: {
    eslogan: "Pils alemana renovada.",
    descripcion: "Nuestra versión de una lager alemana ligera, seca y amarga. Con el lúpulo al volante y la malta en el asiento de atrás, Pils 2.0 se prepara para convertirse en una cerveza habitual.",
    maridaje: ["Sushi de atún y salmón (¡con mucho wasabi!)", "Burrito de pollo al chipotle", "Crema de ruibarbo con galletas de mantequilla"],
    consejo: "Dale mucho tiempo de maduración en frío para conseguir un sabor limpio y nítido."
  },
  220: {
    eslogan: "Berliner Weisse infusionada con fruta.",
    descripcion: "Traemos de vuelta nuestra serie Blitz en 2016. Cada Blitz que hacemos es distinta, por el proceso de acidificación espontánea, y cada versión tiene una gran mezcla de todos los sabores que buscamos en una Berliner Weisse.",
    maridaje: ["Tablas de quesos", "Sushi y sashimi", "Patatas fritas con buen aceite y sal", "Macarrones con queso"],
    consejo: "Cuando tengas un buen cultivo de lactobacilos, aparta medio fermentador y añádele mosto fresco. Lo mantendrás vivo mientras esté caliente, sin oxígeno y vayas liberando la presión. Podrás usar ese cultivo líquido en la próxima cerveza y reutilizarlo una y otra y otra vez... ¡como una masa madre!"
  },
  221: {
    eslogan: "Imperial Stout del noveno aniversario.",
    descripcion: "Dog E es una cerveza muy especial que conmemora nuestro noveno año, en 2016. Apareció por primera vez como AB:04 en 2010, quizá la cerveza más codiciada que hemos hecho. Es una Imperial Stout de 16,1 % elaborada con cantidades ingentes de maltas oscuras, cacao puro y café, equilibrada con una sutil adición de chile naga y envejecida en barrica. Perfecta para guardar en tu bodega o para beber fresca si tienes la suerte de echarle la zarpa a una botella.",
    maridaje: ["Bollos de cerdo char siu", "Empanadillas de ternera picantes", "Tarta de queso y chocolate"],
    consejo: "Los estilos más fuertes (como las Imperial Stout) puedes guardarlos en la bodega y abrir una botella cada pocos meses para ver cómo evolucionan: a menudo la cerveza gana sabores nuevos e increíbles."
  },
  222: {
    eslogan: "Una cerveza de lo más cautivadora. Envejecida en barricas de bourbon.",
    descripcion: "Hinterland es una cerveza larga de crear y aún más larga de apreciar. En el aroma, un amargor tostado, profundo y reverberante y chocolate negro dulce. También humo de leña, vainilla intensa, moca y mazapán. Al probarla, Hinterland se va revelando a medida que pasa de la temperatura de bodega a algo más cálido: todo lo anterior, más fruta seca y ganache, hasta un final rotundamente cálido que evoca el licor de chocolate o el brandy de ciruela. Envejecida en barricas de bourbon.",
    maridaje: ["Hamburguesa de búfalo con cheddar especiado", "Venado con especias cálidas (cardamomo) y boniato", "Helado de vainilla natural"],
    consejo: "Hacia el final de la fermentación, deja que la temperatura suba libremente. La levadura terminará de fermentar y eliminará los malos sabores de la cerveza."
  },
  223: {
    eslogan: "Barley Wine de tiramisú.",
    descripcion: "Una Barley Wine inglesa elaborada con café y leche, con intensos sabores tostados y a caramelo. Para completar el efecto tiramisú, la hemos mezclado con una Imperial Stout envejecida 3 años en barrica de ron.",
    maridaje: ["Queso Cornish Yarg", "Panna cotta de vainilla y frambuesa", "Salami de jabalí"],
    consejo: "Usa solo café en grano muy seco, como el de Sumatra. Así los aceites del café no afectarán a la retención de espuma."
  },
  224: {
    eslogan: "Red Rye IPA envejecida en barrica de whisky de centeno.",
    descripcion: "Este exterminador con tentáculos pega fuerte: diez golpes, para ser exactos. Cada adición de lúpulo suma capas intensas de profundidad a esta Red Rye IPA. Caramelo tostado y toffee de panal de las maltas Crystal, la riqueza del cacao de la malta muy tostada y el toque especiado del centeno. La viveza cítrica del Citra y la resina robusta del Chinook. Este lote pequeño y exclusivo combina una intensidad directa con una complejidad retorcida. Envejecida en barricas de whisky de centeno.",
    maridaje: ["Ensalada de rúcula y mozzarella con aliño de pimienta", "Fletán frito con buñuelos de boniato", "Tarta de pomelo y naranja sanguina"],
    consejo: "Un 20 % de maltas especiales puede crear problemas al recoger el mosto. Cuidado con no arrastrar el lecho de grano hacia las placas."
  },
  225: {
    eslogan: "Lager del siglo XXI.",
    descripcion: "Una Pils alemana de 4,7 % con un carácter de malta ligero, a galleta y tostado, sobre el que se construye un amargor de lúpulo que aporta complejidad y un final largo y seco.",
    maridaje: ["Alitas de pollo jerk jamaicanas", "Corn dogs", "Sundae de helado de fresa"],
    consejo: "Vigila la temperatura de fermentación para conseguir las notas nítidas que distinguen a una buena Pilsner."
  },
  226: {
    eslogan: "Imperial Stout envejecida en barrica de Islay.",
    descripcion: "Un intenso humo de turba se superpone al decadente café tostado y al chocolate en nuestra stout Paradox envejecida en barricas de Islay. Una de las cervezas más ahumadas que hemos hecho.",
    maridaje: ["Ensalada de caballa ahumada y rábano", "Ossobuco", "Brownie de chocolate negro y caramelo salado"],
    consejo: "Consigue una barrica de whisky para dar más profundidad a tu cerveza. También puedes usar virutas de roble o madera empapada en whisky."
  },
  227: {
    eslogan: "Session IPA de un solo lúpulo.",
    descripcion: "Nos encanta el lúpulo. Adoramos y veneramos su capacidad para transformar la cerveza. Podría decirse que tenemos una adicción terminal. Para celebrar este fetiche, convertimos a nuestros favoritos en protagonistas de ediciones limitadas de un solo lúpulo. Sin actores secundarios, sin extras, sin concesiones. El lúpulo es el héroe. Una base de malta a galleta da paso a un intenso pino resinoso con notas cítricas y culmina en un golpe de pomelo y un largo final amargo. Nuestro as en la manga: devastadoramente singular y deliciosamente amarga. Un as en cada ocasión.",
    maridaje: ["Croquetas de patata cubiertas de queso", "Perrito caliente al estilo de Chicago", "Beignet"],
    consejo: "Usa lúpulo en flor para el dry hopping. Es mucho más fácil de retirar."
  },
  228: {
    eslogan: "Triple IPA de guindas.",
    descripcion: "Dimos a nuestros clientes las llaves de la fábrica y les dejamos elegir todos los aspectos de esta cerveza. Las guindas se combinan con un lúpulo afrutado sobre una base de malta a galleta, con un toque de calidez alcohólica y un fondo de roble.",
    maridaje: ["Confit de pato con salsa de cerezas", "Costillas cajún", "Gofres de suero de mantequilla"],
    consejo: "Implica a tantos amigos como puedas para que sea una cerveza realmente democrática."
  },
  229: {
    eslogan: "IPA de mango y chile.",
    descripcion: "El señor supremo de las IPA de mango y chile da un golpe afrutado y mucho más. Sale de un naranja ligeramente turbio. Un asalto tropical a la nariz, con mango, piña, albaricoque y cítricos. Le siguen toques de chile y maltas dulces. La fruta se disipa y da paso a una patada de chile, no abrasadora pero sin duda presente, y a un largo final amargo. ¡Viva el señor goloso y de mal genio!",
    maridaje: ["Tacos de pescado de Baja California", "Ensalada de mango verde", "Galletas de avena con caramelo de mantequilla salada"],
    consejo: "Esta fermentación va a ser salvaje. Usa un tubo de purga en vez de un airlock para soportar la actividad extra."
  },
  230: {
    eslogan: "Nuestra IPA implacable con un giro de malta oscura.",
    descripcion: "Jack Hammer lleva mucho tiempo arrasando en solitario. Ahora, la IPA amarga y retorcida por excelencia ha engendrado cuatro descendientes Hammer Head. Black Hammer es la segunda de nuestras IPA híbridas. Una bestia de corazón negro que no hace prisioneros. Lúpulos americanos y malta oscura se unen para hacer travesuras. Pomelo y café chocan en una sobrecarga sensorial: una llamada de atención para las demás IPA. Oleadas fundidas de pomelo crecen y al final ceden ante el ataque tostado y amargo. Mantente firme y empuña el Black Hammer con cuidado. Mira al abismo negro y sucumbe al lado oscuro.",
    maridaje: ["Alitas Buffalo con salsa de queso azul", "Tacos de espinacas y feta", "Galletas con triple chocolate"],
    consejo: "Puede que tengas que dejar el dry hopping un poco más de lo habitual para que se equilibren los sabores."
  },
  231: {
    eslogan: "Session IPA de un solo lúpulo.",
    descripcion: "Nos encanta el lúpulo. Adoramos y veneramos su capacidad para transformar la cerveza. Podría decirse que tenemos una adicción terminal. Para celebrar este fetiche, convertimos a nuestros favoritos en protagonistas de ediciones limitadas de un solo lúpulo. Sin actores secundarios, sin extras, sin concesiones. El lúpulo es el héroe. Una base de malta a galleta con capas de bayas y resina culmina en un golpe de ralladura de lima y un explosivo final amargo y cítrico. Nuestro as en la manga: devastadoramente singular y deliciosamente amarga. Un as en cada ocasión.",
    maridaje: ["Bastones de calabacín fritos", "Lubina al curry", "Tarta de pistacho en capas"],
    consejo: "Deja reposar el mosto 30 minutos tras apagar el fuego, antes de enfriarlo, para sacar el máximo partido a esa última adición de lúpulo."
  },
  232: {
    eslogan: "Nuestra IPA implacable con un giro ardiente.",
    descripcion: "Chili Hammer es el tercero de nuestros híbridos supercargados. Un asesino picante y de lengua suave. El chile y los lúpulos americanos se unen para dar un sabor más grande que Texas. Piel de cítricos y mango, con un toque de especias en nariz. Ofrece mucho pomelo y mango con una suave patada de chile, seguida del más amargo de los finales. Chili Hammer: sube el fuego.",
    maridaje: ["Tajín de berenjena y garbanzos", "Chili con carne de bomberos", "Batido de vainilla"],
    consejo: "Hay multitud de chiles con los que experimentar. Prueba la diferencia entre el de árbol y el habanero."
  },
  233: {
    eslogan: "Session IPA de un solo lúpulo.",
    descripcion: "Nos encanta el lúpulo. Adoramos y veneramos su capacidad para transformar la cerveza. Podría decirse que tenemos una adicción terminal. Para celebrar este fetiche, convertimos a nuestros favoritos en protagonistas de ediciones limitadas de un solo lúpulo. Sin actores secundarios, sin extras, sin concesiones. El lúpulo es el héroe. Una base de malta a galleta da paso a una intensa fruta tropical, con notas amargas de resina, y culmina en un explosivo golpe de papaya y un largo final amargo. Nuestro as en la manga: devastadoramente singular y deliciosamente amarga. Un as en cada ocasión.",
    maridaje: ["Ensalada de pollo, mango y chile", "Gambas fritas con coco", "Tarta invertida de piña"],
    consejo: "Si te cuesta equilibrar la malta y el lúpulo, sube un poco la malta especial hasta dar con tu punto ideal."
  },
  234: {
    eslogan: "Nuestra IPA implacable con un giro especiado.",
    descripcion: "Rye Hammer es el cuarto de nuestros híbridos supercargados. Una bestia cervecera con sabor a pan. El centeno y los lúpulos americanos se unen en una superpotencia agrícola. Aroma a maltas tostadas, pan de centeno y sutiles lúpulos florales. Pomelo, caramelo tostado y notas de malta afrutada, seguidos del más amargo de los finales. Rye Hammer: el pan líquido de cada día.",
    maridaje: ["Tostada de salmón ahumado", "Schäufele (paletilla de cerdo asada)", "Pastel de manzana y centeno"],
    consejo: "La cantidad de centeno no debería atascar el macerado, pero si tienes problemas, añadir cascarilla de arroz puede ayudar."
  },
  235: {
    eslogan: "Café y cigarrillos.",
    descripcion: "Cargada de notas de café tostado y equilibrada con un complejo carácter a tabaco. Con sabores ahumados de la malta, nuestra colaboración con Beavertown se envejece en barrica, ¡pero no sabremos cuánto tiempo hasta que esté lista!",
    maridaje: ["Chili de ternera desmenuzada con chile ancho", "Tajín de cheddar curado, garbanzos y verduras asadas"],
    consejo: "Añade el azúcar moscovado oscuro en los últimos diez minutos del hervido."
  },
  236: {
    eslogan: "Un clásico bávaro relajado.",
    descripcion: "Nuestra versión de uno de los estilos de cerveza más populares jamás creados. Una celebración de la malta ligera a pan, con toques tostados y un amargor suave.",
    maridaje: ["Bagel de ternera en salazón con mostaza y pepinillos", "Ramen de panceta", "Ensalada de remolacha y queso de cabra"],
    consejo: "La maduración en frío es clave en los estilos alemanes tradicionales. Una Helles vive o muere por sus sabores ligeros a malta, pan y tostado: dales meses para desarrollarse (a baja temperatura) y tendrás una Helles excepcional."
  },
  237: {
    eslogan: "Especiada, masticable y dulce.",
    descripcion: "Una Barley Wine enorme y masticable, cargada de amargor y equilibrada con una combinación dulce y picante de mango y chile. Fue una cerveza conceptual con tan buena acogida que la ajustamos y se convirtió en Neon Overlord.",
    maridaje: ["Samosas de verduras", "Curry verde tailandés de pollo", "Panna cotta de vainilla"],
    consejo: "Abre los chiles y ponlos en una bolsa de muselina para poder sacarlos cuando el picante esté a tu gusto."
  },
  238: {
    eslogan: "India Pale Ale.",
    descripcion: "Una cerveza elaborada especialmente para el British Science Festival, celebrado en Swansea.",
    maridaje: ["Pollo katsu", "Tortilla de queso y jamón", "Tarta de calabaza"],
    consejo: "En esta cerveza todo depende del equilibrio entre la base de malta y el aroma a lúpulo fresco. Cuanto más fresco sea el lúpulo, mejor."
  },
  239: {
    eslogan: "Berliner Weisse infusionada con miel y limón.",
    descripcion: "En Honey & Lemon Blitz, el carácter ácido de la Berliner Weisse se multiplica con la acidez del limón; una malta ligera a pan y un toque de miel cálida la frenan justo antes de que destroce el paladar.",
    maridaje: ["Bacalao al horno en costra de hierbas", "Merengue con bayas y nata", "Bizcocho de limón glaseado"],
    consejo: "No te pases con la malta ahumada: es solo un sabor de fondo y no debe destacar en la cerveza terminada."
  },
  240: {
    eslogan: "Berliner Weisse de limón y cilantro.",
    descripcion: "Bélgica se encuentra con Berlín: un increíble carácter de saison con un filo ácido vivo y vibrante.",
    maridaje: ["Tarta de taleggio y espinacas", "Adobo de pollo filipino", "Flan de caramelo"],
    consejo: "Quedará muy seca por la acción de la levadura."
  },
  241: {
    eslogan: "Double IPA de mora de los pantanos.",
    descripcion: "Pedimos al público que nos dijera qué cerveza de todo nuestro catálogo deberíamos volver a elaborar. Eligió bien. Las moras de los pantanos se unen a lúpulos de todo el mundo en un auténtico alboroto de fruta sobre una base de malta caramelo.",
    maridaje: ["Langostinos en tempura", "Contramuslos de pollo glaseados con soja", "Suflé de frambuesa"],
    consejo: "Añade las moras de los pantanos al trasegar la cerveza tras la fermentación primaria. Tritúralas hasta hacer una pasta para extraer el máximo sabor."
  },
  242: {
    eslogan: "Amber Ale democrática.",
    descripcion: "¡La diseñó nuestro equipo y la embotellamos solo para nosotros! Elegimos una red ale de 8 %, con lúpulos de Nueva Zelanda en el macerado y en el primer mosto.",
    maridaje: ["Pollo katsu empanado con panko", "Ploughman's clásico con cheddar", "Tarta de nueces pecanas"],
    consejo: "Cuando esté lista, lleva unas botellas a tu bar BrewDog y pregunta al equipo si te ha salido bien: ¡son los únicos que pueden decírtelo con seguridad! Seguro que además conocen a otros cerveceros caseros y aficionados de la zona con los que compartir experiencias y de los que recibir buenos consejos de primera mano."
  },
  243: {
    eslogan: "Berliner Weisse botánica.",
    descripcion: "En nuestra serie Blitz elaboramos Berliner Weisse superácidas y de poco alcohol, normalmente infusionadas con mucha fruta ácida, pero este lote usa botánicos de ginebra.",
    maridaje: ["Terrina de caza con encurtidos", "Tacos de pescado", "Melocotón Melba"],
    consejo: "Abre o machaca las bayas de enebro para sacarles el máximo sabor y aroma."
  },
  244: {
    eslogan: "Stout de regaliz y grosella negra.",
    descripcion: "AB:21 es una Imperial Stout infusionada con regaliz y grosella negra. Con un imponente 12 %, esta cerveza oscura, enorme y decadente rebaja el tostado carbonizado y se centra en el chocolate intenso y la fruta negra propios del estilo.",
    maridaje: ["Pastel de ternera con verduras de invierno", "Tarta de chocolate", "Panna cotta de grosella negra"],
    consejo: "Como todas nuestras Abstrakt, es estupenda para envejecer. Presta muchísima atención en todo momento: un pequeño fallo ahora será un desastre dentro de unos años."
  },
  245: {
    eslogan: "Imperial Red Ale.",
    descripcion: "Dimos a nuestros Equity Punks las llaves de la fábrica y les dejamos elaborar la cerveza, además de participar en charlas y visitar nuestra sede. Solo los Equity Punks votaron la receta.",
    maridaje: ["Hamburguesa completa con patatas picantes", "Pan de plátano templado", "Bizcocho de piña"],
    consejo: "Tuesta ligeramente las virutas de coco para que interactúen mejor con el mosto caliente."
  },
  246: {
    eslogan: "La vida es una apuesta.",
    descripcion: "Con Casino Rye Ale hemos repartido nuestras apuestas y doblado la de la malta, con cebada y centeno en la receta.",
    maridaje: ["Pastelitos de cangrejo", "Burrito picante de frijoles", "Dundee cake (bizcocho escocés de frutas)"],
    consejo: "No recomendamos la ruleta para diseñar cerveza. El juego de la botella es mucho más sensato. Hazla con los ingredientes más frescos que puedas. Intenta elaborarla lo más cerca posible del día de entrega y apuesta 10 brewbucks al 17 negro por nosotros."
  },
  247: {
    eslogan: "Porter de coco y vainilla.",
    descripcion: "Una cerveza oscura y decadente elaborada con coco, vainilla y cacao.",
    maridaje: ["Rendang de ternera", "Macaroons de coco", "Profiteroles con nata chantillí"],
    consejo: "No te cortes con el coco tostado: es un sabor delicado comparado con el resto de la cerveza, ¡así que vuélvete loco! Si cerca de ti crece tojo silvestre, échale también un poco para dar un refuerzo natural y local al sabor a coco."
  },
  248: {
    eslogan: "Pale Ale de mango y piña.",
    descripcion: "Elaborada en colaboración con Twin Atlantic, la banda cabeza de cartel de nuestra junta anual, esta pale de estilo estadounidense lleva algunos de nuestros lúpulos favoritos y va cargada de fruta tropical.",
    maridaje: ["Brochetas de pollo jerk con salsa de mango", "Ensalada de aguacate y cítricos", "Tarta invertida de piña"],
    consejo: "Si no encuentras una buena banda escocesa con la que colaborar, sube el volumen y diviértete haciendo pogo mientras maceras. Usa fruta madura pero fresca y prepárate para perder algo de volumen con ella. Valdrá la pena."
  },
  249: {
    eslogan: "Quadruple India Pale Ale.",
    descripcion: "Hop Shot es un disparo de lúpulo a toda velocidad. Nuestro último experimento de destilación en hielo es una West Coast IPA sometida a temperaturas antárticas y concentrada retirando el hielo que se forma. El resultado es una granada de lúpulo de 22 % en una botella de 110 ml.",
    maridaje: ["Curry phall", "Burrito de cerdo con salsa de habanero, mango y chile", "Bizcocho de jengibre y pomelo"],
    consejo: "Este nivel de alcohol se puede alcanzar con un congelador doméstico. Usa un recipiente con un grifo cerca del fondo para sacar la cerveza concentrada sin congelar que queda bajo el hielo. Quizá tengas que repetirlo tres o cuatro veces. Cuanto más la enfríes, más alcohol tendrá. Ten cuidado de no diluir demasiado el líquido concentrado al sacarlo."
  },
  250: {
    eslogan: "Rye India Pale Ale.",
    descripcion: "Una Rye IPA de 7,2 % cargada de notas de pomelo, cítricos y un enorme amargor resinoso, con carácter de centeno. Los sabores de Centennial y Columbus se amplifican con el centeno, especiado y seco.",
    maridaje: ["Pastelitos de salmón con ensalada de rúcula", "Queso de cabra al horno", "Victoria sponge clásico (bizcocho relleno de mermelada)"],
    consejo: "Prepárate para un lavado largo, porque lleva muchísimo centeno."
  },
  251: {
    eslogan: "Belgian Pale con Sorachi Ace.",
    descripcion: "Una pale ale fermentada con levadura belga y especiada con semillas de cilantro.",
    maridaje: ["Rollito de sushi California", "Pizza de parmesano y rúcula", "Tarta de coco"],
    consejo: "Si haces dry hopping con más Sorachi Ace, conseguirás un estupendo golpe extra de limón, pero avisamos: por el camino pasará por variaciones interesantes, como el coco e incluso el chicle. Dale tiempo y volverá a esa preciosa ralladura de limón, que acompañará de maravilla al cilantro."
  },
  252: {
    eslogan: "Lager pálida.",
    descripcion: "Una lager pálida, con malta tostada a galleta equilibrada por un amargor robusto y especiado.",
    maridaje: ["Hamburguesa de pollo cajún", "Brie al horno", "Bruschetta de tomate y hierbas"],
    consejo: "Para clavar este estilo tienes que acertar con el agua. Investiga un poco sobre perfiles de agua y pregunta en una cervecera local si pueden ayudarte con algún tratamiento."
  },
  253: {
    eslogan: "Malta especiada y melosa.",
    descripcion: "Una Scotch Ale centrada en la malta, con una mezcla compleja pero suave de corteza tostada, caramelo, toques de cacao y un ligero lúpulo especiado.",
    maridaje: ["Terrina de caza", "Picantón a la barbacoa", "Clootie dumpling"],
    consejo: "Mezcla las maltas antes de empezar para que el almidón se convierta en azúcar por igual y el lecho de grano sea más uniforme al filtrar y lavar. Cuesta mucho menos trabajo que remover a mano las maltas especiales dentro del macerador."
  },
  254: {
    eslogan: "Nítida, sin filtrar y buenísima.",
    descripcion: "Una lager pálida, con malta tostada a galleta equilibrada por un amargor robusto y especiado.",
    maridaje: ["Bratwurst con mostaza", "Asado de cerdo con alcaravea", "Bizcocho de jengibre"],
    consejo: "Kellerbier significa cerveza de bodega. Si no tienes bodega, mantén la temperatura de fermentación lo más parecida posible a la de un sótano bávaro."
  },
  255: {
    eslogan: "Ale belga especiada.",
    descripcion: "Intensas notas especiadas y cítricas respaldadas por un filo amargo y una base de malta a galleta, cálida pero seca. Esta cerveza se luce de verdad tras unas semanas en una bodega fresca.",
    maridaje: ["Pastelitos de cangrejo con cilantro y chile", "Pasta con albahaca", "Tarta de queso con naranja caramelizada"],
    consejo: "Elabora el doble de Belgian Tripel de la que pensabas envejecer: ¡sola también está increíble!"
  },
  256: {
    eslogan: "Jugosa, tropical y cítrica.",
    descripcion: "Una IPA al estilo de Vermont, con poco amargor de fondo y cargada de un intenso carácter a fruta jugosa.",
    maridaje: ["Pollo korma", "Ensalada de cola de langosta", "Tajín de garbanzos y albaricoque"],
    consejo: "Añade los lúpulos del dry hopping en bolsas de muselina separadas: aumentarás el contacto y quedarán menos restos de lúpulo en la cerveza, sin perder su característico aspecto turbio."
  },
  257: {
    eslogan: "Oatmeal Milk Stout.",
    descripcion: "Esta cerveza única está repleta de los sabores y texturas decadentes de las Imperial Stout. La lata luce una ilustración exclusiva de The Red Dress.",
    maridaje: ["Venado a la sartén con moras", "Tarta de higos", "Tarta de chocolate negro y café"],
    consejo: "En las adiciones en seco, el contacto es clave. Ponle peso al café y a las virutas de cacao y repártelos en varias bolsas de muselina si puedes. No es una ciencia exacta: prueba sobre la marcha y cambia el café o el cacao por otros frescos si a los cinco días no tienes el sabor que buscas. Con la vainilla no tendrás este problema."
  },
  258: {
    eslogan: "Imperial Stout envejecida en barrica de whisky de centeno.",
    descripcion: "En 2006, James y Martin asaltaron una cena cervecera de Michael Jackson, el aclamado escritor de cerveza y whisky, y lo convencieron para que probara una de sus cervezas caseras. Fue un momento decisivo en la prehistoria de BrewDog, y aquella cerveza fue la primera encarnación de la ubicua Paradox. Envejecida en distintas barricas a lo largo de los años, Paradox es oscura, decadente y envolvente. Se disfruta fresca; envejecida es un fenómeno.",
    maridaje: ["Chuletillas de cordero a la brasa", "Falda de ternera a la barbacoa", "Mousse de chocolate y fresa"],
    consejo: "Lo bonito de esta cerveza es lo bien que se presta a infusiones y envejecimientos. Experimenta con distintos ingredientes mientras madura, pruébala a menudo para ver cómo evoluciona y envásala en su mejor momento."
  },
  259: {
    eslogan: "Una stout de isla en isla.",
    descripcion: "Tropic Thunder es la ganadora del primer concurso #HomeBrewDog. Esta creación de Tom Doyle fue la mejor valorada de las 307 cervezas que se probaron. Una stout compleja y con cuerpo, cargada de chocolate, moca y sabores tostados, que termina con un vibrante estallido de naranja.",
    maridaje: ["Pastel de ternera y riñones", "Carnitas de cerdo", "Brownies de chocolate y naranja"],
    consejo: "Si te sientes aventurero y no te has bebido todo el lote nada más probarlo, caliéntala con especias, como harías con vino o sidra. La canela y el clavo le van muy bien a Tropic Thunder, y una cerveza caliente especiada mola bastante más que lo típico en una reunión de invierno."
  },
  260: {
    eslogan: "Vermont IPA.",
    descripcion: "BrewDog vs Cloudwater es una India Pale Ale de 6,8 % al estilo de Vermont, con lúpulo Mosaic solo en el whirlpool. Sin grandes adiciones de lúpulo en el hervido, logramos el sabor con un intenso dry hopping de Citra y Mosaic. También usamos avena para conseguir la característica textura suave y, para que fuera realmente auténtica, propagamos un cultivo único de levadura de Vermont para esta cerveza.",
    maridaje: ["Bruschetta de queso de cabra", "Lenguado a la sartén", "Melocotones al horno con reducción de cítricos"],
    consejo: "Olvídate del carragenano (musgo de Irlanda): en esta cerveza, toda turbidez es buena."
  },
  261: {
    eslogan: "Batido de chocolate con alcohol.",
    descripcion: "Una stout totalmente indulgente y suave a más no poder. Con sabores opulentos a batido de chocolate, espresso tostado y vainilla delicada, tiene una textura cremosa y con cuerpo.",
    maridaje: ["Pulled pork con habanero", "Galletas con pepitas de chocolate", "Croquetas de morcilla"],
    consejo: "* No sustituye a un desayuno de verdad. Usar nitrógeno en casa no es imposible, pero sí poco probable. Por suerte, ¡esta cerveza también está buenísima con poco gas! Prepárate para una recogida lenta y no escatimes en cacao."
  },
  262: {
    eslogan: "Jugosa, cítrica y tropical.",
    descripcion: "Segunda prueba de nuestra anterior Small Batch Vermont IPA, con otra cepa de levadura. Una IPA al estilo de Vermont, con poco amargor de fondo y cargada de intensa fruta jugosa.",
    maridaje: ["Pollo korma", "Ensalada de langosta", "Tajín de pollo y albaricoque"],
    consejo: "NO añadas harina. Ese «truco» circula mucho para este estilo y es un mal consejo. La turbidez debe venir de algo que mejore la cerveza. Este zumito lleva 10 g de dry hopping por litro. ¿Qué pasaría si lo duplicaras...?"
  },
  263: {
    eslogan: "Pale Pilsner con carácter cítrico.",
    descripcion: "Una lager amarga de estilo Pils, repleta de aromas cítricos y con una base de malta a galleta seca y refrescante. Ligeras notas florales aumentan su complejidad.",
    maridaje: ["Curry verde tailandés", "Tacos de pescado", "Ensalada de queso de cabra con nueces, rábano y naranja sanguina"],
    consejo: "Después de hervir el mosto, enfríalo rápido para evitar que se forme el compuesto DMS, que da a la cerveza un aroma a maíz dulce de lata."
  },
  264: {
    eslogan: "Session Vermont IPA.",
    descripcion: "East Coast Crush es una pale ale al estilo de Vermont, envasada y servida con nuestro propio sistema de cerveza LIVE. Una Session Vermont IPA con poco amargor de fondo, cargada de mango jugoso e intenso, piña, melocotón y pino.",
    maridaje: ["Tajín de garbanzos y albaricoque", "Lenguado a la sartén", "Ensalada de langosta"],
    consejo: "La levadura de Vermont es deseable para este estilo, pero no imprescindible. La turbidez de una NEIPA se puede lograr con la elección de maltas y el proceso."
  },
  265: {
    eslogan: "IPA de fruta de hueso.",
    descripcion: "Una cerveza única que combina el sabor dulce y jugoso de la fruta de hueso con aromas tropicales de lúpulo. La lata luce una ilustración exclusiva de Tracie Ching.",
    maridaje: ["Ensalada de cítricos", "Gambas picantes con chile", "Tarta de ralladura de naranja"],
    consejo: "Añadir la fruta al final del hervido la pasteuriza. Si vas a añadirla después de la fermentación primaria, compra puré aséptico o piensa cómo pasteurizarla antes."
  },
  266: {
    eslogan: "Cerveza de postre experimental.",
    descripcion: "Elaborada a partir de un concepto votado en Craft Beer Rising, esta cerveza única y experimental imita el sabor de la tarta de limón y merengue.",
    maridaje: ["Tarta de limón"],
    consejo: "La malta dextrina añade al mosto azúcares que la levadura no puede fermentar. Si quieres que quede algo de dulzor, añade un poco, ¡pero no demasiado!"
  },
  267: {
    eslogan: "Stout de café y chocolate envejecida en barrica de Speyside.",
    descripcion: "Una Imperial Stout elaborada con cacao y café: AB22 pasó dos años en la oscuridad, absorbiendo sabores complejos e indulgentes de las barricas de whisky de Speyside en las que reposó.",
    maridaje: ["Faisán asado con col de Saboya", "Tacos de chile y cerveza", "Trufas de chocolate negro"],
    consejo: "Empapa virutas de roble americano (tostado medio) en tu whisky de Speyside favorito durante una noche y añádelas tras la fermentación primaria."
  },
  268: {
    eslogan: "New England IPA.",
    descripcion: "Una IPA al estilo de Vermont, con poco amargor de fondo y cargada de fruta jugosa. Pino, fruta de hueso, mango, resina ligera y toques de piel de lima: esta IPA jugosa es poco amarga, suave y con cuerpo, lo que realza los sabores delicados a fruta madura.",
    maridaje: ["Bruschetta de queso de cabra", "Lenguado a la sartén", "Melocotones al horno con cítricos"],
    consejo: "Esta cerveza debe ser muy turbia. No seas tímido y deja pasar al fermentador una buena parte del sedimento caliente del hervido."
  },
  269: {
    eslogan: "Cerveza de trigo con dry hopping.",
    descripcion: "Una versión amplificada de un estilo que elaboramos por primera vez con Weihenstephan. Un auténtico diluvio de especias y cítricos: los lúpulos del nuevo mundo aportan naranja especiada, piel de limón y frescas notas florales y a hierba, y la base weizen añade pimienta, clavo y plátano.",
    maridaje: ["Pretzel tierno con mostaza", "Ensalada de salmón ahumado en caliente", "Plátano frito al ron"],
    consejo: "Una cerveza de trigo de estilo alemán se define sobre todo por su levadura. La cepa influye muchísimo en cómo se percibe la cerveza final."
  },
  270: {
    eslogan: "Beatnik Brewing Collective 2017.",
    descripcion: "Beatnik Brewing Collective, la cervecera nómada de nuestros Equity Punks, votó esta receta como su cerveza anual de 2017. Una stout rubia con fuerza de exportación, cuyo carácter de stout viene de ingredientes extra en vez de maltas oscuras.",
    maridaje: ["Cortezas de pato", "Coq au vin", "Tarta de queso con Oreo"],
    consejo: "Una cerveza que es un oxímoron. Las virutas de cacao son esenciales para dar sabor a stout sin su color."
  },
  271: {
    eslogan: "Cream Ale de frambuesa.",
    descripcion: "Una Cream Ale elaborada con frambuesa y azúcar de leche, que equilibra frutos de verano dulces y ácidos con un amargor suave y una textura sedosa y con cuerpo.",
    maridaje: ["Galleta de jengibre", "Ensalada de feta y tomate con aliño balsámico", "Parfait de frambuesa"],
    consejo: "¡Añade miel de brezo al hervido para que esta cerveza sea aún mejor!"
  },
  272: {
    eslogan: "Saison de miel y espelta.",
    descripcion: "Un lote pequeño del equipo piloto que experimenta con levadura weizen, miel y espelta.",
    maridaje: ["Tortitas", "Pollo con miel y mostaza", "Crème brûlée"],
    consejo: "La malta de espelta puede ralentizar la recogida del mosto, igual que el centeno. Tómate tu tiempo o añade algo más de malta para compensar la menor eficiencia."
  },
  273: {
    eslogan: "Sobrecarga de lúpulo americano.",
    descripcion: "En nuestro Prototype Challenge enfrentamos tres cervezas nuevas de prueba. Esta Double IPA está repleta de una mezcla de nuestros lúpulos americanos favoritos y tiene un enorme aroma a dry hopping.",
    maridaje: ["Alitas picantes con salsa de queso azul", "Hamburguesa de morcilla", "Sticky toffee pudding con helado de caramelo salado"],
    consejo: "La cantidad de lúpulo dejará una ligera turbidez tras la maduración. No te preocupes: viene de los compuestos del lúpulo, y la turbidez es sabor."
  },
  274: {
    eslogan: "Ale oscura y compleja.",
    descripcion: "En nuestro Prototype Challenge enfrentamos tres cervezas nuevas de prueba. Esta Black Rye IPA combina dos giros de una IPA americana, con un gancho de izquierda y otro de derecha de ingredientes extra.",
    maridaje: ["Guacamole con nachos", "Tostadas de pollo con cilantro", "Tarta de lima"],
    consejo: "Si quieres el color de las maltas oscuras pero menos sabor, prueba a sustituir la Carafa Special III por una versión descascarillada."
  },
  275: {
    eslogan: "Cerveza ácida alemana con cítricos.",
    descripcion: "Una gose infusionada con cítricos: una cerveza de trigo alemana tradicional, ácida y con sal, en este caso con hojas de lima kaffir y piel de limón.",
    maridaje: ["Fletán a la parrilla", "Arenques encurtidos", "Mejillones con patatas fritas"],
    consejo: "Juega con el sabor cítrico usando distintas cantidades de piel de limón, naranja, pomelo o lima, u hojas de lima kaffir."
  },
  276: {
    eslogan: "India Pale Weizen.",
    descripcion: "Una clásica Weissbier alemana con aromas a plátano y clavo, y capas de aroma a naranja de lúpulos del nuevo mundo.",
    maridaje: ["Hamburguesa de portobello a la parrilla", "Ensalada de cítricos con aliño balsámico", "Galletas de jengibre y naranja"],
    consejo: "Si quieres más sabores fenólicos (plátano y especias), fermenta a mayor temperatura. Si quieres más ésteres afrutados, mantén la fermentación más fría y controlada."
  },
  277: {
    eslogan: "Golden Ale suave.",
    descripcion: "Esta Blonde Ale es una receta nueva con una levadura nueva, así que es un prototipo de verdad. Iba a formar parte del Prototype Challenge de 2017, pero salió poco después. En fin, son cosas que pasan.",
    maridaje: ["Ensalada de salmón", "Queso Monterey Jack", "Bizcocho de mandarina"],
    consejo: "Esta cepa de levadura da una marcada nota sulfurosa. Si no es lo tuyo, ¡no añadas sulfatos al agua y verás la diferencia!"
  },
  278: {
    eslogan: "Barley Wine envejecida en barrica de bourbon.",
    descripcion: "Nuestra serie Abstrakt presenta cervezas únicas, elaboradas o mezcladas con lo mejor de nuestras capacidades. Cada lanzamiento es único y no se repetirá jamás.",
    maridaje: ["Tostada galesa con Stilton y nueces", "Tarta de chocolate y cereza con mousse de chocolate", "Simnel cake (bizcocho de frutas con mazapán)"],
    consejo: "Nunca añadas miel a la cerveza sin pasteurizarla. Está llena de levaduras salvajes que esperan para arruinar todo tu trabajo."
  },
  279: {
    eslogan: "Red Rye IPA.",
    descripcion: "Nuestra cerveza de temporada del cuarto trimestre es una Red Rye IPA. Este giro a la IPA americana tiene una base de malta más compleja, con una cuidadosa adición de centeno, un cereal famoso por lo difícil que es de usar en cuanto pasas de un porcentaje mínimo.",
    maridaje: ["Ternera a la barbacoa con mostaza en pan de centeno", "Compota de grosella espinosa y ciruela", "Queso Wensleydale curado"],
    consejo: "El centeno puede causar problemas al recoger el mosto. Intenta alcanzar los 78 °C y lava el grano a la misma temperatura."
  },
  280: {
    eslogan: "Saison de mora de los pantanos.",
    descripcion: "En protesta por la posible retirada de Estados Unidos del Acuerdo de París, elaboramos una saison (que fermenta a altas temperaturas) con hielo polar derretido (agua de glaciar) y moras de los pantanos (una baya del Ártico).",
    maridaje: ["Ostras con salsa de chile y eneldo", "Suflé de frambuesa"],
    consejo: "Puede que tu tienda habitual no tenga todos los ingredientes. Puedes comprar mermelada de mora de los pantanos y usarla en su lugar. La pectina de la mermelada no es ideal y dejará turbidez, pero en una saison se puede perdonar."
  },
  281: {
    eslogan: "Rye Barley Wine envejecida en barrica.",
    descripcion: "Indulgente, compleja e infinitamente gratificante; repleta de sabores a toffee, coco, frutos rojos, azúcar quemado, mazapán, naranja y cereza. El roble americano da estructura y profundidad a esta Barley Wine cálida y masticable, elaborada con centeno y envejecida en barrica de whisky de centeno.",
    maridaje: ["Tostada galesa con Stilton y nueces", "Tarta de chocolate y cereza con mousse de chocolate", "Simnel cake (bizcocho de frutas con mazapán)"],
    consejo: "Cuidado con la malta marrón. Si te pasas, puede convertir fácilmente una cerveza fantástica en una que sabe como si hubieran vaciado una pinta en un cenicero, la hubieran removido y te la hubieran devuelto al vaso."
  },
  282: {
    eslogan: "Gose de piña y coco.",
    descripcion: "Tras el éxito de la primera versión de Sidewalk Shark (exclusiva de los bares BrewDog), decidimos elaborar una segunda, esta vez infusionada con sabores tropicales de piña, coco y lima.",
    maridaje: ["Tarta de queso con chocolate blanco y pistacho", "Tilapia al horno con salsa de limón y nata", "Macarrones con «queso» veganos"],
    consejo: "Cuidado con la sal. Un toque muy ligero ayuda a que refresque. No debe dominar ni hacer que busques otra cerveza para refrescarte el paladar."
  },
  283: {
    eslogan: "Baltic Porter de café y azúcar moreno.",
    descripcion: "Nuestra última cerveza conceptual, AB:24, es una enorme Baltic Porter elaborada con café y azúcar moscovado.",
    maridaje: ["S'mores con nubes ahumadas", "Guiso de conejo", "Brownies de espresso con helado de azúcar quemado"],
    consejo: "No sustituyas el azúcar moscovado por azúcar blanco: le falta la melaza que conserva por estar refinado solo en parte."
  },
  284: {
    eslogan: "Double IPA de cereza.",
    descripcion: "Elaborada en exclusiva para el mercado alemán, esta cerveza Hello My Name tiene un toque de sabor inspirado en Alemania.",
    maridaje: ["Chuletas de cerdo asadas", "Estofado de ternera al oporto", "Tarta de cereza y frangipane"],
    consejo: "Las guindas Morello son las ideales para esta cerveza (y para las kriek): su acidez complementa el dulzor residual de la malta. También funciona bien si bajas los IBU a entre 20 y 30."
  },
  285: {
    eslogan: "Double IPA de arándano silvestre.",
    descripcion: "Elaborada en exclusiva para el mercado finlandés, esta cerveza Hello My Name tiene un toque de sabor inspirado en Finlandia.",
    maridaje: ["Bacalao al vapor con jengibre y cebolleta", "Muffins de arándanos", "Tarta de manzana y arándanos"],
    consejo: "En vez de añadir el zumo de arándanos al hervidor, pon arándanos frescos en el fermentador secundario, añade la mezcla Melange Sour Blend de The Yeast Bay y espera 1 año."
  },
  286: {
    eslogan: "Double IPA de fresa.",
    descripcion: "Elaborada en exclusiva para el mercado noruego, esta cerveza Hello My Name tiene un toque de sabor inspirado en Noruega.",
    maridaje: ["Ensalada de espinacas y feta", "Salmón glaseado al balsámico", "Granizado de albahaca"],
    consejo: "La fresa tiene un sabor muy delicado, así que no te cortes y añade bastante más durante el dry hopping."
  },
  287: {
    eslogan: "Double IPA infusionada con grosella negra.",
    descripcion: "Elaborada en exclusiva para el mercado francés, esta cerveza Hello My Name tiene un toque de sabor inspirado en Francia.",
    maridaje: ["Guiso de venado ahumado", "Combinado de ginebra de endrinas", "Tarta Selva Negra"],
    consejo: "Ahórrate trabajo y compra la grosella negra en concentrado o sirope. ¡Es la hora del Ribena!"
  },
  288: {
    eslogan: "Double IPA de arándano rojo.",
    descripcion: "Elaborada en exclusiva para el mercado sueco, esta cerveza Hello My Name tiene un toque de sabor inspirado en Suecia.",
    maridaje: ["Albóndigas de cerdo", "Pastel de caza", "Queso de cabra a la parrilla"],
    consejo: "Añade el zumo de arándano rojo al final del hervido o en el fermentador, según esté pasteurizado o no."
  },
  289: {
    eslogan: "Double IPA infusionada con naranja.",
    descripcion: "Elaborada en exclusiva para el mercado neerlandés, esta cerveza Hello My Name tiene un toque de sabor inspirado en los Países Bajos.",
    maridaje: ["Pato pekinés", "Guiso de cerdo con cilantro", "Bizcocho de almendra"],
    consejo: "La naranja de Sevilla es amarga, así que reduce el lúpulo de amargor para compensar lo que aporta."
  },
  290: {
    eslogan: "Double IPA infusionada con flor de saúco.",
    descripcion: "Elaborada en exclusiva para el mercado irlandés, esta cerveza Hello My Name tiene un toque de sabor inspirado en Irlanda.",
    maridaje: ["Filete de lubina a la parrilla", "Maki sushi", "Pudin de frutas de verano"],
    consejo: "Ahórrate trabajo y compra la flor de saúco en concentrado o sirope. Recoger bayas de saúco puntúa muy bajo en la escala de diversión recolectando fruta, y no creo que recoger las flores sea mucho mejor."
  },
  291: {
    eslogan: "Double IPA infusionada con limón.",
    descripcion: "Elaborada en exclusiva para el mercado italiano, esta cerveza Hello My Name tiene un toque de sabor inspirado en Italia.",
    maridaje: ["Calamares fritos", "Brochetas de paneer con cardamomo", "Cobbler de ciruela"],
    consejo: "Vigila el pH mientras añades el zumo de limón. La levadura tolera un pH bajo, pero la fermentación puede tardar más de lo normal."
  },
  292: {
    eslogan: "Double IPA infusionada con mandarina.",
    descripcion: "Elaborada en exclusiva para el mercado español, esta cerveza Hello My Name tiene un toque de sabor inspirado en España.",
    maridaje: ["Salteado de pollo", "Mousse de chocolate", "Bizcocho de polenta y naranja"],
    consejo: "Si usas la mandarina en el macerado, puedes echar también la piel para extraer sus aceites esenciales. La parte blanca puede amargar bastante si llega al hervido."
  },
  293: {
    eslogan: "Omnipollo X BrewDog - Imperial Stout envejecida en barrica.",
    descripcion: "Una colaboración con Omnipollo, famosos por su asombrosa capacidad para reproducir sabores de postre en cervezas indulgentes. Esta Imperial Stout con sabor a caramelo y pecanas envejeció casi un año en barricas de whisky para dar más profundidad al concepto de pastel de barro con pecanas.",
    maridaje: ["Muffins de pecanas con ganache de chocolate", "Caramelos salados", "Trufas de avellana"],
    consejo: "No tengas prisa por separar la cerveza de la levadura al llegar a la densidad final. La levadura, estresada, estará absorbiendo subproductos no deseados de la fermentación, como acetaldehído y diacetilo. Dale un mínimo de 10 días a temperatura de fermentación antes de enfriar."
  },
  294: {
    eslogan: "Vermont IPA.",
    descripcion: "Nuestra primera Vermont IPA de un solo lúpulo; todo su sabor viene de la combinación del perfil naturalmente complejo del Citra, los ésteres que produce la levadura y la biotransformación de los aceites del lúpulo al entrar en contacto con ella.",
    maridaje: ["Filete de ternera", "Pollo korma", "Ensalada de langosta"],
    consejo: "La pectina en polvo se encuentra fácilmente y es una alternativa sencilla para hacer cerveza turbia en casa si no tienes una levadura de baja floculación."
  },
  295: {
    eslogan: "Imperial Stout de chocolate caliente mexicano.",
    descripcion: "Esta cerveza única presenta los sabores de un chocolate caliente mexicano con especias, infusionados en una Imperial Stout.",
    maridaje: ["Pulled pork con habanero", "Queso gouda", "Tarta de chocolate negro y café"],
    consejo: "Añade virutas de roble blanco virgen empapadas en tequila reposado para darle un toque del sur de la frontera."
  },
  296: {
    eslogan: "Citrus IPA.",
    descripcion: "Off-Duty Alien es una Citrus IPA elaborada con naranja sanguina y pomelo para realzar el carácter cítrico de los lúpulos.",
    maridaje: ["Fletán asado con salsa de pomelo", "Crema de calabaza", "Chocolate negro de más del 80 %"],
    consejo: "Añadir las pieles de naranja y pomelo al macerado extrae suavemente sus aceites esenciales, pero deja la parte blanca amarga en el grano usado."
  },
  297: {
    eslogan: "Milkshake Vermont IPA de mango y melocotón.",
    descripcion: "Una Vermont IPA con fruta y azúcar de leche que recrea el carácter de un batido de frutas en una IPA.",
    maridaje: ["Sopa tailandesa de boniato y zanahoria", "Tarta de zanahoria", "Melocotones con nata"],
    consejo: "Si usas pulpa de mango, alarga el whirlpool para que se asiente. Limpiar pulpa de mango del intercambiador de calor o del serpentín no es una forma divertida de acabar la jornada."
  },
  298: {
    eslogan: "Imperial Milk Stout envejecida en barrica.",
    descripcion: "Una mezcla exclusiva envejecida en barrica, creada para recompensar a los inversores de Equity for Punks USA: dos Imperial Stout envejecidas más de un año en barricas de whisky de grano.",
    maridaje: ["Chili mexicano de ternera con mole", "Alubias a la barbacoa", "Ganache de chocolate"],
    consejo: "La levadura no puede fermentar la lactosa que se añade al hervidor. Apunta a una densidad inicial de entre 90 y 100 antes de hervir y usa la lactosa para subirla hasta la densidad deseada."
  },
  299: {
    eslogan: "Berliner Weisse de frambuesa.",
    descripcion: "Una ale de frambuesa solo en barril, acidificada en el hervidor y con apenas un 0,5 %, que aprovecha lo aprendido con Blitz y Nanny State. Aromas a zumo de frambuesa fresco, suaves frutos rojos y un estallido de ralladura de limón, con un paladar jugoso de acidez chispeante y la nota aterciopelada de la avena, que redondea este zumo de poco alcohol.",
    maridaje: ["Ensalada de nueces y queso de cabra con aliño de granada", "Cranachan", "Panna cotta"],
    consejo: "Si no necesitas que tenga poco alcohol, prueba a triplicar la malta para darle más cuerpo. Experimenta con distintas fuentes de bacterias lácticas, como yogur sin pasteurizar o masa madre."
  },
  300: {
    eslogan: "Auténtica cerveza artesana independiente.",
    descripcion: "Una pale ale sin dry hopping que usa nuevas técnicas de lupulado y un profundo conocimiento de la fermentación.",
    maridaje: ["Marisco en tempura", "Sándwich caliente de jamón y queso", "Tarta de crema de limón"],
    consejo: "Esta cerveza se caracteriza por los sutiles aromas de la levadura. Para reproducirlos, usa levadura fresca y sana y controla bien la temperatura."
  },
  301: {
    eslogan: "Lager con dry hopping.",
    descripcion: "Una lager de barril exclusiva de los bares BrewDog, elaborada con la levadura lager de Weihenstephan y con dry hopping de la variedad alemana contemporánea Saphir; se ha centrifugado ligeramente y envasado tras casi 28 días en tanque.",
    maridaje: ["Tacos de salmón a la parrilla", "Pasta con pollo y pesto", "Patatas fritas de jamón y mostaza"],
    consejo: "Antes del dry hopping, si la cerveza joven no te convence, bébetela (o tírala) y haz otra, para no malgastar tus mejores lúpulos en algo defectuoso."
  },
  302: {
    eslogan: "Vermont IPA en barrica de bourbon.",
    descripcion: "Exclusiva de los bares BrewDog y solo de barril; hemos experimentado envejeciendo brevemente nuestra Vermont IPA en barricas de bourbon y de centeno, conocidas por aportar sabor más rápido que otras.",
    maridaje: ["Gambas con coco y vainilla", "Pizza italiana de queso de cabra", "Panna cotta de vainilla con granada"],
    consejo: "¡Evita cualquier contacto con el oxígeno! Oxidaría los delicados sabores del lúpulo durante el envejecimiento. Purga la barrica o el recipiente con CO2 y ciérralo herméticamente."
  },
  303: {
    eslogan: "Vermont IPA en barrica de bourbon.",
    descripcion: "Exclusiva de los bares BrewDog y solo de barril; hemos experimentado envejeciendo brevemente nuestra Vermont IPA en barricas de bourbon y de centeno, conocidas por aportar sabor más rápido que otras.",
    maridaje: ["Curry de garbanzos", "Fajitas de cerdo (¡con todo!)", "Tarta de zanahoria y naranja con crema de queso a la naranja"],
    consejo: "¡Evita cualquier contacto con el oxígeno! Oxidaría los delicados sabores del lúpulo durante el envejecimiento. Purga la barrica o el recipiente con CO2 y ciérralo herméticamente."
  },
  304: {
    eslogan: "Tropical IPA.",
    descripcion: "Una cerveza exclusiva de barril para mercados internacionales, dentro del programa DogDealers. Karma Cloud es una Tropical IPA pensada para concentrar todo el sabor a fruta posible usando solo lúpulos para recrearlo.",
    maridaje: ["Lomo de cerdo asado con fruta tropical", "Nachos", "Tabla de quesos cheddar"],
    consejo: "Es imprescindible usar lúpulos de la última cosecha. Deja la cerveza sobre los lúpulos un máximo de 5 días; si no, puede extraerse un carácter verde y vegetal."
  },
  305: {
    eslogan: "West Coast IPA.",
    descripcion: "Una Double IPA grande y resinosa, de entre un 8 y un 9 %, de nuestra gama Amplified: llena el hueco que quedó vacío cuando se fue Hardcore IPA. Es una cerveza nueva de nuestro jefe de producción, Jason Pond; la primera que creó desde su llegada fue un éxito inmediato.",
    maridaje: ["Gazpacho", "Ensalada de berros, roquefort y nueces", "Curry rojo tailandés"],
    consejo: "Esta cerveza gira por completo en torno al lúpulo. Usa los lúpulos más jóvenes que encuentres y guárdalos en el congelador: ayudará a frenar la degradación de sus mejores compuestos."
  },
  306: {
    eslogan: "Barley Wine envejecida en barrica de bourbon.",
    descripcion: "Una Barley Wine supersuave, con cuerpo y masticable a más no poder. Nuestra última cerveza conceptual pasó 6 meses absorbiendo sabor de barricas de bourbon.",
    maridaje: ["Paté rústico de cerdo con pan crujiente", "Tarta de nueces pecanas", "Hamburguesa de ternera con cebolla roja y wasabi"],
    consejo: "Si quieres guardar la cerveza mucho tiempo en la bodega, sella la botella o la chapa con cera para evitar que entre oxígeno."
  },
  307: {
    eslogan: "Stout de arce.",
    descripcion: "Nuestra primera cerveza Wildcard de 2018: Kamikaze Knitting Club es una creación única. Una stout de arce que combina maltas oscuras con un clásico producto canadiense que refuerza su carácter cálido, ahumado y de malta.",
    maridaje: ["Cecina glaseada con sirope de arce", "Costillas con glaseado dulce", "Tortitas con beicon ahumado"],
    consejo: "Experimenta con semillas de fenogreco, que dan un sabor parecido al sirope de arce."
  },
  308: {
    eslogan: "Imperial Stout de chocolate.",
    descripcion: "BrewDog vs Fierce Beer. Una nueva elaboración de la cerveza de Fierce Beer y el bar Flagship que ganó el Collabfest 2017: Very Big Moose se hace ahora a mayor escala en nuestra sala de cocción de Ellon.",
    maridaje: ["Helado de vainilla intenso, solo (o flotando en la cerveza)", "Venado asado con salsa de chocolate", "La tarta de chocolate más grande y oscura que encuentres"],
    consejo: "Probablemente lo mejor sea sacar dos cervezas de un mismo macerado, ¡porque la recogida del mosto durará más de 6 horas! Prepara el macerado, mira cuánto se ha recogido por la noche y añade más agua caliente para un segundo macerado con el que hacer una cerveza ligera (3 %) con el extracto restante."
  },
  309: {
    eslogan: "Imperial Stout envejecida en barrica de whisky.",
    descripcion: "Nuestra serie más veterana: en Paradox envejecemos una Imperial Stout en distintos tipos de barrica. Esta luce el whisky de grano.",
    maridaje: ["Sándwich de mantequilla de cacahuete y mermelada", "Rosbif en costra de hierbas y malta", "Cheddar curado y muy fuerte"],
    consejo: "Sácala de un macerado compartido, con el primer mosto que recojas. La recogida será muy larga; prepárate para añadir dextrosa hasta alcanzar la densidad inicial deseada."
  },
  310: {
    eslogan: "Citrus IPA.",
    descripcion: "Ganadora del Prototype Challenge de 2017, Clockwork Tangerine es una IPA ligera infusionada con mandarina. Es nuestra nueva cerveza de temporada del segundo trimestre y sustituye a Hop Fiction.",
    maridaje: ["Tajín de cordero y menta", "Bizcocho ligero y esponjoso de mandarina", "Ensalada verde fresca con aguacate y granada"],
    consejo: "Crea tu propia serie de frutas con esta cerveza. El pomelo, el maracuyá, la frambuesa o las guindas Morello irían de maravilla."
  },
  311: {
    eslogan: "IPA de nuevos lúpulos alemanes.",
    descripcion: "Bienvenido a bordo de nuestra gama experimental de IPA tuneadas. Abróchate el cinturón para un bombardeo sensorial explosivo. La fruta tropical y el pino resinoso están cargados. La primera oleada de piña, melón y mango acelera rápidamente hasta un posquemador de cítricos confitados y caramelo dulce. Sonic Boom: la IPA a la velocidad del sonido.",
    maridaje: ["Satay tailandés de cacahuete picante", "Pizza con copos de chile", "Tarta de limón"],
    consejo: "Esta IPA lleva lúpulos alemanes en el dry hopping. ¿Por qué no pruebas una versión solo eslovena con Dana, Bobek, Aurora y Cascade?"
  },
  312: {
    eslogan: "Imperial Stout del 11.º aniversario.",
    descripcion: "Dog G es un punto de referencia en forma líquida: nuestra cerveza del undécimo aniversario. Una Imperial Stout de 17 % elaborada con una cautivadora mezcla de maltas oscuras, chiles, cacao y café. Para que fuera un auténtico hito, decidimos envejecerla en barricas de whisky de centeno.",
    maridaje: ["Galletas de jengibre y chocolate", "Jambalaya picante de chorizo y gambas", "Cabra al curry jamaicana"],
    consejo: "¡Envejece esta cerveza! Suele ganar sabores nuevos e increíbles tras una larga guarda. Piensa en más de 2 años."
  },
  313: {
    eslogan: "Russian Imperial Stout.",
    descripcion: "BrewDog vs Amundsen. Una de las colaboraciones con cerveceras artesanas europeas que buscan fomentar la participación y hacer crecer el mercado. Con la cervecera artesana noruega Amundsen mezclamos dos cervezas ya existentes para crear una Russian Imperial Stout de café, chocolate y nubes de azúcar.",
    maridaje: ["Affogato con helado", "Tarta de chocolate"],
    consejo: "Si la recogida del mosto tarda mucho, sube la temperatura del agua de lavado para mantener el lecho de grano caliente y permeable."
  },
  314: {
    eslogan: "IPA de mango.",
    descripcion: "BrewDog vs Brewski. Una de las colaboraciones con cerveceras artesanas europeas que buscan fomentar la participación y hacer crecer el mercado. Nuestra colaboración sueca, con Brewski, es una IPA de mango.",
    maridaje: ["Curry verde tailandés", "Salmón con salsa de mango", "Sopa pho con fideos finos de arroz"],
    consejo: "Añade el puré de mango hacia el final de la fermentación primaria, unos 10 puntos por encima de la densidad final. Deja que llegue a ella y haz un descanso de diacetilo antes del dry hopping."
  },
  315: {
    eslogan: "Baltic Porter.",
    descripcion: "BrewDog vs Bevog. Una de las colaboraciones con cerveceras artesanas europeas que buscan fomentar la participación y hacer crecer el mercado. Nuestra colaboración austriaca es con Bevog e incorpora ciruela a una Baltic Porter.",
    maridaje: ["Hamburguesas cubiertas de chili", "Camembert con ajo asado", "Brownies de chocolate y nueces"],
    consejo: "La malta Crystal de doble tueste se usa cuando no interesan la astringencia y el amargor propios de las maltas tostadas. Por eso se puede usar en mayor cantidad para añadir notas complejas de caramelo y fruta seca, con un precioso tono marrón rojizo."
  },
  316: {
    eslogan: "Maibock con dry hopping.",
    descripcion: "BrewDog vs BRLO. Una de las colaboraciones con cerveceras artesanas europeas que buscan fomentar la participación y hacer crecer el mercado. Nuestra colaboración alemana es con BRLO, y la cerveza es una Maibock con dry hopping: una versión del nuevo mundo de una lager pálida y fuerte.",
    maridaje: ["Sándwich de jamón a la miel y queso gruyer", "Mejillones al vapor", "Tarta de zanahoria"],
    consejo: "La elaboración tradicional alemana es increíble y merece respeto. Si la haces en primavera, llámala Maibock; en cualquier otra época del año, debería llamarse Helles Bock."
  },
  317: {
    eslogan: "Barley Wine.",
    descripcion: "BrewDog vs La Pirata. Una de las colaboraciones con cerveceras artesanas europeas que buscan fomentar la participación y hacer crecer el mercado. Nuestra colaboración con los cerveceros españoles La Pirata es una Barley Wine inspirada en el moscatel.",
    maridaje: ["Ensalada de Stilton y nueces", "Tarta de queso con toffee y caramelo"],
    consejo: "Desinfecta las virutas de roble antes de añadirlas al fermentador. El vodka es ideal, porque es un alcohol neutro y se puede escurrir. Si no quieres alterar la graduación, prueba a pasarlas por vapor."
  },
  318: {
    eslogan: "India Pale Lager.",
    descripcion: "BrewDog vs Oedipus. Una de las colaboraciones con cerveceras artesanas europeas que buscan fomentar la participación y hacer crecer el mercado. Esta India Pale Lager se ha elaborado con los cerveceros neerlandeses Oedipus.",
    maridaje: ["Pollo asado", "Fajitas picantes de ternera y jalapeño", "Cobbler de melocotón"],
    consejo: "La malta acidulada se creó en Alemania para sortear la Reinheitsgebot, la ley de pureza que impedía acidificar el agua. En su lugar se puede usar un ácido orgánico débil, como el láctico."
  },
  319: {
    eslogan: "Lager oscura.",
    descripcion: "BrewDog vs Birrificio Italiano. Una de las colaboraciones con cerveceras artesanas europeas que buscan fomentar la participación y hacer crecer el mercado. Nuestra colaboración italiana es con Birrificio Italiano, y la cerveza es una lager oscura elaborada con una malta oscura única de una pequeña maltería italiana.",
    maridaje: ["Alitas picantes a la barbacoa", "Tarta de granada con nueces", "Bizcocho de pera y jengibre confitado"],
    consejo: "Grano dei Miracoli es un cereal antiguo y único que no debería sustituirse: esta cerveza se centra en lo que ofrece cuando se combina con maltas modernas."
  },
  320: {
    eslogan: "East Coast IPA.",
    descripcion: "Una nueva East Coast IPA de 7,4 %: King of Eights es una de las cervezas principales de Fanzine y tendrá ediciones que irán evolucionando dentro de nuestro nuevo modelo de suscripción.",
    maridaje: ["Lenguado a la parrilla", "Tacos de pescado", "Crème brûlée"],
    consejo: "La pectina en polvo se encuentra fácilmente y es una alternativa sencilla para hacer cerveza turbia en casa si no tienes una levadura de baja floculación."
  },
  321: {
    eslogan: "American Pale Ale.",
    descripcion: "Una nueva American Pale Ale de 4,7 %: Jinx Pale Ale es una de las cervezas principales de Fanzine y tendrá ediciones que irán evolucionando dentro de nuestro nuevo modelo de suscripción.",
    maridaje: ["Jalapeños a la parrilla rellenos de Monterey Jack", "Tarta de manzana"],
    consejo: "Trasiégala a un barril Cornelius, enfríala y carbonátala con 10 PSI de presión durante 10 días. Debería quedar facilísima de beber."
  },
  322: {
    eslogan: "West Coast IPA.",
    descripcion: "Una nueva West Coast IPA de 6,9 %: Jet Trash es una de las cervezas principales de Fanzine y tendrá ediciones que irán evolucionando dentro de nuestro nuevo modelo de suscripción.",
    maridaje: ["Pollo asado", "Filete sellado", "Pan crujiente"],
    consejo: "Divide el lote y prueba a fermentar la otra mitad con WLP008 East Coast Ale; haz el dry hopping durante la fermentación primaria y tendrás una East Coast IPA para comparar."
  },
  323: {
    eslogan: "Vienna Lager.",
    descripcion: "Una nueva Vienna Lager de 5 % que forma parte de Fanzine, nuestro nuevo modelo de suscripción.",
    maridaje: ["Pollo a la parrilla con verduras al vapor", "Salchichas de cerdo", "Biscotti de almendra"],
    consejo: "En vez de Pilsner, prueba a usar más malta Vienna. Es más tradicional, pero calcula el poder diastásico del nuevo macerado: lo ideal es un mínimo de 30 a 50 Lintner."
  },
  324: {
    eslogan: "Lager.",
    descripcion: "Una nueva Dortmunder Lager de 5,6 % que forma parte de Fanzine, nuestro nuevo modelo de suscripción.",
    maridaje: ["Ensalada de marisco", "Cerdo agridulce", "Bizcocho de limón glaseado"],
    consejo: "Añade sulfatos al agua, ya que la de Dortmund los contiene en cantidad bastante alta. Carbonátala a unos 2,6 volúmenes."
  },
  325: {
    eslogan: "Pilsner.",
    descripcion: "Una nueva Pilsner de 5 % que forma parte de Fanzine, nuestro nuevo modelo de suscripción.",
    maridaje: ["Ensalada de queso de cabra", "Pasta al pesto", "Galletas de limón"],
    consejo: "El lúpulo Saphir aún no está muy extendido. Si no lo encuentras, un buen Mittelfrüh es un sustituto razonable."
  },
  326: {
    eslogan: "Hefeweizen de arándanos sin filtrar.",
    descripcion: "Elaborada en colaboración con People Like Us, esta cerveza de trigo está justo entre una Weissbier y una Dunkelweizen, y va cargada de zumo de arándanos.",
    maridaje: ["Pretzels alemanes", "Torrijas con frutos rojos", "Muffins de arándanos"],
    consejo: "Añadir zumo aporta dulzor y acidez a la cerveza. Aunque estas cervezas están pensadas para tener el equilibrio adecuado, juega con la cantidad de zumo para lograr distintos niveles de acidez y sabor."
  },
  327: {
    eslogan: "Zephyr Sour Ale.",
    descripcion: "Una nueva pale ale ácida de 4,6 %. Zephyr es una de las cervezas principales de Fanzine y tendrá ediciones que irán evolucionando dentro de nuestro nuevo modelo de suscripción.",
    maridaje: ["Ensalada de papaya verde", "Rape sellado", "Chapata de jamón curado"],
    consejo: "Los ácidos láctico, málico y cítrico dan una sensación distinta de acidez y sabor a la misma concentración. Pruébalos en agua para entender cómo interactúan y optimizar tu propia receta."
  },
  328: {
    eslogan: "Zephyr Sour Ale.",
    descripcion: "Una cerveza de prueba para nuestro nuevo concepto Zephyr: una pale de estilo berlinés infusionada con mandarina.",
    maridaje: ["Huevos Benedict", "Paté de hígado de pollo", "Mousse de chocolate"],
    consejo: "Añadir zumo aporta dulzor y acidez a la cerveza. Aunque estas cervezas están pensadas para tener el equilibrio adecuado, juega con la cantidad de zumo para lograr distintos niveles de acidez y sabor."
  },
  329: {
    eslogan: "Session IPA de la nueva ola.",
    descripcion: "Una Session IPA de la nueva ola. Hemos subido el trigo y la avena y bajado el alcohol para lograr un equilibrio jugoso. Tiene todo el sabor de una New England IPA, pero es más fácil de beber.",
    maridaje: ["Vieiras con salsa de albaricoque", "Pollo asado con limón y tomillo", "Tarta de queso con frambuesa y sorbete de mango"],
    consejo: "No enfríes demasiado la cerveza tras la fermentación o perderá la turbidez; con 3 °C debería bastar."
  },
  330: {
    eslogan: "IPA envejecida en centeno.",
    descripcion: "Nuestra Red Rye IPA, Albino Squid Assassin, envejecida en barrica de whisky de centeno: una nueva elaboración de una de nuestras cervezas de barrica más solicitadas.",
    maridaje: ["Curry de garbanzos", "Pollo asado a la naranja", "Delicias turcas"],
    consejo: "Deja que la fermentación llegue lo más lejos posible. Empapa virutas de roble en whisky para conseguir el carácter de la barrica."
  },
  331: {
    eslogan: "Zephyr Sour Ale.",
    descripcion: "Una pale ale ácida de 4,6 %. Empieza con un toque ácido y en el paladar dominan las notas jugosas de fruta ácida.",
    maridaje: ["Ceviche", "Raita de mango crudo", "Curry gathiya waali"],
    consejo: "Añadir zumo aporta dulzor y acidez a la cerveza. Aunque estas cervezas están pensadas para tener el equilibrio adecuado, juega con la cantidad de zumo para lograr distintos niveles de acidez y sabor."
  },
  332: {
    eslogan: "New England IPA.",
    descripcion: "Una East Coast IPA de 8 % con ocho lúpulos, para celebrar las ocho cerveceras de nuestra Punk AGM 2018: Cloudwater, Deya, Magic Rock, Stillwater, The Bruery, Northern Monk, Seventh Son y, por supuesto, nosotros.",
    maridaje: ["Pollo asado", "Pollo tandoori", "Tarta de queso con maracuyá"],
    consejo: "Añade al macerado pieles de naranja dulce y amarga, y juega con la proporción y la cantidad hasta dar con el equilibrio que te guste."
  },
  333: {
    eslogan: "Russian Imperial Stout.",
    descripcion: "Una nueva Imperial Stout de 10 %. Es una de las cervezas principales de Fanzine y tendrá ediciones que irán evolucionando dentro de nuestro modelo de suscripción.",
    maridaje: ["Cecina de ternera", "Filete con salsa de queso azul", "Volcán de chocolate"],
    consejo: "Acondiciónala hasta un mes a 1 °C para obtener el mejor resultado."
  },
  334: {
    eslogan: "Zephyr Sour Ale.",
    descripcion: "Una cerveza de prueba para nuestro nuevo concepto Zephyr: una pale de estilo berlinés infusionada con limón.",
    maridaje: ["Pad thai de gambas", "Delicias turcas", "Tarta de limón"],
    consejo: "Añadir zumo aporta dulzor y acidez a la cerveza. Aunque estas cervezas están pensadas para tener el equilibrio adecuado, juega con la cantidad de zumo para lograr distintos niveles de acidez y sabor."
  },
  335: {
    eslogan: "Milkshake NEIPA.",
    descripcion: "Una nueva elaboración a mayor escala de nuestra reciente Milkshake IPA. Una New England DIPA turbia, cargada de mango y melocotón, con un aroma explosivo y un sabor dulce y con cuerpo a batido de frutas.",
    maridaje: ["Pad thai", "Solero", "Cobbler de melocotón"],
    consejo: "No enfríes demasiado la cerveza tras la fermentación o perderá la turbidez; con 3 °C debería bastar."
  },
  336: {
    eslogan: "Imperial Stout de espresso.",
    descripcion: "Un lanzamiento de Fanzine que evoluciona a partir de Nebula y lleva café espresso.",
    maridaje: ["Espresso italiano", "Chili ahumado", "Biscotti"],
    consejo: "Añade café molido en bolsas de muselina directamente en el acondicionamiento."
  },
  337: {
    eslogan: "Zephyr Sour Ale.",
    descripcion: "Una cerveza de prueba para nuestro nuevo concepto Zephyr: una pale de estilo berlinés infusionada con arándanos.",
    maridaje: ["Panna cotta", "Muffins recién hechos", "Cuajada de oveja"],
    consejo: "Añadir zumo aporta dulzor y acidez a la cerveza. Aunque estas cervezas están pensadas para tener el equilibrio adecuado, juega con la cantidad de zumo para lograr distintos niveles de acidez y sabor."
  },
  338: {
    eslogan: "Double IPA.",
    descripcion: "Una American Double IPA de Fanzine, creada como edición única para nuestro club de suscripción.",
    maridaje: ["Puntas de falda de ternera ahumada", "Jalapeños rellenos", "Queso azul"],
    consejo: "Deja pasar de 36 a 48 horas con el primer dry hopping antes de añadir el segundo."
  },
  339: {
    eslogan: "Stout sudafricana.",
    descripcion: "Una de las colaboraciones con cerveceras artesanas europeas que buscan fomentar la participación y hacer crecer el mercado. Con la cervecera artesana francesa Brasserie La Goutte d'Or elaboramos una stout con influencias sudafricanas.",
    maridaje: ["Bunny chow (pan relleno de curry)", "Potjiekos de cordero", "Koesisters del Cabo (bollitos especiados en almíbar)"],
    consejo: "Al apagar el fuego, añade té rooibos al mosto caliente en una bolsita de té o un paño de muselina."
  },
  340: {
    eslogan: "Double IPA de mandarina.",
    descripcion: "Una Double IPA de edición única de Fanzine que amplifica el concepto de Clockwork Tangerine.",
    maridaje: ["Gyozas de pato", "Coliflor agridulce", "Fourme d'Ambert"],
    consejo: "Añade al macerado pieles de naranja dulce y amarga, y juega con la proporción y la cantidad hasta dar con el equilibrio que te guste."
  },
  341: {
    eslogan: "IPA con doble dry hopping.",
    descripcion: "Una pale ale ácida de 4,6 %. Empieza con un toque ácido y en el paladar dominan las notas jugosas de fruta ácida.",
    maridaje: ["Chorizo", "Hamburguesas mexicanas con queso", "Ensalada de tres legumbres"],
    consejo: "El lúpulo experimental HBC 438 usado en esta cerveza se llama ahora Sabro. Aportará un enorme aroma a piña a la cerveza terminada."
  },
  342: {
    eslogan: "IPA de lúpulos experimentales.",
    descripcion: "Una IPA experimental. Esta serie de IPA sustituye a la de un solo lúpulo y permitirá a nuestro equipo experimentar con los lúpulos sin cambiar la cerveza base entre lanzamientos: variedades nuevas y experimentales, nuevas técnicas de lupulado o lo que quieran hacer para que evolucione cada vez.",
    maridaje: ["Paneer korma", "Ensalada de patata y comino", "Snickerdoodle (galleta de canela)"],
    consejo: "Nosotros hemos experimentado con esta cerveza, ¡así que hazlo tú también! Cambia unos lúpulos por otros y diviértete."
  },
  343: {
    eslogan: "Cream Ale de frambuesa y avena.",
    descripcion: "Una New England IPA elaborada con frambuesa, avena y azúcar de leche.",
    maridaje: ["Galletas saladas con queso crema", "Galletas de chocolate blanco y frambuesa", "Tarta de cumpleaños"],
    consejo: "Añade el puré de frambuesa al apagar el fuego; sus azúcares fermentarán, y no pasa nada. El dulzor residual viene del azúcar de la leche (lactosa)."
  },
  344: {
    eslogan: "Zephyr Sour Ale.",
    descripcion: "Nuestra última sour ligera, esta vez basada en la piña colada.",
    maridaje: ["Gambas korma", "Dulce de coco", "Tarta de lima"],
    consejo: "Usa coco tostado en el macerado e infusiónalo en el acondicionamiento en frío para resaltar la suavidad de la piña colada."
  },
  345: {
    eslogan: "Milk Stout de café.",
    descripcion: "Un lanzamiento de Fanzine, junto con la exclusiva internacional de barril. Vinyl Vigilante es una Coffee Milk Stout que toma los sabores a café ya presentes en las ales oscuras y los realza.",
    maridaje: ["Rendang de ternera", "Profiteroles", "Galletas de mantequilla"],
    consejo: "Usa café recién molido para lograr el mejor golpe aromático. Plantéate añadir café infusionado en frío en la fermentación secundaria: dará mucho sabor a café sin el amargor astringente del café sobreextraído. Eso sí, no te pases o diluirás la cerveza."
  },
  346: {
    eslogan: "West Coast IPA.",
    descripcion: "Una edición con doble dry hopping de Jet Trash, nuestra West Coast IPA de 6,9 %. Es la segunda versión de una de las cervezas principales de Fanzine, que seguirá teniendo ediciones en evolución.",
    maridaje: ["Tostadas de salmón y aguacate", "Tarta de zanahoria con naranja, pistacho y granada", "Trifle de arándanos y limón"],
    consejo: "Deja pasar de 36 a 48 horas con el primer dry hopping antes de añadir el segundo."
  },
  347: {
    eslogan: "Black Rye IPA.",
    descripcion: "Una Black IPA agresiva con un toque especiado de centeno. Sabores intensos para amantes del amargor, con un precioso equilibrio entre malta y lúpulo.",
    maridaje: ["Cheddar de Westcombe Dairy", "Costillas de ternera al estilo de Memphis", "Tarta de zanahoria"],
    consejo: "Para potenciar el color con menos sabor tostado, sustituye la Carafa® Special III por una versión descascarillada de Carafa®, que da un sabor más suave."
  },
  348: {
    eslogan: "NEIPA con triple dry hopping.",
    descripcion: "Un lanzamiento de Fanzine con tres dry hopping consecutivos de tres lúpulos distintos. Está repleta de frescas sensaciones tropicales de Citra, Comet y Mosaic.",
    maridaje: ["Étouffée", "Quesadilla de gambas con chile", "Tarta Bakewell"],
    consejo: "Según la cepa de levadura y los lúpulos que uses, puedes aprovechar la «biotransformación» haciendo el dry hopping antes de que termine la fermentación primaria. Algunas levaduras son capaces de extraer sabores adicionales del lúpulo. Cuanto antes lo añadas, más sabor se extraerá, pero también desaparecerá más arrastrado por el CO2 generado. Un buen equilibrio es añadir el lúpulo justo antes de que acabe la fermentación primaria."
  },
  349: {
    eslogan: "Milkshake IPA con doble dry hopping.",
    descripcion: "Una edición con doble dry hopping de nuestras recientes Milkshake IPA: esta NEIPA con fruta combina melocotón, mango y azúcar de leche con poco amargor y cantidades extremas de dry hopping.",
    maridaje: ["Cheddar de Keen's", "Chutney de mango verde", "Bizcocho de naranja"],
    consejo: "Según la cepa de levadura y los lúpulos que uses, puedes aprovechar la «biotransformación» haciendo el dry hopping antes de que termine la fermentación primaria. Algunas levaduras son capaces de extraer sabores adicionales del lúpulo. Cuanto antes lo añadas, más sabor se extraerá, pero también desaparecerá más arrastrado por el CO2 generado. Un buen equilibrio es añadir el lúpulo justo antes de que acabe la fermentación primaria."
  },
  350: {
    eslogan: "Russian Imperial Stout.",
    descripcion: "Una Russian Imperial Stout de 14 % elaborada como recompensa por recomendar EFP V. Agresiva e imponente, esta stout enorme es negra como la pez y ofrece sabores grandes y complejos.",
    maridaje: ["Queso Rollright de Kingstone Farm", "Chuletón porterhouse", "Tarta Selva Negra"],
    consejo: "Un macerado largo es esencial para una atenuación completa."
  },
  351: {
    eslogan: "Pale Ale de hibisco y yuzu.",
    descripcion: "El regreso triunfal de nuestro concepto de cerveza democrática: en Mashtag organizamos una serie de votaciones para decidir cada elemento de la cerveza. Este año, a petición del público, hemos elaborado una American Pale Ale con flor de hibisco y yuzu.",
    maridaje: ["Ramen tonkotsu", "Camembert al horno con mermelada de naranja", "Tarta de queso con arándanos y yuzu"],
    consejo: "Añadir el hibisco a temperatura de fermentación permite extraer el máximo sabor y color."
  },
  352: {
    eslogan: "Imperial Stout de tarta de queso con frambuesa.",
    descripcion: "Nuestra cerveza beatnik anual, diseñada por los EFP. El concepto ganador es una Imperial Stout inspirada en la tarta de queso con frambuesa.",
    maridaje: ["Brie", "Donuts de chai", "Helado de chocolate"],
    consejo: "Si usas fruta fresca, lo mejor es congelarla: se desinfecta sin productos químicos ni alcohol y sus células se rompen, lo que permite extraer el máximo sabor."
  },
  353: {
    eslogan: "New England Session IPA.",
    descripcion: "Una versión de 5 % de una New England IPA para nuestro club de suscripción Fanzine.",
    maridaje: ["Queso Cornish Yarg", "Choila de pollo", "Buñuelo de plátano"],
    consejo: "La clave de una NEIPA es poner mucho lúpulo al apagar el fuego, durante 15 minutos como máximo, para extraer sabor y aroma sin añadir amargor."
  },
  354: {
    eslogan: "Imperial Stout de café vietnamita.",
    descripcion: "Un lanzamiento de Fanzine que evoluciona a partir de Nebula y lleva café espresso y vainilla.",
    maridaje: ["Queso Connage Dunlop", "Queso Blue Monday n.º 7 de Alex James", "Tiramisú"],
    consejo: "Para crear un sabor a café pleno sin astringencia, prepara un café fuerte infusionado en frío."
  },
  355: {
    eslogan: "IPA de lúpulo terminal.",
    descripcion: "Una oda a la gloria del lúpulo. Aporta enormes notas frescas de polvo de pino, hierba limón, piel de limón y hierba recién cortada sobre malta seca a galleta, con un toque de calidez alcohólica, y después un torrente repentino de mango, lima, albaricoque, papaya, melocotón y más.",
    maridaje: ["Alas de raya en mantequilla negra", "Panceta de cerdo con especias cajún", "Helado de vainilla"],
    consejo: "Asegúrate de usar lúpulo fresco para el dry hopping."
  },
  356: {
    eslogan: "La cerveza del lanzamiento de BrewDog Network.",
    descripcion: "Una American Pale Ale elaborada para celebrar el lanzamiento de nuestro nuevo canal de televisión.",
    maridaje: ["Pizza de queso de cabra y rúcula", "Curry vietnamita de pollo con hierba limón", "Tarta de limón con tomillo"],
    consejo: "La clave de esta cerveza son los lúpulos de aroma al apagar el fuego, durante 15 minutos como máximo, para lograr el mayor sabor sin amargor adicional."
  },
  357: {
    eslogan: "Sour de pomelo y mandarina.",
    descripcion: "Una sour ale ligera infusionada con pomelo y mandarina. Una introducción directa y relajada a las cervezas ácidas.",
    maridaje: ["Ensalada con feta madurado en barrica", "Tostada de aguacate", "Tarta de naranja especiada"],
    consejo: "Es normal que el pH sea bajo en la fermentación; suele estar por debajo de 4."
  },
  358: {
    eslogan: "American Pale Ale.",
    descripcion: "El regreso de una favorita de BrewDog, con una graduación más ligera. Hop Fiction ha vuelto, de forma más exclusiva.",
    maridaje: ["Jalapeños rellenos de queso crema", "Pasta con pesto de espárragos", "Cupcakes de beicon y sirope de arce"],
    consejo: "Asegúrate de usar lúpulo fresco para el dry hopping."
  },
  359: {
    eslogan: "Imperial Pilsner con dry hopping.",
    descripcion: "Una Imperial Lager con dry hopping, elaborada para Dog Dealers y Fanzine. Es una lager grande y tostada, repleta de malta Pilsner, con capas de un dry hopping suave y delicado que recuerda al Sauvignon.",
    maridaje: ["Choripán chileno", "Tostadas de frijoles negros con salsa de aguacate", "Sushi"],
    consejo: "Acondiciona la cerveza al menos 15 días a 1 °C."
  },
  360: {
    eslogan: "American Pale Ale.",
    descripcion: "Una American Pale Ale exclusiva de Fanzine, con un dry hopping agresivo de distintas variedades del nuevo mundo.",
    maridaje: ["Queso Red Leicester de Sparkenhoe", "Huevos rancheros", "Pizza margarita"],
    consejo: "Según la cepa de levadura y los lúpulos que uses, puedes aprovechar la «biotransformación» haciendo el dry hopping antes de que termine la fermentación primaria. Algunas levaduras son capaces de extraer sabores adicionales del lúpulo. Cuanto antes lo añadas, más sabor se extraerá, pero también desaparecerá más arrastrado por el CO2 generado. Un buen equilibrio es añadir el lúpulo justo antes de que acabe la fermentación primaria."
  },
  361: {
    eslogan: "New England IPA con lúpulos alemanes.",
    descripcion: "El último giro previsto de King of Eights por ahora: esta versión presenta los sabores de los nuevos lúpulos alemanes en una New England IPA ligeramente turbia.",
    maridaje: ["Albóndigas", "Spätzle a los cuatro quesos", "Bienenstich (pastel alemán de almendra y crema)"],
    consejo: "No enfríes demasiado la cerveza tras la fermentación o perderá la turbidez; con 3 °C debería bastar."
  },
  362: {
    eslogan: "West Coast IPA.",
    descripcion: "Una IPA contundente con una gran carga de lúpulo. Un hábil toque de caramelo y tostado acompaña a enormes aromas de lúpulo a pino, mango, pomelo y lichi. Con solo una pizca de dulzor al final, esta clásica West Coast IPA es seca, agresiva y pone los grandes sabores del lúpulo en primer plano.",
    maridaje: ["Anacardos tostados con miel y picante", "Curry punyabí de cordero", "Brazo de calabaza con crema de mantequilla y jengibre"],
    consejo: "Asegúrate de usar lúpulo fresco para el dry hopping."
  },
  363: {
    eslogan: "Imperial Stout Selva Negra.",
    descripcion: "Una Imperial Stout de Fanzine con cereza y vainilla.",
    maridaje: ["Queso Godminster Vintage con arándanos rojos caramelizados", "Un chuletón enorme", "Mississippi mud pie (tarta de chocolate)"],
    consejo: "Si usas bayas, congélalas antes para desinfectarlas y romper sus células, y así extraer el máximo sabor. Añádelas después de la fermentación primaria: la cerveza conservará mucho más sabor y aroma, porque la secundaria es menos vigorosa."
  },
  364: {
    eslogan: "Sour sin alcohol.",
    descripcion: "Una de nuestras cervezas más veteranas vuelve con una versión totalmente nueva de una sour afrutada acidificada en el hervidor. Inspirada en nuestra antigua favorita, la Berliner Weisse Raspberry Blitz, y con la reciente Raspberry Popsicle Parade como banco de pruebas, es una Berliner Weisse sin alcohol repleta de sabor a fruta.",
    maridaje: ["Pollo glaseado al balsámico", "Pizza con brie y queso de cabra", "Galletas de chocolate blanco"],
    consejo: "Para darle más cuerpo, añade un poco de azúcar de leche (lactosa)."
  },
  365: {
    eslogan: "IPA con lúpulos europeos.",
    descripcion: "Serie Experimental IPA. Esta serie de IPA sustituye a la de un solo lúpulo y permitirá a nuestro equipo experimentar con los lúpulos sin cambiar la cerveza base entre lanzamientos: variedades nuevas y experimentales, nuevas técnicas de lupulado o lo que quieran hacer para que evolucione cada vez.",
    maridaje: ["Tajín marroquí de pollo", "Magdalenas de azahar", "Navajas con salsa vierge"],
    consejo: "Asegúrate de que tus lúpulos se hayan guardado sin oxígeno, sobre todo los del dry hopping."
  },
  366: {
    eslogan: "Pilsner con dry hopping.",
    descripcion: "Una Pilsner que combina el perfil ligero, nítido y limpio de la levadura propia de Weihenstephan con los vibrantes aromas a cítricos y fruta de hueso del nuevo lúpulo alemán Saphir. Es una lager fácil de beber, pero con profundidades sutiles: tostado, toques especiados y un vivo carácter a mermelada de lima.",
    maridaje: ["Pho vietnamita", "Alitas de pollo Buffalo", "Sashimi"],
    consejo: "El control de la temperatura es fundamental en una lager: lo ideal es fermentar a unos 10-12 °C y madurar de 3 a 4 semanas a 1,5-2 °C."
  },
  367: {
    eslogan: "New England IPA.",
    descripcion: "Una versión ajustada y a gran escala de un lote diminuto que probamos a principios de 2018.",
    maridaje: ["Queso manchego", "Hamburguesa vietnamita de atún", "Syllabub de mango y cardamomo"],
    consejo: "Se añade pectina para dar a la cerveza una turbidez estable."
  },
  368: {
    eslogan: "Red Rye Saison.",
    descripcion: "Una saison de estilo más tradicional, con centeno, piel de cítricos y pimienta en grano.",
    maridaje: ["Stoemp (puré belga de patata y verduras)", "Bullabesa", "Oliebol (buñuelo neerlandés)"],
    consejo: "Si usas especias, lo mejor es añadirlas al apagar el fuego, durante 15 minutos como máximo: demasiado tiempo o demasiado calor puede dar un amargor no deseado."
  },
  369: {
    eslogan: "West Coast IPA.",
    descripcion: "Una West Coast IPA con lúpulos estadounidenses de la vieja escuela, exprimidos al máximo: en esta edición de Fanzine metemos algunos de los lúpulos más veteranos de EE. UU. en una IPA ligera y contundente.",
    maridaje: ["Filetes de atún ahi sellados", "Pollo frito sureño", "Tarta de limón y merengue"],
    consejo: "Asegúrate de usar lúpulo fresco para el dry hopping."
  },
  370: {
    eslogan: "Brut India Pale Ale.",
    descripcion: "Nuestra primera Brut IPA elaborada en Ellon, para Fanzine. Una IPA sequísima, tropical y parecida al Sauvignon, con cuerpo de champán, excepcionalmente seca y efervescente.",
    maridaje: ["Tofu con sal y pimienta", "Macedonia de melón", "Ostras"],
    consejo: "Presta especial atención a la baja temperatura inicial del macerado para lograr el cuerpo adecuado en la cerveza final."
  },
  371: {
    eslogan: "West Coast IPA.",
    descripcion: "Una West Coast IPA de Fanzine, con mucho lúpulo en el whirlpool y en el dry hopping y menos de lo normal en el hervidor.",
    maridaje: ["Lasaña", "Sándwich de pollo frito", "Boston cream pie (tarta de crema y chocolate)"],
    consejo: "Según la cepa de levadura y los lúpulos que uses, puedes aprovechar la «biotransformación» haciendo el dry hopping antes de que termine la fermentación primaria. Algunas levaduras son capaces de extraer sabores adicionales del lúpulo. Cuanto antes lo añadas, más sabor se extraerá, pero también desaparecerá más arrastrado por el CO2 generado. Un buen equilibrio es añadir el lúpulo justo antes de que acabe la fermentación primaria."
  },
  372: {
    eslogan: "Imperial Red Ale.",
    descripcion: "Una gran Imperial Red Ale elaborada para Fanzine, con una mezcla de lúpulos de todo el mundo que da un amplio abanico de sabores y una mezcla de maltas Crystal que aporta color y profundidad.",
    maridaje: ["Queso azul Dunbarton", "Pasta alla puttanesca", "Victoria sponge (bizcocho relleno de mermelada)"],
    consejo: "Limita el contacto con el aire al trasegar: estas cervezas de color rojo oscuro son muy sensibles a la oxidación."
  },
  373: {
    eslogan: "Lager de estilo Märzen.",
    descripcion: "Una cerveza de Oktoberfest para nuestro Fanzine y nuestros bares.",
    maridaje: ["Weisswurst con mostaza y pretzels", "Rendang de cordero ahumado", "Tarta de queso con limón"],
    consejo: "Acondiciona la cerveza al menos 15 días a 1 °C."
  },
  374: {
    eslogan: "IPA de un solo lúpulo.",
    descripcion: "Una IPA de un solo lúpulo que luce el Ahtanum, que nosotros usamos más que nadie en el mundo. Es una IPA de estilo estadounidense.",
    maridaje: ["Tarta de queso de cabra y cebolla caramelizada", "Tajín marroquí de pollo", "Queso azul suave"],
    consejo: "Sigue el calendario de adiciones en el hervidor: estas cervezas de un solo lúpulo deben su complejidad a añadirlo en distintos momentos."
  },
  375: {
    eslogan: "Imperial Stout envejecida en barrica de whisky.",
    descripcion: "Una Imperial Stout envejecida en barricas de roble que contuvieron Uncle Duke's, nuestro whisky entre bourbon y escocés que desafía las categorías.",
    maridaje: ["Costillas de cerdo", "Pastel de caza", "Verduras asadas con miel y ajo"],
    consejo: "Si tienes la suerte de tener una barrica para envejecer tus cervezas, cuídala bien, sobre todo cuando esté vacía. Si no hay cerveza dentro, mantenla siempre llena de agua para que no se seque: conseguir que una barrica seca deje de gotear es dificilísimo o imposible. Si surgen problemas microbiológicos, puede ayudar quemar mechas de azufre dentro o mantenerla llena de una solución de sulfito y ácido cítrico."
  },
  376: {
    eslogan: "Imperial Red IPA.",
    descripcion: "Un lanzamiento de Fanzine: esta Imperial Red IPA forma parte de un número inspirado en Halloween. Distintas maltas le dan un gran carácter dulce y redondo, y la fermentación deja un toque que recuerda a la manzana.",
    maridaje: ["Manzanas de caramelo", "Tarta de calabaza", "Donuts azucarados"],
    consejo: "Con esta base de malta podrías crear fácilmente una red ale resinosa cambiando los lúpulos por los de la costa oeste: Columbus, Chinook, Cascade y Centennial."
  },
  377: {
    eslogan: "Black New England IPA.",
    descripcion: "Una Black New England IPA lanzada en un número de Fanzine inspirado en Halloween.",
    maridaje: ["Salsa de mango asado y habanero", "Tacos de pescado con jalapeños encurtidos", "Costillas de ternera"],
    consejo: "Esta cerveza debe ser muy turbia. No seas tímido y deja pasar al fermentador una buena parte del sedimento caliente del hervido."
  },
  378: {
    eslogan: "IPA de coco y yuzu.",
    descripcion: "Una IPA experimental de edición única para nuestros bares.",
    maridaje: ["Rollitos tailandeses de lechuga con gambas", "Dahl de boniato y coco", "Flan de coco"],
    consejo: "Experimenta con las cantidades de yuzu y coco."
  },
  379: {
    eslogan: "West Coast IPA.",
    descripcion: "Una West Coast IPA para nuestro club de suscripción Fanzine, con mucho lúpulo en el whirlpool y en el dry hopping.",
    maridaje: ["Brie", "Donuts de chai", "Helado de chocolate"],
    consejo: "Asegúrate de que tus lúpulos se hayan guardado sin oxígeno, sobre todo los del dry hopping."
  },
  380: {
    eslogan: "Stout de sal marina.",
    descripcion: "Una stout de edición única para nuestro club de suscripción Fanzine. La sal le da el perfil de una Oyster Stout sin usar marisco. Ese toque salado realza el dulzor de las maltas especiales, pero hay que equilibrarlo con cuidado con el amargor.",
    maridaje: ["Ostras", "Estofado de ternera", "Chocolate negro"],
    consejo: "Añade sal al gusto: en exceso arruinará por completo el equilibrio de tu cerveza."
  },
  381: {
    eslogan: "Stout de chocolate caliente.",
    descripcion: "Una Imperial Stout grande y reconfortante, estupenda en cualquier época del año, pero especialmente indicada para las fiestas de Navidad.",
    maridaje: ["Mole poblano", "Burrito de frijoles negros", "Dal makhani"],
    consejo: "¡Un poco de chile da para mucho!"
  },
  382: {
    eslogan: "Amber Lager tostada.",
    descripcion: "Una lager de estilo Vienna fácil de beber, repleta de sabores a malta complejos pero sutiles y con una graduación ligera. Disponible solo durante las fiestas.",
    maridaje: ["Salchichas con mermelada de naranja", "Pollo asado", "Macarrones con queso y panceta crujiente"],
    consejo: "Acondiciónala hasta un mes a 1 °C para obtener el mejor resultado."
  },
  383: {
    eslogan: "Scotch Ale de caramelo.",
    descripcion: "Una Scotch Ale con sabores que recuerdan a Dogma y a 5AM Saint. Esta Wee Heavy redonda y acaramelada, elaborada para Fanzine, lleva sal, que resalta las notas de toffee y da un suave contrapunto salado a una cerveza enorme y decadente.",
    maridaje: ["Salchichas", "Faisán con ciruelas pasas", "Crème brûlée"],
    consejo: "Muele la malta lo más cerca posible del momento de elaborar. Cuanto más fresca, más intensos serán los sabores a caramelo del mosto."
  },
  384: {
    eslogan: "Lager turbia.",
    descripcion: "Una exploración del estilo lager elaborada para los suscriptores de Fanzine.",
    maridaje: ["Jamón de Parma", "Linguine con almejas", "Ensalada César"],
    consejo: "El trigo aporta proteínas, esenciales para que se formen los compuestos que dan turbidez."
  },
  385: {
    eslogan: "Oat Cream DDHIPA.",
    descripcion: "Una IPA opaca y cremosa con dry hopping, elaborada para Fanzine.",
    maridaje: ["Ensalada de col con un toque ácido", "Pizza hawaiana", "Queso manchego"],
    consejo: "No enfríes demasiado la cerveza tras la fermentación o perderá la turbidez; con 3 °C debería bastar."
  },
  386: {
    eslogan: "Imperial Stout envejecida en barrica.",
    descripcion: "Una Imperial Stout cálida y equilibrada, envejecida en barricas de centeno.",
    maridaje: ["Chuletas de cerdo cajún", "Guiso de jabalí", "Pudin de Navidad"],
    consejo: "Acondiciónala hasta un mes a 1 °C para obtener el mejor resultado."
  },
  387: {
    eslogan: "Imperial Stout envejecida en barrica.",
    descripcion: "Una cerveza compleja y muy oscura, envejecida en barricas de bourbon que le dan aromas cálidos y equilibran las notas de cereza, ciruela pasa, pasas y frutos del bosque. La textura es de sirope, y los sabores, densos y dulces.",
    maridaje: ["Costillas a la barbacoa", "Eton mess (merengue con fresas y nata)", "Un chupito de bourbon"],
    consejo: "Si quieres acelerar el envejecimiento, guarda la barrica en un lugar más cálido o, mejor aún, con temperaturas que varíen de frío a calor. La madera se contraerá más y soltará antes sus sabores. Eso sí, puede que pierdas más cerveza."
  },
  388: {
    eslogan: "New England IPA de maracuyá.",
    descripcion: "Una New England IPA muy jugosa, con increíbles aromas tropicales y a maracuyá, elaborada para Fanzine.",
    maridaje: ["Queso Wensleydale con albaricoque", "Pollo jerk", "Helado con maracuyá"],
    consejo: "Para lograr el máximo sabor, vacía los maracuyás, tritúralos en un robot de cocina y congélalos en un recipiente estéril para desinfectarlos sin productos químicos ni alcohol; después descongélalos y añádelos a la cerveza. No te preocupes por las semillas: se hundirán hasta el fondo."
  },
  389: {
    eslogan: "Imperial Milk Stout.",
    descripcion: "Una Imperial Milk Stout muy reconfortante, elaborada para Fanzine con nubes de azúcar y virutas de cacao para recrear el sabor de los s'mores, el famoso dulce de hoguera de Estados Unidos.",
    maridaje: ["Pato hoisin", "S'mores", "Helado rocky road"],
    consejo: "Pon el café y las virutas de cacao en una gasa y sumérgela en el mosto como una bolsita de té. Haz varias adiciones pequeñas y cortas: cuanto más tiempo los dejes, más aceites pesados se extraerán."
  },
  390: {
    eslogan: "Imperial Stout.",
    descripcion: "Negra como la túnica de un samurái y más ajetreada que el cruce de Shibuya. Esta stout de tinta rebosa sabor. Un terremoto: el jazmín se sale de la escala de Richter, seguido de cerca por caramelo pegajoso, frutos secos y cebada tostada. Las bayas surfean este tsunami líquido para complementar y equilibrar la malta.",
    maridaje: ["Jamón asado con miel y salsa de frutos negros", "Rosbif a las hierbas con salsa de arándanos rojos", "Pastel de frutos negros"],
    consejo: "Para que esta cerveza salga bien hay que seguir unos puntos clave. El primero es elegir la cepa de levadura correcta, una que tolere mucho alcohol. El segundo: si empiezas con todo el azúcar necesario para pasar del 12 %, someterás a la levadura a un gran estrés osmótico que frenará la fermentación, así que es mejor partir de un mosto de poco más de 1.100. Por último, cuando la fermentación se ralentice y baje aproximadamente 1 punto de densidad cada 24 horas, empieza a añadir dextrosa hasta alcanzar la graduación deseada."
  },
  391: {
    eslogan: "Barley Wine de arce y café.",
    descripcion: "Una Barley Wine de arce y café elaborada para el número de enero de Fanzine.",
    maridaje: ["Stilton de Long Clawson", "Tarta de higos", "Tarta de manzana caramelizada y nuez moscada"],
    consejo: "Añade el café después del hervido para lograr más sabor a café y menos amargor."
  },
  392: {
    eslogan: "Pale Ale de avena y leche.",
    descripcion: "Una pale ale ligera con una textura enorme y redonda sobre la que se apoya la carga de lúpulo, elaborada para el número de enero de Fanzine.",
    maridaje: ["Bo ssam (panceta coreana)", "Poutine", "Donut relleno de mermelada"],
    consejo: "¡Añade miel de brezo al hervido para que recuerde aún más a unas gachas de avena!"
  },
  393: {
    eslogan: "Edición con frambuesa y dry hopping.",
    descripcion: "Una NEDIPA de 9,5 % con frambuesa y dry hopping, elaborada para el número de enero de Fanzine.",
    maridaje: ["Jamón asado con miel y arándanos rojos", "Costillas a la barbacoa dulces y pegajosas", "Tarta de queso estilo Nueva York"],
    consejo: "El mejor zumo de fruta para esta cerveza es el que no lleva pectina."
  },
  394: {
    eslogan: "Pale Ale a medias.",
    descripcion: "Una versión de poco alcohol de una American Pale Ale. Conserva el perfil de lúpulo, pero reduce las maltas base. El trigo y la avena añaden estructura para compensar la menor cantidad de malta pálida. El nivel de lúpulo sigue en la línea de nuestras cervezas principales, pálidas y lupuladas.",
    maridaje: ["Ensalada verde con feta y aliño cítrico", "Calamares fritos", "Huevos escalfados en tostada"],
    consejo: "En cualquier cerveza de poco alcohol, si al acabar la fermentación primaria huele o sabe a mosto, déjala acondicionar sobre la levadura entre 24 y 48 horas más. Puede redondear muy bien el perfil."
  },
  395: {
    eslogan: "New England IPA.",
    descripcion: "Una cerveza en colaboración creada para el festival de cerveza y whisky de Malmö, en marzo. Al decidir cómo celebrar la ocasión, acordamos colaborar con una cervecera de la ciudad, Brygghuset Finn, una empresa premiada que combina métodos artesanos tradicionales con ingeniería innovadora.",
    maridaje: ["Vieiras con salsa de albaricoque", "Pollo asado con limón y tomillo", "Tarta de queso con frambuesa y sorbete de mango"],
    consejo: "No enfríes demasiado la cerveza tras la fermentación o perderá la turbidez; con 3 °C debería bastar."
  },
  396: {
    eslogan: "IPA transatlántica.",
    descripcion: "Elaborada para celebrar la primera aerolínea de cerveza artesana del mundo, se disfruta mejor en las alturas. De un amarillo tan pálido y brumoso como un amanecer transatlántico. Aromas florales, cítricos y a hierba recién cortada llenan la cabina. Naranja, limón y uva blanca desembarcan en rápida sucesión sobre un fuselaje de malta. Ponte cómodo, relájate y disfruta del Flight Club.",
    maridaje: ["Bolsa de frutos secos", "Bolsa de patatas fritas", "Sándwich caliente de jamón y queso"],
    consejo: "No pasará nada malo si se consume al nivel del mar."
  },
  397: {
    eslogan: "Envejecida en barrica de whisky.",
    descripcion: "Nuestra última Paradox abraza el tiempo como ninguna otra. Envejecida en barricas de Islay, de islas que se aferran al borde de Escocia, su linaje se remonta diez mil años atrás. Bajo tierra, fuera de la vista pero nunca olvidada, la turba yace hasta que la llaman. Los whiskies turbados de nuestro país, intensos y ahumados, son únicos e inspiradores, y ahora dan su sabor a nuestra última Paradox.",
    maridaje: ["Cheddar vintage fuerte", "Haggis", "Chocolate negro con chile"],
    consejo: "La intensidad de los whiskies turbados va de suave a extrema. Cuando elijas una barrica o virutas de madera, averigua qué whisky contuvieron. Consigue una muestra, pruébala (esa es la mejor parte) y decide si irá bien con la cerveza."
  },
  398: {
    eslogan: "Rye Porter.",
    descripcion: "Una cerveza elaborada en colaboración con Buxton Brewery. ¡La segunda colaboración del año!",
    maridaje: ["Cheddar vintage con chutney", "Ternera a la borgoñona", "Crumble de manzana con helado de vainilla de Madagascar"],
    consejo: "El centeno puede causar problemas al recoger el mosto. Intenta alcanzar los 78 °C y lava el grano a la misma temperatura."
  },
  399: {
    eslogan: "Porter de praliné de chocolate.",
    descripcion: "Fuerzas oscuras actúan en esta Praline Porter endiabladamente buena. El toffee y el chocolate se unen y llaman a tu puerta. Ábreles y encontrarás capas de suave tostado, con notas de vainilla, café delicado y un sutil toque a frutos secos. Y un final agridulce de infarto. Zombie Cake: agridulce, cautivadora y gratificante.",
    maridaje: ["Mimolette", "Pudin de leche de almendra", "Tarta de queso con calabaza"],
    consejo: "Añade la miel casi al final del whirlpool para que su aroma se quede en la cerveza."
  },
  400: {
    eslogan: "Imperial Stout del 12.º aniversario.",
    descripcion: "Dog H es nuestro hito líquido, elaborado para celebrar nuestro duodécimo aniversario. ¿Qué otra cosa podíamos hacer sino subir el volumen hasta ese número?",
    maridaje: ["Roquefort", "Stroganoff de venado y champiñones", "Chocolate negro con naranja"],
    consejo: "Para que esta cerveza salga bien hay que seguir unos puntos clave. El primero es elegir la cepa de levadura correcta, una que tolere mucho alcohol. El segundo: si empiezas con todo el azúcar necesario para pasar del 12 %, someterás a la levadura a un gran estrés osmótico que frenará la fermentación, así que es mejor partir de un mosto de poco más de 1.100. Por último, cuando la fermentación se ralentice y baje aproximadamente 1 punto de densidad cada 24 horas, empieza a añadir dextrosa hasta alcanzar la graduación deseada."
  },
  401: {
    eslogan: "Brut IPA de mango.",
    descripcion: "Una Brut sofisticada. De un vibrante amarillo anaranjado pálido. Fruta tropical en nariz. Limón, uva blanca y notas florales, con un gran golpe de mango jugoso y un hábil toque especiado. Seca como el Sáhara y con una efervescencia de champán.",
    maridaje: ["Chirivías al horno con parmesano", "Ceviche", "Sorbete de lima"],
    consejo: "La dextrosa se usa para alcanzar una atenuación muy alta y lograr esa sensación seca."
  },
  402: {
    eslogan: "Baltic Porter.",
    descripcion: "Suelta amarras y zarpa con esta porter suave como la seda. Toffee y chocolate en nariz. Trae un cargamento intenso, masticable y decadente: caramelo fundido y chocolate negro sobre un casco oscuro de roble.",
    maridaje: ["Seitán picante a la barbacoa", "Gouda curado", "Tarta de nueces pecanas"],
    consejo: "Macera a mayor temperatura para dejar más azúcares no fermentables en el mosto. Así la porter tendrá un perfil más dulce."
  },
  403: {
    eslogan: "New England West Coast IPA.",
    descripcion: "Parte de nuestra serie hecha por cerveceros, que presenta cervezas diseñadas y elegidas por ellos. Esta la creó y elaboró Patrick Robb.",
    maridaje: ["Kofta de cordero", "Pad thai de gambas", "Tacos de champiñones"],
    consejo: "Esta cerveza debe ser turbia, ¡así que tranquilo!"
  },
  404: {
    eslogan: "Porter de coco.",
    descripcion: "Parte de nuestra serie hecha por cerveceros, que presenta cervezas diseñadas y elegidas por ellos. Esta la creó y elaboró Andrew Hamilton.",
    maridaje: ["Pastelitos de pescado tailandeses", "Rendang de ternera", "Tortitas de arándanos con harina de coco"],
    consejo: "La clave es usar coco tostado: tostarlo resalta su sabor y lo desinfecta. Extiéndelo en una bandeja y hornéalo hasta que las puntas empiecen a dorarse. Después ponlo en una bolsa de muselina e infusiónalo durante el acondicionamiento en frío hasta lograr el sabor deseado. Con unos días debería bastar."
  },
  405: {
    eslogan: "Session IPA con lúpulos europeos.",
    descripcion: "Parte de nuestra serie hecha por cerveceros, que presenta cervezas diseñadas y elegidas por ellos. Esta la creó y elaboró Pietro Maltinti.",
    maridaje: ["Hummus de pimiento rojo asado", "Focaccia de ajo y romero", "Ensalada de pollo"],
    consejo: "Como usas una nueva generación de lúpulos alemanes (que envejecen muy rápido), la clave para un aroma intenso y agradable es que sean muy frescos; si no, el resultado puede decepcionar."
  },
  406: {
    eslogan: "Sour Ale escocesa.",
    descripcion: "Cosmic Crush es la gama de cervezas ácidas de OverWorks, disponible todo el año y centrada en una sola fruta por cerveza. ¡Esta es de cereza!",
    maridaje: ["Queso Ogleshield de leche de vaca Jersey", "Tarta de queso con cereza", "Pechuga de pato sellada"],
    consejo: "Lo mejor es quitar los rabitos y los huesos de las cerezas para evitar sabores especiados y dejar que brille el carácter vivo de la fruta."
  },
  407: {
    eslogan: "Sour Ale escocesa.",
    descripcion: "Cosmic Crush es la gama de cervezas ácidas de OverWorks, disponible todo el año y centrada en una sola fruta por cerveza. ¡Esta es de membrillo!",
    maridaje: ["Sopa de chile y tomate", "Membrillo escalfado en vino tinto y especias con mascarpone", "Tarta de queso de cabra con cebolla caramelizada"],
    consejo: "Congelar y descongelar la fruta antes de añadirla rompe las paredes de sus células y permite que aporte más carácter a la cerveza."
  },
  408: {
    eslogan: "Sour Ale escocesa.",
    descripcion: "Cosmic Crush es la gama de cervezas ácidas de OverWorks, disponible todo el año y centrada en una sola fruta por cerveza. ¡Esta es de melocotón!",
    maridaje: ["Queso Sharpham Elmhirst curado (brie inglés)", "Ensalada de espinacas, nueces y queso azul", "Pollo a la parrilla al estilo marroquí con ensalada de cuscús"],
    consejo: "Quitar los huesos de los melocotones evitará sabores ásperos en la cerveza terminada, pero añade la piel para darle sabor y color."
  },
  409: {
    eslogan: "Sour Ale escocesa.",
    descripcion: "Cosmic Crush es la gama de cervezas ácidas de OverWorks, disponible todo el año y centrada en una sola fruta por cerveza. ¡Esta es tropical!",
    maridaje: ["Queso de cabra Dorstone con ceniza", "Tarta de crema de coco", "Tacos al pastor"],
    consejo: "Las frutas tropicales pueden producir mucho azufre. Añadir levadura fresca para una refermentación sana debería ayudar."
  },
  410: {
    eslogan: "Sour Ale escocesa.",
    descripcion: "Cosmic Crush es la gama de cervezas ácidas de OverWorks, disponible todo el año y centrada en una sola fruta por cerveza. ¡Esta es de frambuesa!",
    maridaje: ["Rulo de cabra Ragstone", "Tarta de queso con chocolate blanco", "Ensalada de achicoria roja con alubias, nueces e higos"],
    consejo: "No tengas miedo de añadir más frambuesas: ganarán el color y el sabor. Un poco de levadura fresca puede ayudar a iniciar la refermentación tras añadir la fruta."
  },
  411: {
    eslogan: "Sour Ale escocesa.",
    descripcion: "Tomamos nuestra absurda pasión por el lúpulo y nuestro reciente enamoramiento de la cerveza salvaje y con carácter, y los unimos en un mismo vaso.",
    maridaje: ["Queso Crofter's tierno con galletas de avena", "Mejillones belgas con patatas fritas", "Tajín marroquí"],
    consejo: "Separa la cerveza de los lúpulos al cabo de unos cuatro días. Así evitarás demasiado sabor a lúpulo crudo en la cerveza terminada."
  },
  412: {
    eslogan: "Sour Ale escocesa.",
    descripcion: "Amplifica el dulzor terroso de la zanahoria con una fermentación con Brettanomyces. El mango dulce ayuda a equilibrar la sequedad rústica, y el jengibre une los dos elementos.",
    maridaje: ["Tilapia a la parrilla con salsa de mango", "Tarta salada de zanahoria glaseada, champiñones y avellanas", "Tarta de zanahoria"],
    consejo: "Experimenta con la dosis de té de jengibre para no tapar los sabores más delicados de la zanahoria y el mango."
  },
  413: {
    eslogan: "Sour Ale escocesa.",
    descripcion: "Toma la combinación clásica de arándano y lavanda y la amplifica al incorporarla a una Sour Ale escocesa.",
    maridaje: ["Camembert", "Panna cotta", "Pechuga de faisán"],
    consejo: "Cuando tengas lista la infusión de lavanda, prueba distintas dosis hasta encontrar la que va bien con tu cerveza."
  },
  414: {
    eslogan: "Sour Ale escocesa.",
    descripcion: "Una fragante combinación de grosella espinosa y flor de saúco, amplificada al incorporarla a una Sour Ale escocesa.",
    maridaje: ["Queso de cabra al horno", "Tarta de almendra y chocolate", "Caballa a la parrilla con glaseado de soja y jengibre"],
    consejo: "Aplasta bien las grosellas espinosas para que suelten sus azúcares y haya una buena fermentación adicional."
  },
  415: {
    eslogan: "Sour Ale escocesa.",
    descripcion: "Toma la combinación clásica de ciruela y vainilla y la amplifica al incorporarla a una Sour Ale escocesa.",
    maridaje: ["Stichelton (queso azul cremoso)", "Tiramisú", "Fideos con pato a las cinco especias"],
    consejo: "Experimenta con la extracción de la vainilla en caliente y en frío para ver qué método va mejor con tus vainas. Combinar ambos puede dar el mejor resultado."
  }
};

// Solo los ingredientes con traducción clara; el resto son nombres propios
const INGREDIENTES_ES = {
  "Acidulated Malt": "Malta acidulada",
  "Acidulated Malt for kettle souring": "Malta acidulada (para acidificar)",
  "Amber": "Malta ámbar",
  "Amber Malt": "Malta ámbar",
  "Beech Smoked Barley Malt": "Malta de cebada ahumada con haya",
  "Beech Smoked Malt": "Malta ahumada con haya",
  "Bitter Orange": "Naranja amarga",
  "Black Malt": "Malta negra",
  "Brown": "Malta marrón",
  "Brown Malt": "Malta marrón",
  "Cane Sugar": "Azúcar de caña",
  "Cascara": "Cáscara de café",
  "Chocolate": "Malta chocolate",
  "Chocolate Malt": "Malta chocolate",
  "Chocolate Wheat": "Trigo chocolate",
  "Crisp Rye": "Centeno Crisp",
  "Dark Muscavado (Wort Kettle)": "Azúcar moscovado oscuro (en el hervidor)",
  "Dextrin Malt": "Malta dextrina",
  "Dextrose": "Dextrosa",
  "Dry Malt Extract": "Extracto seco de malta",
  "Flaked Barley": "Copos de cebada",
  "Flaked Malted Oats": "Copos de avena malteada",
  "Flaked Oat Malt": "Copos de avena malteada",
  "Flaked Oat Milk": "Copos de avena",
  "Flaked Oats": "Copos de avena",
  "Ginger Root": "Raíz de jengibre",
  "Golden Naked Oats": "Avena desnuda dorada",
  "Grapefruit Peel": "Piel de pomelo",
  "Honey": "Miel",
  "Lactose": "Lactosa",
  "Lager Malt": "Malta Lager",
  "Munich Malt": "Malta Munich",
  "Oat Husks": "Cascarilla de avena",
  "Organic Caramalt": "Caramalt ecológica",
  "Organic Chocolate": "Malta chocolate ecológica",
  "Organic Lager": "Malta Lager ecológica",
  "Organic Munich": "Malta Munich ecológica",
  "Pale Chocolate": "Malta chocolate pálida",
  "Peated Malt": "Malta turbada",
  "Pilsner Malt": "Malta Pilsner",
  "Pinhead Oats": "Avena cortada",
  "Popcorn": "Palomitas",
  "Raw Wheat": "Trigo crudo",
  "Roasted Barley": "Cebada tostada",
  "Roasted Malt": "Malta tostada",
  "Rye": "Centeno",
  "Rye Malt": "Malta de centeno",
  "Simpsons Rye": "Centeno Simpsons",
  "Smoked Malt": "Malta ahumada",
  "Smoked Peaty": "Malta ahumada con turba",
  "Smoked Weyermann": "Malta ahumada Weyermann",
  "Spelt": "Espelta",
  "Sweet Orange Peel": "Piel de naranja dulce",
  "Torrified Barley": "Cebada torrefactada",
  "Torrified Wheat": "Trigo torrefactado",
  "Uncrushed Wheat": "Trigo sin moler",
  "Vienna Malt": "Malta Vienna",
  "Weyermann Beech Smoked": "Malta Weyermann ahumada con haya",
  "Weyermann Smoked": "Malta ahumada Weyermann",
  "Weyernmann Acidulated Malt": "Malta acidulada Weyermann",
  "Wheat": "Trigo",
  "Wheat Malt": "Malta de trigo",
  "White Cane Sugar": "Azúcar blanco de caña",
  "White Wheat": "Trigo blanco"
};
