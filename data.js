/* Spanish course content: Level 1, Madrid (CEFR A1.1). Original material written for this app. */
window.COURSE = (() => {
const UNITS = [
  { id: "u1", n: 1, name: "Puerta del Sol", en: "Hello, Madrid", focus: "Greetings, introductions, ser, llamarse", line: "#38a3e0" },
  { id: "u2", n: 2, name: "Café en Malasaña", en: "At the café", focus: "Food and drink, numbers, querer, tener", line: "#f2a81d" },
  { id: "u3", n: 3, name: "Metro y Gran Vía", en: "Getting around", focus: "Places, directions, ir, estar, hay", line: "#d8232a" },
  { id: "u4", n: 4, name: "El Retiro", en: "Weekend in the park", focus: "Family, free time, gustar, -ar/-er/-ir verbs", line: "#2e9e4f" }
];

/* [spanish, english, unit, alternatives accepted when typing (| separated)] */
const W = [
  ["hola","hello","u1"],["adiós","goodbye","u1"],["buenos días","good morning","u1"],["buenas tardes","good afternoon","u1"],
  ["buenas noches","good evening / good night","u1"],["gracias","thank you","u1"],["por favor","please","u1"],["de nada","you're welcome","u1"],
  ["perdón","sorry / excuse me","u1"],["me llamo","my name is","u1"],["¿cómo te llamas?","what's your name?","u1"],["encantado","pleased to meet you","u1","encantada"],
  ["¿qué tal?","how are you? / how's it going?","u1"],["bien","well / fine","u1"],["muy","very","u1"],["el amigo","the friend (male)","u1"],
  ["la amiga","the friend (female)","u1"],["inglés","English","u1"],["español","Spanish","u1"],["¿de dónde eres?","where are you from?","u1"],
  ["soy de","I'm from","u1"],["hasta luego","see you later","u1"],["el nombre","the name","u1"],["la ciudad","the city","u1"],

  ["el café","the coffee","u2"],["el café con leche","the white coffee","u2"],["el té","the tea","u2"],["el agua","the water","u2"],
  ["la cerveza","the beer","u2"],["el vino tinto","the red wine","u2"],["el zumo de naranja","the orange juice","u2"],["la tostada","the toast","u2"],
  ["el bocadillo","the sandwich (baguette)","u2"],["la tortilla","the Spanish omelette","u2"],["los churros","the churros","u2"],["la cuenta","the bill","u2"],
  ["el camarero","the waiter","u2"],["la mesa","the table","u2"],["quiero","I want","u2"],["¿cuánto es?","how much is it?","u2"],
  ["tengo hambre","I'm hungry","u2"],["tengo sed","I'm thirsty","u2"],["para llevar","to take away","u2"],["uno","one","u2","un|una"],
  ["dos","two","u2"],["tres","three","u2"],["cuatro","four","u2"],["cinco","five","u2"],["seis","six","u2"],["siete","seven","u2"],
  ["ocho","eight","u2"],["nueve","nine","u2"],["diez","ten","u2"],["caliente","hot","u2"],["frío","cold","u2"],

  ["la calle","the street","u3"],["la plaza","the square","u3"],["el metro","the metro / underground","u3"],["la estación","the station","u3"],
  ["la parada","the stop","u3"],["el billete","the ticket","u3"],["el museo","the museum","u3"],["el parque","the park","u3"],
  ["el hotel","the hotel","u3"],["la tienda","the shop","u3"],["la farmacia","the chemist's / pharmacy","u3"],["el banco","the bank","u3"],
  ["a la derecha","on the right","u3"],["a la izquierda","on the left","u3"],["todo recto","straight on","u3"],["cerca","near / close","u3"],
  ["lejos","far","u3"],["aquí","here","u3"],["allí","there","u3"],["¿dónde está?","where is it?","u3"],["hay","there is / there are","u3"],
  ["el piso","the flat / apartment","u3"],["la línea","the (metro) line","u3"],

  ["la familia","the family","u4"],["la madre","the mother","u4"],["el padre","the father","u4"],["el hermano","the brother","u4"],
  ["la hermana","the sister","u4"],["el hijo","the son","u4"],["la hija","the daughter","u4"],["el perro","the dog","u4"],
  ["me gusta","I like (one thing)","u4"],["me gustan","I like (several things)","u4"],["hablar","to speak","u4"],["comer","to eat","u4"],
  ["vivir","to live","u4"],["trabajar","to work","u4"],["leer","to read","u4"],["el fútbol","football","u4"],["la música","music","u4"],
  ["el fin de semana","the weekend","u4"],["hoy","today","u4"],["mañana","tomorrow","u4"],["grande","big","u4"],["pequeño","small","u4","pequeña"],
  ["bonito","pretty / nice","u4","bonita"],["el sábado","Saturday","u4"],["el domingo","Sunday","u4"]
];
const WORDS = W.map(([es, en, unit, alt]) => ({ id: "w:" + es, es, en, unit, alt: alt ? alt.split("|") : [] }));

const PERSONS = ["yo", "tú", "él / ella / usted", "nosotros", "vosotros", "ellos / ellas / ustedes"];
const PERSON_EN = ["I", "you", "he / she / you (formal)", "we", "you all", "they / you all (formal)"];
const VERBS = {
  ser:      { en: "to be (identity, origin)", unit: "u1", f: ["soy","eres","es","somos","sois","son"], irr: true },
  llamarse: { en: "to be called", unit: "u1", f: ["me llamo","te llamas","se llama","nos llamamos","os llamáis","se llaman"] },
  querer:   { en: "to want", unit: "u2", f: ["quiero","quieres","quiere","queremos","queréis","quieren"], irr: true },
  tener:    { en: "to have", unit: "u2", f: ["tengo","tienes","tiene","tenemos","tenéis","tienen"], irr: true },
  ir:       { en: "to go", unit: "u3", f: ["voy","vas","va","vamos","vais","van"], irr: true },
  estar:    { en: "to be (location, state)", unit: "u3", f: ["estoy","estás","está","estamos","estáis","están"], irr: true },
  hablar:   { en: "to speak", unit: "u4", f: ["hablo","hablas","habla","hablamos","habláis","hablan"] },
  comer:    { en: "to eat", unit: "u4", f: ["como","comes","come","comemos","coméis","comen"] },
  vivir:    { en: "to live", unit: "u4", f: ["vivo","vives","vive","vivimos","vivís","viven"] },
  trabajar: { en: "to work", unit: "u4", f: ["trabajo","trabajas","trabaja","trabajamos","trabajáis","trabajan"] }
};

/* Conjugation inside sentences: [verb, person index, sentence with ___, English] */
const CONJ = [
  ["ser",0,"Yo ___ de Manchester.","I am from Manchester."],["ser",1,"¿Tú ___ inglés?","Are you English?"],
  ["ser",2,"Lucía ___ de Madrid.","Lucía is from Madrid."],["ser",3,"Nosotros ___ amigos.","We are friends."],
  ["ser",4,"¿Vosotros ___ de Sevilla?","Are you all from Seville?"],["ser",5,"Ellos ___ muy simpáticos.","They are very nice."],
  ["llamarse",0,"Hola, ___ Rufus.","Hello, my name is Rufus."],["llamarse",1,"¿Cómo ___?","What's your name?"],
  ["llamarse",2,"Mi amiga ___ Carmen.","My friend is called Carmen."],["llamarse",5,"Los perros ___ Toby y Luna.","The dogs are called Toby and Luna."],
  ["querer",0,"___ un café con leche, por favor.","I want a white coffee, please."],["querer",1,"¿___ una tostada?","Do you want a piece of toast?"],
  ["querer",2,"Pablo ___ la cuenta.","Pablo wants the bill."],["querer",3,"Nosotros ___ dos cervezas.","We want two beers."],
  ["querer",4,"¿Qué ___ vosotros?","What do you all want?"],["querer",5,"Ellas ___ churros con chocolate.","They want churros with chocolate."],
  ["tener",0,"___ hambre.","I'm hungry (I have hunger)."],["tener",1,"¿___ sed?","Are you thirsty?"],
  ["tener",2,"El café ___ una mesa libre.","The café has a free table."],["tener",3,"___ dos hermanos.","We have two brothers."],
  ["tener",4,"¿___ el billete?","Do you all have the ticket?"],["tener",5,"Mis padres ___ un piso en Madrid.","My parents have a flat in Madrid."],
  ["ir",0,"___ al Museo del Prado.","I'm going to the Prado Museum."],["ir",1,"¿___ en metro?","Are you going by metro?"],
  ["ir",2,"Ana ___ a la Plaza Mayor.","Ana is going to the Plaza Mayor."],["ir",3,"___ a la estación de Atocha.","We're going to Atocha station."],
  ["ir",4,"¿Adónde ___ vosotros?","Where are you all going?"],["ir",5,"Ellos ___ al parque del Retiro.","They are going to Retiro park."],
  ["estar",0,"___ en la Puerta del Sol.","I'm at the Puerta del Sol."],["estar",1,"¿Dónde ___?","Where are you?"],
  ["estar",2,"La farmacia ___ a la derecha.","The pharmacy is on the right."],["estar",3,"___ muy bien, gracias.","We're very well, thanks."],
  ["estar",4,"¿___ cansados?","Are you all tired?"],["estar",5,"Los museos ___ cerca.","The museums are nearby."],
  ["hablar",0,"___ inglés y un poco de español.","I speak English and a bit of Spanish."],["hablar",1,"¿___ inglés?","Do you speak English?"],
  ["hablar",2,"Mi madre ___ francés.","My mother speaks French."],["hablar",3,"___ español en clase.","We speak Spanish in class."],
  ["hablar",5,"Ellos ___ muy rápido.","They speak very fast."],
  ["comer",0,"___ un bocadillo.","I'm eating a sandwich."],["comer",1,"¿Qué ___ hoy?","What are you eating today?"],
  ["comer",2,"Mi hermano ___ mucho.","My brother eats a lot."],["comer",3,"Los domingos ___ con la familia.","On Sundays we eat with the family."],
  ["comer",4,"¿___ tortilla?","Do you all eat tortilla?"],
  ["vivir",0,"___ en Londres.","I live in London."],["vivir",1,"¿Dónde ___?","Where do you live?"],
  ["vivir",2,"Carmen ___ en Lavapiés.","Carmen lives in Lavapiés."],["vivir",3,"___ en un piso pequeño.","We live in a small flat."],
  ["vivir",4,"¿Vosotros ___ cerca?","Do you all live nearby?"],["vivir",5,"Mis padres ___ en Madrid.","My parents live in Madrid."],
  ["trabajar",0,"___ en un banco.","I work in a bank."],["trabajar",2,"Pablo ___ en un café.","Pablo works in a café."],
  ["trabajar",3,"No ___ el sábado.","We don't work on Saturday."],["trabajar",5,"Ellas ___ en el museo.","They work in the museum."]
];

/* Multiple-choice grammar in context: [unit, sentence, options, correct index, why] */
const GRAM = [
  ["u1","___ amiga se llama Lucía.",["Mi","Mí"],0,"'Mi' (my) has no accent. 'Mí' means 'me' after a preposition."],
  ["u1","Hola, ¿___ tal?",["qué","cómo"],0,"The fixed greeting is '¿Qué tal?'."],
  ["u1","Soy ___ Inglaterra.",["de","en"],0,"Origin uses 'ser de': soy de Inglaterra."],
  ["u1","Carmen es ___.",["española","español"],0,"Adjectives agree: Carmen is female, so 'española'."],
  ["u1","Pablo y Lucía ___ de Madrid.",["son","es"],0,"Two people = 'ellos' form: son."],
  ["u2","Quiero ___ café, por favor.",["un","una"],0,"'Café' is masculine: un café."],
  ["u2","___ cerveza, por favor.",["Una","Un"],0,"'Cerveza' ends in -a and is feminine: una cerveza."],
  ["u2","___ agua está fría.",["El","La"],0,"'Agua' is feminine but takes 'el' because it starts with a stressed a-: el agua fría."],
  ["u2","Los churros ___ muy buenos.",["son","es"],0,"Plural subject: son."],
  ["u2","Tengo ___.",["hambre","hambriento"],0,"Spanish 'has' hunger: tengo hambre."],
  ["u3","El museo ___ cerca.",["está","es"],0,"Location uses estar: el museo está cerca."],
  ["u3","___ una farmacia en la calle Mayor.",["Hay","Está"],0,"'Hay' introduces something new (there is a…). 'Está' locates something already known."],
  ["u3","¿Dónde ___ la estación?",["está","hay"],0,"With 'the' + a specific thing, use está: ¿Dónde está la estación?"],
  ["u3","Voy ___ parque.",["al","a el"],0,"a + el always contracts to 'al'."],
  ["u3","Madrid ___ una ciudad grande.",["es","está"],0,"What something is (a big city) uses ser."],
  ["u3","Estoy ___ cansado.",["muy","mucho"],0,"'Muy' goes before adjectives: muy cansado."],
  ["u4","Me ___ el fútbol.",["gusta","gustan"],0,"One thing liked: me gusta el fútbol."],
  ["u4","Me ___ los perros.",["gustan","gusta"],0,"Several things liked: me gustan los perros."],
  ["u4","¿Te ___ leer?",["gusta","gustas"],0,"With a verb (leer), always 'gusta'."],
  ["u4","Mi hermana es ___.",["pequeña","pequeño"],0,"Feminine noun, feminine adjective: pequeña."],
  ["u4","Las casas son ___.",["bonitas","bonitos"],0,"Feminine plural: bonitas."],
  ["u4","___ sábado voy al Retiro.",["El","En"],0,"Days take 'el' and no preposition: el sábado = on Saturday."]
];

/* Sentence builders (Language Gym style): [unit, English, correct tiles, distractor tiles] */
const BUILD = [
  ["u1","My name is Rufus and I'm English.",["Me llamo","Rufus","y","soy","inglés"],["es","llama"]],
  ["u1","We are friends from Madrid.",["Somos","amigos","de","Madrid"],["Son","en"]],
  ["u1","Where are you from?",["¿De","dónde","eres?"],["estás?","es?"]],
  ["u2","I want a white coffee, please.",["Quiero","un","café con leche,","por favor"],["una","quiere"]],
  ["u2","We are very hungry.",["Tenemos","mucha","hambre"],["Somos","tengo"]],
  ["u2","The bill, please.",["La","cuenta,","por favor"],["El","gracias"]],
  ["u3","The station is on the left.",["La","estación","está","a la izquierda"],["es","hay"]],
  ["u3","There is a chemist's near here.",["Hay","una farmacia","cerca","de aquí"],["Está","lejos"]],
  ["u3","I'm going to the park by metro.",["Voy","al","parque","en metro"],["va","a el"]],
  ["u4","I like football but I don't like the dogs.",["Me gusta","el fútbol","pero","no me gustan","los perros"],["me gusta los","gustan"]],
  ["u4","My sister lives in a small flat.",["Mi hermana","vive","en un","piso pequeño"],["vivo","pequeña"]],
  ["u4","On Saturday we eat with the family.",["El sábado","comemos","con","la familia"],["comen","en"]]
];

const TIPS = [
  { unit: "u1", title: "Ser: who and where from", body: "Use <b>ser</b> for identity, nationality and origin. It is irregular, so learn it as a block.", table: "ser", ex: ["Soy Rufus. Soy de Inglaterra.", "Lucía es de Madrid."] },
  { unit: "u1", title: "Saying your name", body: "Spanish says 'I call myself': <b>me llamo</b>. The little word (me, te, se…) changes with the person.", table: "llamarse", ex: ["¿Cómo te llamas? Me llamo Ana."] },
  { unit: "u1", title: "Masculine and feminine", body: "Nouns are masculine (<b>el, un</b>) or feminine (<b>la, una</b>). Most -o words are masculine, most -a words feminine. Adjectives copy the noun: <b>amigo español, amiga española</b>.", ex: ["el amigo inglés", "la amiga inglesa"] },
  { unit: "u2", title: "Querer: ordering politely", body: "<b>Quiero…, por favor</b> is the normal way to order in Madrid. Stem change e→ie in every form except nosotros and vosotros.", table: "querer", ex: ["Quiero un café con leche, por favor."] },
  { unit: "u2", title: "Tener: hunger, thirst and age", body: "<b>Tener</b> means to have, but Spanish also uses it where English uses 'to be': <b>tengo hambre</b> (I'm hungry), <b>tengo sed</b> (I'm thirsty), <b>tengo 30 años</b> (I'm 30).", table: "tener", ex: ["Tengo hambre. ¿Tienes sed?"] },
  { unit: "u3", title: "Estar: where things are", body: "Use <b>estar</b> for location and how you feel right now. Use <b>ser</b> for what something is.", table: "estar", ex: ["El Prado está cerca.", "Estoy cansado."] },
  { unit: "u3", title: "Hay or está?", body: "<b>Hay</b> = there is / there are; it introduces something new, often after un/una. <b>Está</b> locates a specific thing you already named with el/la.", ex: ["Hay un banco aquí.", "El banco está aquí."] },
  { unit: "u3", title: "Ir: going places", body: "<b>Ir</b> is fully irregular. Use <b>a</b> for 'to'; <b>a + el = al</b>. Transport uses <b>en</b>: en metro, en autobús.", table: "ir", ex: ["Voy al Retiro en metro."] },
  { unit: "u4", title: "Regular -ar, -er, -ir verbs", body: "Drop the ending and add: <b>-ar</b> o, as, a, amos, áis, an; <b>-er</b> o, es, e, emos, éis, en; <b>-ir</b> o, es, e, imos, ís, en.", table: "hablar", ex: ["Hablo, como, vivo."] },
  { unit: "u4", title: "Gustar: it pleases me", body: "<b>Me gusta</b> + one thing or a verb. <b>Me gustan</b> + several things. Literally 'it pleases me'.", ex: ["Me gusta el fútbol.", "Me gustan los churros.", "Me gusta leer."] }
];

/* Listening sentences: [unit, spanish, english] */
const LISTEN = [
  ["u1","Hola, me llamo Lucía.","Hello, my name is Lucía."],["u1","Soy de Madrid, ¿y tú?","I'm from Madrid, and you?"],
  ["u1","Encantado de conocerte.","Pleased to meet you."],["u1","Buenas tardes, ¿qué tal?","Good afternoon, how are you?"],
  ["u1","Mi amigo es inglés.","My friend is English."],["u1","Hasta luego, Carmen.","See you later, Carmen."],
  ["u2","Un café con leche, por favor.","A white coffee, please."],["u2","Quiero una tostada con tomate.","I want toast with tomato."],
  ["u2","¿Cuánto es? Son cuatro euros.","How much is it? It's four euros."],["u2","Tengo mucha sed.","I'm very thirsty."],
  ["u2","Dos cervezas y una tortilla.","Two beers and a tortilla."],["u2","¿Para tomar aquí o para llevar?","To have here or to take away?"],
  ["u3","La estación está a la derecha.","The station is on the right."],["u3","Hay una farmacia en esta calle.","There's a pharmacy on this street."],
  ["u3","Voy al museo en metro.","I'm going to the museum by metro."],["u3","Siga todo recto.","Keep going straight on."],
  ["u3","El hotel está muy cerca.","The hotel is very close."],["u3","Coja la línea uno.","Take line one."],
  ["u4","Me gusta mucho el Retiro.","I really like the Retiro."],["u4","Mi hermana vive en Madrid.","My sister lives in Madrid."],
  ["u4","Los domingos comemos con la familia.","On Sundays we eat with the family."],["u4","¿Te gusta el fútbol?","Do you like football?"],
  ["u4","Trabajo en un banco.","I work in a bank."],["u4","Hoy no trabajo, es sábado.","I'm not working today, it's Saturday."]
];

/* Listening comprehension dialogues */
const DIALOGUES = [
  { unit: "u1", title: "Meeting at Sol", lines: [
    ["A","Hola, ¿cómo te llamas?"],["B","Me llamo Carmen. ¿Y tú?"],["A","Me llamo Tom. Soy de Liverpool."],
    ["B","¡Encantada, Tom! Yo soy de Madrid."],["A","¿Qué tal estás?"],["B","Muy bien, gracias."]],
    qs: [["Where is Tom from?",["Liverpool","Madrid","London"],0],["How is Carmen?",["Very well","Tired","Not great"],0],["Who is from Madrid?",["Carmen","Tom","Both"],0]] },
  { unit: "u2", title: "Breakfast order", lines: [
    ["A","Buenos días. ¿Qué quiere?"],["B","Un café con leche y una tostada, por favor."],["A","¿Con tomate o con mantequilla?"],
    ["B","Con tomate. Y un zumo de naranja."],["A","Muy bien. Son cinco euros."]],
    qs: [["What drink does the customer order first?",["A white coffee","A tea","A beer"],0],["What goes on the toast?",["Tomato","Butter","Nothing"],0],["How much is it?",["5 euros","4 euros","10 euros"],0]] },
  { unit: "u3", title: "Lost near Gran Vía", lines: [
    ["A","Perdón, ¿dónde está el Museo del Prado?"],["B","Está un poco lejos. Vaya en metro."],["A","¿Qué línea?"],
    ["B","La línea uno hasta Atocha. Después, a la izquierda."],["A","¡Muchas gracias!"],["B","De nada."]],
    qs: [["What are they looking for?",["The Prado Museum","A pharmacy","A hotel"],0],["Which metro line?",["Line 1","Line 2","Line 10"],0],["Which way after the station?",["Left","Right","Straight on"],0]] },
  { unit: "u4", title: "Plans for Sunday", lines: [
    ["A","¿Qué haces el domingo?"],["B","Voy al Retiro con mi hermano y el perro."],["A","¡Qué bien! ¿Te gusta el Retiro?"],
    ["B","Sí, me gusta mucho. Y después comemos con mis padres."],["A","Yo trabajo el domingo, qué pena."]],
    qs: [["Who goes to the Retiro?",["Her, her brother and the dog","Her and her sister","Her parents"],0],["What happens after the park?",["Lunch with her parents","Work","A football match"],0],["What does the other person do on Sunday?",["Works","Goes to the park too","Sleeps"],0]] }
];

/* Reading: original graded stories and real-style texts set in Madrid */
const STORIES = [
  { id: "s1", unit: "u1", title: "Hola, me llamo Lucía", kind: "Story",
    text: ["Hola. Me llamo Lucía y soy de Madrid. Vivo en un piso pequeño cerca de la Puerta del Sol.",
      "Tengo un amigo inglés. Se llama Tom y es de Liverpool. Tom habla un poco de español.",
      "Cada mañana, Tom y yo tomamos un café en la plaza. Tom dice: «¡Buenos días, Lucía! ¿Qué tal?». Yo digo: «¡Muy bien, gracias!».",
      "Tom quiere vivir en Madrid. A Tom le gusta mucho la ciudad."],
    gloss: { "piso":"flat","pequeño":"small","cerca":"near","amigo":"friend","poco":"little / bit","cada":"each","mañana":"morning","tomamos":"we have (drink)","dice":"says","digo":"I say","quiere":"wants","vivir":"to live","ciudad":"city","le gusta":"he likes","mucho":"a lot","vivo":"I live","habla":"speaks","tengo":"I have" },
    qs: [["mc","Where is Lucía from?",["Madrid","Liverpool","London"],0],["mc","Where is the flat?",["Near the Puerta del Sol","Near the Retiro","In Liverpool"],0],["tf","Tom speaks a lot of Spanish.",false],["type","¿Cómo se llama el amigo de Lucía?",["tom","se llama tom"]]] },
  { id: "s2", unit: "u2", title: "Menú del día: Bar La Paloma", kind: "Real-style text",
    text: ["BAR LA PALOMA · Calle de la Palma, Malasaña",
      "Desayunos (8:00 a 12:00): café con leche y tostada con tomate, 3,50 €. Churros con chocolate, 4,00 €.",
      "Menú del día (13:30 a 16:00), 14 €: primer plato, segundo plato, postre, pan y bebida (agua, vino o cerveza).",
      "Primer plato: ensalada mixta o sopa castellana. Segundo plato: tortilla de patatas o pollo asado. Postre: flan o fruta.",
      "No hay café para llevar los domingos."],
    gloss: { "desayunos":"breakfasts","menú del día":"set lunch menu","primer plato":"first course","segundo plato":"main course","postre":"dessert","pan":"bread","bebida":"drink","ensalada":"salad","sopa":"soup","pollo asado":"roast chicken","patatas":"potatoes","fruta":"fruit","flan":"crème caramel","los domingos":"on Sundays" },
    qs: [["mc","How much is coffee and toast?",["€3.50","€4.00","€14"],0],["mc","What drinks come with the set menu?",["Water, wine or beer","Only water","Coffee"],0],["tf","You can get takeaway coffee on Sundays.",false],["type","¿Cuánto cuesta el menú del día? (number)",["14","catorce","14 euros","catorce euros"]]] },
  { id: "s3", unit: "u3", title: "Tom y el metro", kind: "Story",
    text: ["Hoy Tom va al Museo del Prado. Está en la Puerta del Sol, pero el museo está un poco lejos.",
      "Tom va a la estación de metro. Hay mucha gente. Tom compra un billete y coge la línea uno.",
      "En Atocha, Tom sale del metro. No sabe dónde está el museo. Pregunta a una señora: «Perdón, ¿dónde está el Prado?».",
      "La señora dice: «Está muy cerca. Siga todo recto y después a la izquierda». Tom dice: «¡Gracias!». Diez minutos después, Tom está en el museo."],
    gloss: { "hoy":"today","lejos":"far","hay":"there is / are","gente":"people","compra":"buys","billete":"ticket","coge":"takes","sale":"gets out","no sabe":"doesn't know","pregunta":"asks","señora":"lady","siga":"keep going","todo recto":"straight on","después":"then / after","izquierda":"left","minutos":"minutes" },
    qs: [["mc","Where does Tom want to go?",["The Prado Museum","The Retiro","Atocha station"],0],["mc","Which line does he take?",["Line 1","Line 2","Line 5"],0],["tf","The museum is far from Atocha.",false],["type","¿Dónde sale Tom del metro?",["atocha","en atocha"]]] },
  { id: "s4", unit: "u4", title: "Un domingo en el Retiro", kind: "Story",
    text: ["Es domingo. Lucía no trabaja hoy. Va al parque del Retiro con su hermano Pablo y su perro, Toby.",
      "En el Retiro hay un lago grande. Hay mucha gente: familias, músicos y turistas. A Pablo le gusta la música, pero a Lucía le gustan los perros.",
      "A las dos, comen con sus padres en un restaurante cerca del parque. Su madre quiere paella, pero su padre come tortilla.",
      "Por la tarde, Lucía lee un libro en el parque. Toby duerme. ¡Qué domingo tan bonito!"],
    gloss: { "su":"her / his","lago":"lake","músicos":"musicians","turistas":"tourists","a las dos":"at two o'clock","padres":"parents","restaurante":"restaurant","por la tarde":"in the afternoon","lee":"reads","libro":"book","duerme":"sleeps","qué domingo tan bonito":"what a lovely Sunday","no trabaja":"doesn't work" },
    qs: [["mc","Who goes to the Retiro with Lucía?",["Her brother and her dog","Tom","Her parents"],0],["mc","What does her father eat?",["Tortilla","Paella","Churros"],0],["tf","Pablo likes music.",true],["type","¿Qué hace Lucía por la tarde? (verb + noun)",["lee un libro","lee","leer un libro"]]] }
];
/* Unseen text for the reading unlock test */
const TEST_STORY = { title: "Un sábado en Madrid", text: [
  "Me llamo Daniel y soy de Valencia, pero ahora vivo en Madrid. Trabajo en una tienda en la Gran Vía.",
  "Los sábados no trabajo. Por la mañana voy al mercado de San Miguel con mi amiga Sara. Sara es de Londres y habla muy bien español.",
  "Comemos tapas: tortilla, jamón y queso. Sara quiere una cerveza, pero yo tengo sed y quiero agua.",
  "Por la tarde vamos en metro al parque del Retiro. Hay mucha gente. Me gusta mucho Madrid los sábados."],
  gloss: { "ahora":"now","mercado":"market","tapas":"small plates","jamón":"ham","queso":"cheese","por la mañana":"in the morning","por la tarde":"in the afternoon","gente":"people" },
  qs: [["mc","Where is Daniel from?",["Valencia","Madrid","London"],0],["mc","Where does he work?",["In a shop","In a bank","In a café"],0],["tf","Daniel works on Saturdays.",false],
    ["mc","Who is Sara?",["His friend from London","His sister","His boss"],0],["tf","Sara speaks Spanish well.",true],["mc","What does Daniel drink?",["Water","Beer","Coffee"],0],
    ["type","¿Dónde trabaja Daniel? (en una…)",["en una tienda","una tienda","tienda","en una tienda en la gran via","en la gran via"]],
    ["type","¿Qué quiere Sara?",["una cerveza","cerveza"]],["type","¿Cómo van al Retiro?",["en metro","metro"]],["type","¿De dónde es Sara?",["de londres","londres"]]] };

/* Real-life scripted conversations. Each step: npc line, then either choices or a typed reply checked by keywords */
const SCENES = [
  { id: "r1", unit: "u1", title: "Meet Carmen at Sol", setting: "You're waiting for a language-exchange partner under the Tío Pepe sign at Puerta del Sol.", who: "Carmen",
    steps: [
      { npc: "¡Hola! ¿Eres el chico del intercambio?", en: "Hi! Are you the guy from the language exchange?", choices: [["Sí, hola. Me llamo Rufus.",1,""],["Sí, estoy Rufus.",0,"Use 'me llamo' or 'soy' for your name, never 'estoy'."],["Adiós.",0,"That's goodbye!"]] },
      { npc: "Encantada. Yo soy Carmen. ¿De dónde eres?", en: "Nice to meet you. I'm Carmen. Where are you from?", type: { hint: "Say where you're from: Soy de…", keys: [["soy de"]], model: "Soy de Inglaterra." } },
      { npc: "¡Qué bien! ¿Hablas mucho español?", en: "Great! Do you speak a lot of Spanish?", choices: [["Hablo un poco.",1,""],["Hablas un poco.",0,"'Hablas' is 'you speak'. For 'I speak' use 'hablo'."],["Soy un poco.",0,"You need the verb hablar: hablo un poco."]] },
      { npc: "Pues muy bien. ¿Vamos a tomar un café?", en: "Well, very good. Shall we go for a coffee?", type: { hint: "Say yes, great, thanks…", keys: [["sí","si","vale","claro","vamos"]], model: "¡Sí, vale! Gracias." } }
    ] },
  { id: "r2", unit: "u2", title: "Order at a Malasaña café", setting: "It's 9 a.m. You sit at the bar. The waiter comes over.", who: "Camarero",
    steps: [
      { npc: "Buenos días. ¿Qué le pongo?", en: "Good morning. What can I get you?", type: { hint: "Order a drink: Quiero… / Un…, por favor", keys: [["quiero","un ","una ","me pone","por favor"],["café","té","zumo","agua","cerveza","chocolate"]], model: "Quiero un café con leche, por favor." } },
      { npc: "Muy bien. ¿Algo para comer?", en: "Very good. Anything to eat?", choices: [["Sí, una tostada con tomate.",1,""],["Sí, un tostada.",0,"'Tostada' is feminine: una tostada."],["Sí, tengo sed.",0,"'Tengo sed' means you're thirsty, not food."]] },
      { npc: "¿Para tomar aquí o para llevar?", en: "To have here or to take away?", type: { hint: "Say: para tomar aquí / para llevar", keys: [["aquí","aqui","llevar"]], model: "Para tomar aquí, gracias." } },
      { npc: "Aquí tiene. ¿Algo más?", en: "Here you are. Anything else?", choices: [["No, gracias. ¿Cuánto es?",1,""],["No, gracias. ¿Dónde es?",0,"For price ask '¿Cuánto es?'."],["Sí, la cuenta.",0,"Close, but answer first: No, gracias. ¿Cuánto es?"]] },
      { npc: "Son cuatro euros con veinte.", en: "That's four euros twenty.", type: { hint: "Thank him and say goodbye", keys: [["gracias","adiós","adios","hasta luego"]], model: "Gracias. ¡Hasta luego!" } }
    ] },
  { id: "r3", unit: "u3", title: "Find the Prado", setting: "You come out of the metro at Gran Vía. You need the Prado Museum.", who: "Señora",
    steps: [
      { npc: "¿Sí? ¿Le puedo ayudar?", en: "Yes? Can I help you?", type: { hint: "Excuse me, where is the Prado Museum?", keys: [["dónde","donde"],["prado","museo"]], model: "Perdón, ¿dónde está el Museo del Prado?" } },
      { npc: "Uy, está un poco lejos. ¿Va a pie o en metro?", en: "Oh, it's a bit far. Are you going on foot or by metro?", choices: [["En metro.",1,""],["Al metro.",0,"Transport takes 'en': en metro."],["Está en metro.",0,"Just answer the means: en metro."]] },
      { npc: "Coja la línea uno hasta Atocha. Después, todo recto y a la izquierda.", en: "Take line 1 to Atocha. Then straight on and to the left.", choices: [["Línea uno, Atocha, todo recto, izquierda. ¡Gracias!",1,""],["Línea dos, a la derecha. ¡Gracias!",0,"Listen again: línea uno and a la izquierda."],["No hay metro.",0,"There is a metro! Check the directions."]] },
      { npc: "De nada. ¡Que disfrute del museo!", en: "You're welcome. Enjoy the museum!", type: { hint: "Say thanks and goodbye", keys: [["gracias","adiós","adios","hasta luego"]], model: "¡Muchas gracias! Adiós." } }
    ] },
  { id: "r4", unit: "u4", title: "Weekend chat with Pablo", setting: "Carmen's brother Pablo asks about your weekend on a bench in the Retiro.", who: "Pablo",
    steps: [
      { npc: "¿Qué tal? ¿Trabajas el sábado?", en: "How's it going? Are you working on Saturday?", choices: [["No, el sábado no trabajo.",1,""],["No, el sábado no trabajas.",0,"'Trabajas' is you. For I: trabajo."],["No, en sábado no trabajo.",0,"Days take 'el', not 'en': el sábado."]] },
      { npc: "¿Y qué te gusta hacer el fin de semana?", en: "And what do you like doing at the weekend?", type: { hint: "Me gusta + verb (leer, comer, ir al parque…)", keys: [["me gusta","me gustan"]], model: "Me gusta leer y ir al parque." } },
      { npc: "¡A mí también! ¿Tienes hermanos?", en: "Me too! Do you have brothers and sisters?", type: { hint: "Tengo… / No tengo hermanos", keys: [["tengo"]], model: "Sí, tengo una hermana." } },
      { npc: "¿Y dónde vive tu familia?", en: "And where does your family live?", type: { hint: "Mi familia vive en…", keys: [["vive","viven"]], model: "Mi familia vive en Inglaterra." } }
    ] }
];

const WRITING = [
  { unit: "u1", title: "Introduce yourself", prompt: "Write 3 to 5 sentences: your name, where you're from, how you are, and what languages you speak.", need: ["me llamo / soy", "soy de…", "hablo…"], model: "Hola, me llamo Rufus. Soy de Inglaterra, pero ahora estoy en Madrid. Estoy muy bien. Hablo inglés y un poco de español." },
  { unit: "u2", title: "Order breakfast for two", prompt: "You're at a café with a friend. Write what you say to the waiter: greet, order two drinks and something to eat, and ask the price.", need: ["buenos días", "quiero / queremos", "¿cuánto es?"], model: "Buenos días. Queremos dos cafés con leche y una tostada con tomate, por favor. ¿Cuánto es?" },
  { unit: "u3", title: "Text a friend directions", prompt: "Your friend is at Sol. Text them how to get to your hotel: which metro line, where the hotel is, and what is near it.", need: ["coge / ve en metro", "está a la derecha / izquierda", "hay…"], model: "Hola Sara. Coge la línea uno hasta Atocha. El hotel está a la izquierda, cerca del Prado. Hay una farmacia al lado." },
  { unit: "u4", title: "My weekend", prompt: "Write 4 to 6 sentences about your family and what you like to do at the weekend.", need: ["tengo…", "me gusta / me gustan", "el sábado / el domingo"], model: "Tengo un hermano y una hermana. Mi hermana vive en Londres. El sábado no trabajo. Me gusta leer y me gustan los parques. El domingo como con mi familia." }
];

const LEVELS = {
  es: [
    { n: 1, city: "Madrid", cefr: "A1.1", theme: "Hello, Madrid: present tense, ser, estar", open: true },
    { n: 2, city: "Barcelona", cefr: "A1.2", theme: "Daily routine, reflexive verbs, the beach and markets" },
    { n: 3, city: "Sevilla", cefr: "A2.1", theme: "Tapas and fiestas, the preterite" },
    { n: 4, city: "Valencia", cefr: "A2.2", theme: "Trains and paella, imperfect vs preterite" },
    { n: 5, city: "País Vasco", cefr: "B1.1", theme: "Health and pintxos, future and conditional" },
    { n: 6, city: "Galicia", cefr: "B1.2", theme: "Renting a flat, present subjunctive" },
    { n: 7, city: "Canarias", cefr: "B2.1", theme: "Islands and opinions, past subjunctive" },
    { n: 8, city: "Salamanca", cefr: "B2.2", theme: "University city, si-clauses and debate" },
    { n: 9, city: "Latinoamérica", cefr: "B2+", theme: "Finale: Mexico City, Buenos Aires, Bogotá accents" }
  ],
  sv: [
    { n: 1, city: "Stockholm", cefr: "A1.1", theme: "Hej! en/ett, present tense, fika" },
    { n: 2, city: "Göteborg", cefr: "A1.2", theme: "Word order (V2), the harbour" },
    { n: 3, city: "Malmö", cefr: "A2.1", theme: "Past tense, Öresund bridge" },
    { n: 4, city: "Gotland", cefr: "A2.2", theme: "Midsommar, adjectives and plurals" },
    { n: 5, city: "Dalarna", cefr: "B1", theme: "Traditions, subordinate clauses (BIFF)" },
    { n: 6, city: "Lappland", cefr: "B2", theme: "Kiruna and allemansrätten, passive" }
  ]
};

return { UNITS, WORDS, PERSONS, PERSON_EN, VERBS, CONJ, GRAM, BUILD, TIPS, LISTEN, DIALOGUES, STORIES, TEST_STORY, SCENES, WRITING, LEVELS };
})();

/* Picture cues for the word tiles */
window.EMO = {"hola":"👋","adiós":"👋","buenos días":"🌅","buenas tardes":"🌇","buenas noches":"🌙","gracias":"🙏","por favor":"🙂","de nada":"😊","perdón":"🙇","me llamo":"🪪","¿cómo te llamas?":"❓","encantado":"🤝","¿qué tal?":"💬","bien":"👍","muy":"➕","el amigo":"🧑","la amiga":"👩","inglés":"🇬🇧","español":"🇪🇸","¿de dónde eres?":"🌍","soy de":"📍","hasta luego":"👋","el nombre":"🏷️","la ciudad":"🏙️",
"el café":"☕","el café con leche":"🥛","el té":"🍵","el agua":"💧","la cerveza":"🍺","el vino tinto":"🍷","el zumo de naranja":"🍊","la tostada":"🍞","el bocadillo":"🥖","la tortilla":"🍳","los churros":"🥨","la cuenta":"🧾","el camarero":"🤵","la mesa":"🪑","quiero":"🙋","¿cuánto es?":"💶","tengo hambre":"🍽️","tengo sed":"🥤","para llevar":"🛍️","uno":"1️⃣","dos":"2️⃣","tres":"3️⃣","cuatro":"4️⃣","cinco":"5️⃣","seis":"6️⃣","siete":"7️⃣","ocho":"8️⃣","nueve":"9️⃣","diez":"🔟","caliente":"🔥","frío":"🧊",
"la calle":"🛣️","la plaza":"⛲","el metro":"🚇","la estación":"🚉","la parada":"🚏","el billete":"🎫","el museo":"🖼️","el parque":"🌳","el hotel":"🏨","la tienda":"🏪","la farmacia":"💊","el banco":"🏦","a la derecha":"➡️","a la izquierda":"⬅️","todo recto":"⬆️","cerca":"🤏","lejos":"🔭","aquí":"👇","allí":"👉","¿dónde está?":"🧭","hay":"✅","el piso":"🏠","la línea":"〰️",
"la familia":"👨‍👩‍👧","la madre":"👩","el padre":"👨","el hermano":"👦","la hermana":"👧","el hijo":"👶","la hija":"👧","el perro":"🐕","me gusta":"❤️","me gustan":"💕","hablar":"🗣️","comer":"🍴","vivir":"🏡","trabajar":"💼","leer":"📖","el fútbol":"⚽","la música":"🎵","el fin de semana":"🎉","hoy":"📅","mañana":"⏭️","grande":"🐘","pequeño":"🐭","bonito":"🌸","el sábado":"🛍️","el domingo":"☀️"};

/* Photos from Wikimedia Commons, each under its own free licence */
window.PHOTOS = {
 hero: { src: "img/hero.jpg", t: "Puerta de Alcalá", by: "Diego Delso", lic: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Puerta_de_Alcal%C3%A1,_Madrid,_Espa%C3%B1a,_2024-06-16,_DD_04.jpg" },
 u1: { src: "img/sol.jpg", t: "Tío Pepe sign, Puerta del Sol", by: "Javier Pérez Montes", lic: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Tio_Pepe_-_Puerta_del_Sol_-_Madrid_01.jpg" },
 u2: { src: "img/churros.jpg", t: "Chocolate con churros, San Ginés", by: "Barcex", lic: "CC BY-SA 2.5", url: "https://commons.wikimedia.org/wiki/File:Chocolate_con_churros_-_San_Gin%C3%A9s_-_Madrid.jpg" },
 u3: { src: "img/granvia.jpg", t: "Edificio Metrópolis, Gran Vía", by: "Dirección General de Turismo, Comunidad de Madrid", lic: "CC BY 3.0 ES", url: "https://commons.wikimedia.org/wiki/File:Edificio_Metr%C3%B3polis_de_Madrid.jpg" },
 u4: { src: "img/retiro.jpg", t: "Palacio de Cristal, Retiro", by: "vpogarcia", lic: "CC BY-SA 2.0", url: "https://commons.wikimedia.org/wiki/File:Palacio_de_Cristal,_Retiro,_Madrid.jpg" },
 vocab: { src: "img/mercado.jpg", t: "Mercado de San Miguel", by: "Juan Antonio F. Segal", lic: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Mercado_de_San_Miguel_(Madrid)_04.jpg" },
 grammar: { src: "img/palacio.jpg", t: "Palacio Real", by: "Jose Luis Filpo Cabana", lic: "CC BY 3.0", url: "https://commons.wikimedia.org/wiki/File:Palacio_Real_de_Madrid._Fachada_principal.jpg" },
 listening: { src: "img/plazamayor.jpg", t: "Plaza Mayor", by: "Carlos Delgado", lic: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Plaza_Mayor_de_Madrid_-_01.jpg" },
 reading: { src: "img/prado.jpg", t: "Museo del Prado", by: "Emilio J. Rodríguez-Posada", lic: "CC BY-SA 2.0", url: "https://commons.wikimedia.org/wiki/File:Museo_del_Prado_2016_(25185969599).jpg" },
 writing: { src: "img/debod.jpg", t: "Templo de Debod", by: "jiuguangw (Flickr)", lic: "CC BY-SA 2.0", url: "https://commons.wikimedia.org/wiki/File:Templo_de_Debod_in_Madrid.jpg" },
 real: { src: "img/calamares.jpg", t: "Bocadillo de calamares and a caña", by: "Xemenendura", lic: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Bocadillo_de_calamares_22.jpg" },
 sign: { src: "img/sign.jpg", t: "Tiled street sign, Calle de la Paloma", by: "Luis García", lic: "CC BY-SA 3.0 ES", url: "https://commons.wikimedia.org/wiki/File:Calle_de_la_Paloma_(Madrid)_01.jpg" }
};

/* Level 2 preview: Barcelona (lessons still being written) */
window.BCN = {
  photos: {
    hero: { src: "img/bcn_sagrada.jpg", t: "Sagrada Família", by: "Bernard Gagnon", lic: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Sagrada_Familia_01.jpg" },
    b1: { src: "img/bcn_parkguell.jpg", t: "Park Güell", by: "Bernard Gagnon", lic: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Park_G%C3%BCell_02.jpg" },
    b2: { src: "img/bcn_boqueria.jpg", t: "Mercat de la Boqueria", by: "Tizianok", lic: "Public domain", url: "https://commons.wikimedia.org/wiki/File:Mercat_de_la_Boqueria.jpg" },
    b3: { src: "img/bcn_barceloneta.jpg", t: "Platja de la Barceloneta", by: "Nicholas Gemini", lic: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Platja_de_la_Barceloneta.jpg" },
    b4: { src: "img/bcn_casabatllo.jpg", t: "Casa Batlló at night", by: "ബിപിൻ", lic: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Casa_Batll%C3%B3_-_Barcelona.jpg" }
  },
  units: [
    { id: "b1", n: 1, name: "Park Güell", en: "My daily routine", focus: "Reflexive verbs: me levanto, me ducho; telling the time", line: "#2e9e4f",
      words: [["me levanto","I get up","⏰"],["me ducho","I shower","🚿"],["desayuno","I have breakfast","🥐"],["a las ocho","at eight o'clock","🕗"],["temprano","early","🌄"],["tarde","late","🌆"]] },
    { id: "b2", n: 2, name: "La Boqueria", en: "Market shopping", focus: "Quantities, prices, este / ese, ¿me pone…?", line: "#e8452c",
      words: [["la fruta","fruit","🍎"],["el jamón","ham","🍖"],["un kilo de","a kilo of","⚖️"],["¿me pone…?","can I have…?","🛒"],["barato","cheap","💸"],["caro","expensive","💎"]] },
    { id: "b3", n: 3, name: "Barceloneta", en: "Beach and weather", focus: "Hace calor, llueve, estar + -ando (present continuous)", line: "#1f8fd6",
      words: [["la playa","the beach","🏖️"],["el mar","the sea","🌊"],["hace calor","it's hot","☀️"],["llueve","it's raining","🌧️"],["estoy nadando","I'm swimming","🏊"],["el sol","the sun","🌞"]] },
    { id: "b4", n: 4, name: "Casa Batlló", en: "Plans and Gaudí", focus: "Ir a + infinitive, describing buildings, colours", line: "#7a3fb0",
      words: [["voy a visitar","I'm going to visit","🎟️"],["el edificio","the building","🏛️"],["azul","blue","🔵"],["verde","green","🟢"],["precioso","beautiful","✨"],["la entrada","the ticket / entrance","🚪"]] }
  ]
};

/* Everything in the app that is specific to this language and country */
window.COURSE.EMO = window.EMO;
window.COURSE.PHOTOS = window.PHOTOS;
window.COURSE.T = {
  id: "es", key: "espanol-madrid-v1", doc: "progress",
  logo: "Español · Madrid", lang: "Spanish", voice: "es-ES", city: "Madrid",
  plaque: ["Nivel 1 · Madrid", "A1.1 · Línea 1"], heroAlt: "Puerta de Alcalá, Madrid", flagLabel: "The seven stars of the Madrid flag",
  welcome: "¡Bienvenido a Madrid!", welcomeSub: "Your first stop on the Spanish line: four stations, six skills, one unlock test each.",
  line: "Línea 1: your stations", next: "Barcelona", preview: true, station: "Estación",
  skills: { vocab: "Vocabulario", grammar: "Gramática", listening: "Escuchar", reading: "Leer", writing: "Escribir", real: "La vida real" },
  realSub: "Conversations in Madrid",
  praise: ["¡Muy bien!", "¡Perfecto!", "¡Genial!", "¡Eso es!"], pass: "¡Aprobado! Test passed.", congrats: "¡Enhorabuena! Barcelona is unlocked.",
  chips: ["á", "é", "í", "ó", "ú", "ñ", "ü", "¿", "¡"], art: /^(el|la|los|las) /,
  gender: [[/^(el|los) /, "#1f4fa3", "el (masculine)"], [/^(la|las) /, "#c8102e", "la (feminine)"]], other: ["#f2a81d", "phrase or verb"],
  words: "Palabras", native: "Español", clear: "¡Muy claro!", bye: ["¡Hasta pronto!", "See you soon!"], excellent: "¡Excelente!",
  writeHere: "Escribe aquí…", chatPh: "Escribe en español…", heat: ["yo", "tú", "él", "nos.", "vos.", "ellos"], sample: "Hola, ¿qué tal?",
  conj: "Conjugate",
  voiceCredit: "Spanish audio recorded with the open-source Kokoro voice model (Apache 2.0).",
  chat: { name: "Carmen", btn: "Free chat with a madrileño", setting: "You're having a coffee with Carmen in Malasaña. Write in Spanish. She keeps it simple and corrects you gently.",
    persona: "You are Carmen, a friendly 28-year-old from Madrid chatting with an English-speaking learner at CEFR A1 level, in a café in Malasaña. Speak only simple present-tense Spanish (A1), short sentences, max 2 sentences per turn, and always end with an easy question. Topics: names, origin, food and drink, Madrid places, family, weekend. If the learner's last message has a Spanish mistake, give a short correction in English. Reply ONLY with JSON: {\"es\":\"your Spanish reply\",\"en\":\"English translation\",\"fix\":\"correction of their message in English with the corrected Spanish, or empty string if it was fine\"}" },
  teacher: "a kind but exact Spanish teacher marking a CEFR A1 learner (English speaker, learning Spain Spanish)",
  criteria: "verb conjugation, gender/agreement, word order, spelling and accents"
};
