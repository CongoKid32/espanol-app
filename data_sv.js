/* Swedish course content: Level 1, Stockholm (CEFR A1.1). Original material written for this app. */
window.COURSE_SV = (() => {
const UNITS = [
  { id: "u1", n: 1, name: "Gamla stan", en: "Hello, Stockholm", focus: "Greetings, introductions, vara, heta, komma", line: "#4ba946" },
  { id: "u2", n: 2, name: "Fika på Söder", en: "Coffee and buns", focus: "Café, numbers, en/ett, vilja, ha, dricka", line: "#e3242b" },
  { id: "u3", n: 3, name: "T-Centralen", en: "Getting around", focus: "Places, directions, word order (V2), åka, ta, ligga", line: "#0072bc" },
  { id: "u4", n: 4, name: "Djurgården", en: "Weekend on the island", focus: "Family, free time, gillar, -ar/-er/-r verbs", line: "#f2a81d" }
];

/* [swedish, english, unit, alternatives accepted when typing (| separated)] */
const W = [
  ["hej","hi / hello","u1","hejsan|tjena"],["hejdå","goodbye","u1","hej då|hej hej"],["god morgon","good morning","u1"],["god kväll","good evening","u1"],
  ["tack","thank you / thanks","u1"],["tack så mycket","thank you very much","u1"],["varsågod","here you go / you're welcome","u1","varsågoda|var så god"],["förlåt","sorry","u1"],
  ["ursäkta","excuse me","u1"],["jag heter","my name is","u1"],["vad heter du?","what's your name?","u1"],["trevligt att träffas","nice to meet you","u1"],
  ["hur mår du?","how are you?","u1"],["bra","good / fine","u1"],["jättebra","really good / great","u1"],["en vän","a friend","u1"],
  ["engelska","English (language)","u1"],["svenska","Swedish (language)","u1"],["var kommer du ifrån?","where are you from?","u1","var kommer du från?"],["jag kommer från","I'm from","u1"],
  ["vi ses","see you","u1"],["ja","yes","u1"],["nej","no","u1"],["en stad","a city / town","u1"],

  ["fika","coffee break (with something sweet)","u2"],["kaffe","coffee","u2"],["en kopp kaffe","a cup of coffee","u2"],["te","tea","u2"],
  ["vatten","water","u2"],["mjölk","milk","u2"],["en kanelbulle","a cinnamon bun","u2"],["en smörgås","a sandwich (open)","u2","en macka"],
  ["en kaka","a cake / biscuit","u2"],["ett glas","a glass","u2"],["notan","the bill","u2"],["jag vill ha","I'd like / I want","u2"],
  ["kan jag få…?","can I have…?","u2","kan jag få"],["hur mycket kostar det?","how much does it cost?","u2","vad kostar det?"],["jag är hungrig","I'm hungry","u2"],["jag är törstig","I'm thirsty","u2"],
  ["att ta med","to take away","u2","ta med"],["ett","one","u2","en"],["två","two","u2"],["tre","three","u2"],["fyra","four","u2"],["fem","five","u2"],
  ["sex","six","u2"],["sju","seven","u2"],["åtta","eight","u2"],["nio","nine","u2"],["tio","ten","u2"],["varm","hot / warm","u2","varmt"],
  ["kall","cold","u2","kallt"],["god","tasty / good","u2","gott"],

  ["en gata","a street","u3"],["ett torg","a square","u3"],["tunnelbanan","the underground / metro","u3","tunnelbana"],["en station","a station","u3"],
  ["en hållplats","a (bus or tram) stop","u3"],["en biljett","a ticket","u3"],["ett museum","a museum","u3"],["en park","a park","u3"],
  ["ett hotell","a hotel","u3"],["en affär","a shop","u3"],["ett apotek","a pharmacy / chemist's","u3"],["en bank","a bank","u3"],
  ["till höger","on / to the right","u3"],["till vänster","on / to the left","u3"],["rakt fram","straight on","u3"],["nära","near / close","u3"],
  ["långt bort","far away","u3"],["här","here","u3"],["där","there","u3"],["var ligger…?","where is…?","u3","var ligger"],
  ["det finns","there is / there are","u3"],["en lägenhet","a flat / apartment","u3"],["en båt","a boat","u3"],["en linje","a (metro) line","u3"],

  ["en familj","a family","u4"],["en mamma","a mum","u4"],["en pappa","a dad","u4"],["en bror","a brother","u4"],
  ["en syster","a sister","u4"],["en son","a son","u4"],["en dotter","a daughter","u4"],["en hund","a dog","u4"],
  ["jag gillar","I like","u4","jag tycker om"],["jag tycker om","I like (I'm fond of)","u4","jag gillar"],["prata","to speak / talk","u4"],["äta","to eat","u4"],
  ["bo","to live","u4"],["jobba","to work","u4","arbeta"],["läsa","to read","u4"],["fotboll","football","u4"],["musik","music","u4"],
  ["helgen","the weekend","u4","i helgen"],["idag","today","u4","i dag"],["imorgon","tomorrow","u4","i morgon"],["stor","big","u4","stort"],["liten","small","u4","litet"],
  ["fin","nice / pretty","u4","fint"],["lördag","Saturday","u4","på lördag"],["söndag","Sunday","u4","på söndag"]
];
const WORDS = W.map(([es, en, unit, alt]) => ({ id: "w:" + es, es, en, unit, alt: alt ? alt.split("|") : [] }));

/* Swedish verbs do not change with the person. What changes is the form: infinitive, present, imperative. */
const PERSONS = ["infinitive", "present", "command"];
const PERSON_EN = ["to …", "I / you / he / we / they …", "do it!"];
const VERBS = {
  vara:   { en: "to be", unit: "u1", f: ["vara","är","var"], irr: true },
  heta:   { en: "to be called", unit: "u1", f: ["heta","heter","—"] },
  komma:  { en: "to come", unit: "u1", f: ["komma","kommer","kom"] },
  vilja:  { en: "to want", unit: "u2", f: ["vilja","vill","—"], irr: true },
  ha:     { en: "to have", unit: "u2", f: ["ha","har","ha"] },
  dricka: { en: "to drink", unit: "u2", f: ["dricka","dricker","drick"] },
  åka:    { en: "to go (by transport), to travel", unit: "u3", f: ["åka","åker","åk"] },
  ta:     { en: "to take", unit: "u3", f: ["ta","tar","ta"] },
  ligga:  { en: "to lie, to be (located)", unit: "u3", f: ["ligga","ligger","ligg"] },
  prata:  { en: "to speak, to talk", unit: "u4", f: ["prata","pratar","prata"] },
  äta:    { en: "to eat", unit: "u4", f: ["äta","äter","ät"], irr: true },
  bo:     { en: "to live", unit: "u4", f: ["bo","bor","bo"] },
  jobba:  { en: "to work", unit: "u4", f: ["jobba","jobbar","jobba"] }
};

/* Verb forms inside sentences: [verb, form index, sentence with ___, English] */
const CONJ = [
  ["vara",1,"Jag ___ från Manchester.","I am from Manchester."],["vara",1,"___ du engelsk?","Are you English?"],
  ["vara",1,"Elsa ___ från Stockholm.","Elsa is from Stockholm."],["vara",1,"Vi ___ vänner.","We are friends."],
  ["vara",0,"Det är kul att ___ i Stockholm.","It's fun to be in Stockholm."],["vara",2,"___ inte ledsen!","Don't be sad!"],
  ["heta",1,"Hej, jag ___ Rufus.","Hi, my name is Rufus."],["heta",1,"Vad ___ du?","What's your name?"],
  ["heta",1,"Min vän ___ Oskar.","My friend is called Oskar."],["heta",0,"Vad ska hunden ___?","What will the dog be called?"],
  ["komma",1,"Var ___ du ifrån?","Where do you come from?"],["komma",1,"Jag ___ från England.","I come from England."],
  ["komma",1,"Båten ___ klockan tio.","The boat comes at ten o'clock."],["komma",0,"Vill du ___ på fika?","Do you want to come for fika?"],
  ["komma",2,"___ hit, Sixten!","Come here, Sixten!"],
  ["vilja",1,"Jag ___ ha en kopp kaffe.","I'd like a cup of coffee."],["vilja",1,"___ du ha en kanelbulle?","Would you like a cinnamon bun?"],
  ["vilja",1,"Vi ___ betala, tack.","We'd like to pay, please."],["vilja",1,"Oskar ___ inte ha mjölk.","Oskar doesn't want milk."],
  ["ha",1,"Jag ___ en bror.","I have a brother."],["ha",1,"___ du en penna?","Do you have a pen?"],
  ["ha",1,"Kaféet ___ ett ledigt bord.","The café has a free table."],["ha",0,"Jag vill ___ ett glas vatten.","I'd like a glass of water."],
  ["ha",2,"___ en bra dag!","Have a good day!"],
  ["dricka",1,"Jag ___ kaffe varje morgon.","I drink coffee every morning."],["dricka",1,"Elsa ___ te, inte kaffe.","Elsa drinks tea, not coffee."],
  ["dricka",0,"Vill du ___ något?","Do you want something to drink?"],["dricka",2,"___ vatten, det är varmt idag!","Drink water, it's hot today!"],
  ["åka",1,"Jag ___ tunnelbana till jobbet.","I take the underground to work."],["åka",1,"Vi ___ båt till Djurgården.","We're going by boat to Djurgården."],
  ["åka",0,"Jag vill ___ till Slussen.","I want to go to Slussen."],["åka",2,"___ till T-Centralen!","Go to T-Centralen!"],
  ["åka",1,"Idag ___ Elsa till Gamla stan.","Today Elsa is going to Gamla stan."],
  ["ta",2,"___ gröna linjen till Slussen.","Take the green line to Slussen."],["ta",1,"Jag ___ bussen hem.","I take the bus home."],
  ["ta",0,"Vill du ___ en kanelbulle till?","Do you want to take another cinnamon bun?"],["ta",1,"Det ___ tio minuter.","It takes ten minutes."],
  ["ligga",1,"Apoteket ___ till höger.","The pharmacy is on the right."],["ligga",1,"Var ___ Vasamuseet?","Where is the Vasa Museum?"],
  ["ligga",1,"Hotellet ___ nära stationen.","The hotel is near the station."],["ligga",0,"Hunden vill ___ i solen.","The dog wants to lie in the sun."],
  ["prata",1,"Jag ___ lite svenska.","I speak a little Swedish."],["prata",1,"___ du engelska?","Do you speak English?"],
  ["prata",0,"Jag vill ___ svenska med dig.","I want to speak Swedish with you."],["prata",2,"___ långsamt, tack!","Speak slowly, please!"],
  ["äta",1,"Vi ___ köttbullar på söndag.","We eat meatballs on Sunday."],["äta",1,"Vad ___ du till frukost?","What do you eat for breakfast?"],
  ["äta",0,"Vill du ___ lunch med mig?","Do you want to eat lunch with me?"],["äta",2,"___ en kanelbulle, den är god!","Eat a cinnamon bun, it's good!"],
  ["bo",1,"Jag ___ i London.","I live in London."],["bo",1,"Var ___ du?","Where do you live?"],
  ["bo",1,"Min syster ___ på Södermalm.","My sister lives on Södermalm."],["bo",0,"Jag vill ___ i Stockholm.","I want to live in Stockholm."],
  ["jobba",1,"Jag ___ på ett kafé.","I work at a café."],["jobba",1,"Pappa ___ inte på lördag.","Dad doesn't work on Saturday."],
  ["jobba",0,"Måste du ___ imorgon?","Do you have to work tomorrow?"],["jobba",1,"Elsa ___ på ett museum.","Elsa works at a museum."]
];

/* Choose the right word: [unit, sentence, options, correct index, why] */
const GRAM = [
  ["u1","Jag ___ Rufus.",["heter","heta"],0,"After jag, use the present form: heter. 'Heta' is the infinitive."],
  ["u1","Jag kommer ___ England.",["från","av"],0,"Origin uses 'från': jag kommer från England."],
  ["u1","De ___ från Göteborg.",["är","vara"],0,"Swedish verbs don't change with the person: jag är, du är, de är."],
  ["u1","Jag ___ trött.",["är inte","inte är"],0,"In a statement 'inte' comes after the verb: jag är inte trött."],
  ["u1","Hur ___ du?",["mår","är"],0,"'Hur mår du?' is the way to ask how someone is."],
  ["u1","Trevligt att ___!",["träffas","träffa"],0,"The fixed phrase is 'Trevligt att träffas!'."],
  ["u2","Jag vill ha ___ kanelbulle.",["en","ett"],0,"Kanelbulle is an en-word: en kanelbulle."],
  ["u2","Kan jag få ___ glas vatten?",["ett","en"],0,"Glas is an ett-word: ett glas."],
  ["u2","Jag vill ___ en kopp kaffe.",["ha","har"],0,"After vill, use the infinitive: vill ha."],
  ["u2","Vi vill ha två ___.",["kanelbullar","kanelbulle"],0,"The plural of en kanelbulle is kanelbullar."],
  ["u2","Vattnet är ___.",["kallt","kall"],0,"Vatten is an ett-word, so the adjective takes -t: kallt."],
  ["u2","Hur mycket ___ det?",["kostar","kosta"],0,"The present tense ends in -r: kostar."],
  ["u2","___ jag få notan, tack?",["Kan","Vill"],0,"'Kan jag få…?' (Can I have…?) is the polite way to ask."],
  ["u3","___ det ett apotek här?",["Finns","Ligger"],0,"'Finns det…?' asks whether there is one at all."],
  ["u3","Idag ___ till Djurgården.",["åker jag","jag åker"],0,"V2 rule: the verb is always second. After 'Idag' comes the verb, then jag."],
  ["u3","Vi åker ___ tunnelbanan.",["med","på"],0,"Transport takes 'med': med tunnelbanan, med båten."],
  ["u3","Var ligger ___?",["stationen","station"],0,"'The station' is stationen: 'the' is an ending in Swedish."],
  ["u3","Det är ett ___ hotell.",["stort","stor"],0,"Hotell is an ett-word, so the adjective takes -t: ett stort hotell."],
  ["u3","Museet ligger ___ höger.",["till","på"],0,"'On the right' is till höger."],
  ["u4","På lördag ___ köttbullar.",["äter vi","vi äter"],0,"V2: after 'På lördag' the verb comes next, then the subject."],
  ["u4","Jag ___ fotboll.",["gillar","gilla"],0,"Present tense: gillar."],
  ["u4","Jag tycker ___ musik.",["om","på"],0,"'Tycka om' means to like: jag tycker om musik."],
  ["u4","Pappa ___ på söndag.",["jobbar inte","inte jobbar"],0,"'Inte' comes after the verb in a statement."],
  ["u4","Vi har en ___ hund.",["liten","litet"],0,"Hund is an en-word: en liten hund (but ett litet hus)."],
  ["u4","De bor i ett ___ hus.",["fint","fin"],0,"Hus is an ett-word, so the adjective takes -t: ett fint hus."]
];

/* Build the sentence: [unit, English, tiles in order, distractors] */
const BUILD = [
  ["u1","My name is Rufus and I'm from England.",["Jag heter","Rufus","och","jag kommer","från England"],["är","av"]],
  ["u1","We are friends from Stockholm.",["Vi är","vänner","från","Stockholm"],["Vi heter","i"]],
  ["u1","Where are you from?",["Var","kommer","du","ifrån?"],["är","heter"]],
  ["u2","I'd like a cup of coffee, please.",["Jag vill ha","en kopp","kaffe,","tack"],["ett","har"]],
  ["u2","Can I have the bill, please?",["Kan","jag","få","notan,","tack?"],["vill","ha"]],
  ["u2","I'm not thirsty.",["Jag","är","inte","törstig"],["har","hungrig"]],
  ["u3","Today I'm going to Gamla stan.",["Idag","åker jag","till","Gamla stan"],["jag åker","på"]],
  ["u3","The pharmacy is on the left.",["Apoteket","ligger","till","vänster"],["finns","höger"]],
  ["u3","Is there a bank nearby?",["Finns","det","en bank","i närheten?"],["Ligger","ett"]],
  ["u4","On Sunday we eat with my parents.",["På söndag","äter vi","med","mina föräldrar"],["vi äter","min"]],
  ["u4","Tomorrow I'm taking the boat to Djurgården.",["Imorgon","tar jag","båten","till Djurgården"],["jag tar","en båt"]],
  ["u4","I like music but not football.",["Jag gillar","musik","men","inte","fotboll"],["gilla","och"]]
];

const TIPS = [
  { unit: "u1", title: "Verbs don't change with the person", body: "Good news: a Swedish verb has one present form for everyone. <b>jag är, du är, hon är, vi är, de är</b>. Most present forms end in <b>-r</b>.", table: "vara", ex: ["Jag är från England.", "Vi är vänner."] },
  { unit: "u1", title: "Saying your name", body: "Swedish says <b>jag heter</b> (I am called). Ask <b>Vad heter du?</b> To say where you're from, use <b>jag kommer från</b>.", table: "heta", ex: ["Vad heter du? Jag heter Elsa.", "Jag kommer från England."] },
  { unit: "u1", title: "Inte: saying not", body: "<b>Inte</b> (not) comes straight after the verb: <b>Jag är inte trött.</b> <b>Hon pratar inte svenska.</b>", ex: ["Jag är inte från Stockholm.", "Oskar pratar inte engelska."] },
  { unit: "u2", title: "En or ett?", body: "Every noun is an <b>en-word</b> (about three in four) or an <b>ett-word</b>. There's no reliable rule, so learn the little word with the noun: <b>en kanelbulle, ett glas</b>. In the word tiles, en-words are blue and ett-words are yellow.", ex: ["en kopp kaffe", "ett glas vatten"] },
  { unit: "u2", title: "Vill + infinitive", body: "<b>Vill</b> (want) is followed by the infinitive with no 'att': <b>Jag vill ha…</b> (I'd like…), <b>Vi vill betala</b> (We'd like to pay). <b>Kan jag få…?</b> is the polite way to order.", table: "vilja", ex: ["Jag vill ha en kanelbulle, tack.", "Kan jag få notan?"] },
  { unit: "u2", title: "Ha and fika", body: "<b>Ha</b> (to have) is regular: <b>har</b> in the present. <b>Fika</b> is a noun and a verb: <b>Ska vi fika?</b> means 'Shall we have a coffee and a bun?'", table: "ha", ex: ["Har du tid att fika?", "Jag har en bror."] },
  { unit: "u3", title: "The verb comes second (V2)", body: "In a Swedish statement the verb is always the <b>second</b> element. If you start with a time or a place, the subject moves after the verb: <b>Idag åker jag…</b>, never <i>Idag jag åker</i>.", ex: ["Jag åker till Slussen idag.", "Idag åker jag till Slussen."] },
  { unit: "u3", title: "'The' is an ending", body: "Swedish puts 'the' on the end of the noun: <b>en station → stationen</b>, <b>ett torg → torget</b>, <b>ett museum → museet</b>.", ex: ["Stationen ligger där.", "Museet ligger till höger."] },
  { unit: "u3", title: "Ligger or finns?", body: "<b>Var ligger…?</b> asks where a place is. <b>Finns det…?</b> asks whether there is one at all.", table: "ligga", ex: ["Var ligger stationen?", "Finns det ett apotek här?"] },
  { unit: "u3", title: "Directions: the command form", body: "To give directions, use the command form. It is usually the infinitive without its last <b>-a</b>: <b>åka → åk</b>. Short verbs stay the same: <b>ta → ta</b>, <b>gå → gå</b>.", table: "åka", ex: ["Ta gröna linjen.", "Åk till T-Centralen."] },
  { unit: "u4", title: "Present tense endings", body: "Most verbs end in <b>-ar</b> (prata → pratar), <b>-er</b> (äta → äter) or just <b>-r</b> (bo → bor).", table: "prata", ex: ["Jag pratar, äter och bor i Stockholm."] },
  { unit: "u4", title: "Gillar and tycker om", body: "Both mean 'like'. <b>Jag gillar fotboll</b> = <b>Jag tycker om fotboll</b>. Don't forget the <b>om</b>!", ex: ["Jag gillar musik.", "Jag tycker om att läsa."] },
  { unit: "u4", title: "Adjectives with ett-words", body: "Adjectives add <b>-t</b> after an ett-word: <b>en stor park, ett stort hus</b>. <b>Liten</b> becomes <b>litet</b>.", ex: ["en fin dag", "ett fint hus"] }
];

/* Listening sentences: [unit, swedish, english] */
const LISTEN = [
  ["u1","Hej, jag heter Elsa.","Hi, my name is Elsa."],["u1","Jag kommer från Stockholm, och du?","I'm from Stockholm, and you?"],
  ["u1","Trevligt att träffas!","Nice to meet you!"],["u1","God morgon, hur mår du?","Good morning, how are you?"],
  ["u1","Min vän är engelsk.","My friend is English."],["u1","Hejdå, vi ses imorgon!","Bye, see you tomorrow!"],
  ["u2","En kopp kaffe, tack.","A cup of coffee, please."],["u2","Jag vill ha en kanelbulle.","I'd like a cinnamon bun."],
  ["u2","Hur mycket kostar det?","How much does it cost?"],["u2","Det blir sextio kronor.","That'll be sixty kronor."],
  ["u2","Kan jag få notan?","Can I have the bill?"],["u2","Jag är törstig. Ett glas vatten, tack.","I'm thirsty. A glass of water, please."],
  ["u3","Ursäkta, var ligger stationen?","Excuse me, where is the station?"],["u3","Gå rakt fram och sedan till vänster.","Go straight on and then left."],
  ["u3","Ta gröna linjen till Slussen.","Take the green line to Slussen."],["u3","Museet ligger nära här.","The museum is near here."],
  ["u3","Finns det ett apotek här?","Is there a pharmacy here?"],["u3","Idag åker vi båt till Djurgården.","Today we're going by boat to Djurgården."],
  ["u4","Jag har en bror och en syster.","I have a brother and a sister."],["u4","Min mamma bor i Göteborg.","My mum lives in Gothenburg."],
  ["u4","Jag gillar fotboll och musik.","I like football and music."],["u4","På söndag äter vi köttbullar.","On Sunday we eat meatballs."],
  ["u4","Vad gör du i helgen?","What are you doing at the weekend?"],["u4","Hunden heter Sixten.","The dog is called Sixten."]
];

const DIALOGUES = [
  { unit: "u1", title: "Meeting in Gamla stan", lines: [
    ["A","Hej! Vad heter du?"],["B","Jag heter Elsa. Och du?"],["A","Jag heter Tom. Jag kommer från Liverpool."],
    ["B","Trevligt att träffas, Tom! Jag kommer från Stockholm."],["A","Hur mår du?"],["B","Jättebra, tack!"]],
    qs: [["Where is Tom from?",["Liverpool","Stockholm","London"],0],["How is Elsa?",["Really good","Tired","Not great"],0],["Who is from Stockholm?",["Elsa","Tom","Both"],0]] },
  { unit: "u2", title: "Fika order", lines: [
    ["A","Hej! Vad vill du ha?"],["B","En kopp kaffe och en kanelbulle, tack."],["A","Vill du ha mjölk i kaffet?"],
    ["B","Nej tack. Och ett glas vatten."],["A","Varsågod. Det blir sextio kronor."],["B","Kan jag betala med kort?"],["A","Ja, absolut."]],
    qs: [["What does the customer eat?",["A cinnamon bun","A sandwich","A cake"],0],["Does the customer want milk?",["No","Yes","Only a little"],0],["How much is it?",["60 kronor","16 kronor","600 kronor"],0]] },
  { unit: "u3", title: "Lost at T-Centralen", lines: [
    ["A","Ursäkta, var ligger Vasamuseet?"],["B","Det ligger på Djurgården. Det är lite långt bort."],["A","Kan jag ta tunnelbanan?"],
    ["B","Ta gröna linjen till Slussen. Sedan åker du båt."],["A","Tack så mycket!"],["B","Varsågod!"]],
    qs: [["What are they looking for?",["The Vasa Museum","A pharmacy","A hotel"],0],["Which line?",["The green line","The red line","The blue line"],0],["How do they travel after Slussen?",["By boat","On foot","By bus"],0]] },
  { unit: "u4", title: "Plans for Sunday", lines: [
    ["A","Vad gör du på söndag?"],["B","Jag åker till Skansen med min syster och hunden."],["A","Vad kul! Gillar du Skansen?"],
    ["B","Ja, jättemycket. Sedan äter vi middag hos mina föräldrar."],["A","Jag jobbar på söndag. Tyvärr!"]],
    qs: [["Who goes to Skansen?",["Her, her sister and the dog","Her and her brother","Her parents"],0],["What happens afterwards?",["Dinner with her parents","Work","A football match"],0],["What does the other person do on Sunday?",["Works","Goes to Skansen too","Sleeps"],0]] }
];

/* Reading: original graded stories and real-style texts set in Stockholm */
const STORIES = [
  { id: "s1", unit: "u1", title: "Hej, jag heter Elsa", kind: "Story",
    text: ["Hej! Jag heter Elsa och jag kommer från Stockholm. Jag bor i en liten lägenhet i Gamla stan.",
      "Jag har en engelsk vän. Han heter Tom och kommer från Liverpool. Tom pratar lite svenska.",
      "Varje morgon dricker Tom och jag kaffe på Stortorget. Tom säger: ”God morgon, Elsa! Hur mår du?” Jag säger: ”Jättebra, tack!”",
      "Tom vill bo i Stockholm. Han tycker mycket om staden."],
    gloss: { "liten":"small","lägenhet":"flat","vän":"friend","engelsk":"English","han":"he","lite":"a little","varje":"every","morgon":"morning","dricker":"drink","säger":"say / says","bor":"live","vill":"wants","tycker":"thinks (tycker om = likes)","mycket":"a lot","om":"about (tycker om = likes)","staden":"the city","och":"and","har":"have" },
    qs: [["mc","Where is Elsa from?",["Stockholm","Liverpool","London"],0],["mc","Where is her flat?",["In Gamla stan","On Djurgården","In Liverpool"],0],["tf","Tom speaks a lot of Swedish.",false],["type","Vad heter Elsas vän?",["tom","han heter tom"]]] },
  { id: "s2", unit: "u2", title: "Meny: Kafé Kanelen", kind: "Real-style text",
    text: ["Kafé Kanelen. Götgatan 12, Södermalm. Öppet varje dag.",
      "Kaffe 35 kronor, påtår gratis! Te 30 kronor. Varm choklad 40 kronor.",
      "Kanelbulle 35 kronor. Kardemummabulle 38 kronor. Prinsesstårta 55 kronor.",
      "Smörgås med ost 65 kronor. Räksmörgås 125 kronor.",
      "Fikaerbjudande: kaffe och kanelbulle, 60 kronor.",
      "Vi tar kort och Swish. Vi tar inte kontanter."],
    gloss: { "öppet":"open","varje dag":"every day","påtår":"a free second cup","gratis":"free","varm choklad":"hot chocolate","kardemummabulle":"cardamom bun","prinsesstårta":"princess cake (green marzipan)","smörgås":"open sandwich","ost":"cheese","räksmörgås":"prawn sandwich","fikaerbjudande":"fika deal","kort":"card","kontanter":"cash","tar":"take","med":"with","kronor":"Swedish crowns (money)" },
    qs: [["mc","How much is a coffee and a cinnamon bun together?",["60 kronor","70 kronor","35 kronor"],0],["mc","Which street is the café on?",["Götgatan","Drottninggatan","Stortorget"],0],["tf","You can pay with cash.",false],["tf","Your second cup of coffee is free.",true],["type","Vad kostar en prinsesstårta?",["55","55 kronor","55 kr","femtiofem","femtiofem kronor"]]] },
  { id: "s3", unit: "u3", title: "Tom och tunnelbanan", kind: "Story",
    text: ["Tom bor på ett hotell nära T-Centralen. Idag vill han åka till Vasamuseet.",
      "Han går till stationen och köper en biljett. Han tar gröna linjen till Slussen.",
      "På Slussen frågar han en kvinna: ”Ursäkta, var ligger båten till Djurgården?” Kvinnan svarar: ”Gå rakt fram och sedan till vänster.”",
      "Båten är liten men fin. Tio minuter senare är Tom på Djurgården. Museet ligger nära, till höger."],
    gloss: { "hotell":"hotel","idag":"today","går":"walks","köper":"buys","biljett":"ticket","frågar":"asks","kvinna":"woman","kvinnan":"the woman","svarar":"answers","rakt fram":"straight on","sedan":"then","vänster":"left","båten":"the boat","men":"but","senare":"later","höger":"right","nära":"near","museet":"the museum" },
    qs: [["mc","Where does Tom want to go?",["The Vasa Museum","Gamla stan","Skansen"],0],["mc","Which line does he take?",["The green line","The red line","The blue line"],0],["tf","The museum is on the left.",false],["type","Var bor Tom? (på ett …)",["på ett hotell","ett hotell","hotell","på ett hotell nära t-centralen"]]] },
  { id: "s4", unit: "u4", title: "En söndag på Djurgården", kind: "Story",
    text: ["Det är söndag. Elsa och hennes familj åker båt till Djurgården.",
      "Elsas pappa gillar Skansen och djuren där. Hennes mamma tycker om att gå i parken. Hennes lillebror Max vill bara äta glass.",
      "Hunden Sixten springer och leker. Han är liten men snabb.",
      "Klockan ett äter de köttbullar med potatis på en restaurang. ”Mmm, jättegott!” säger Max. Det är en fin dag."],
    gloss: { "hennes":"her","djuren":"the animals","där":"there","att gå":"to walk","parken":"the park","lillebror":"little brother","bara":"only","glass":"ice cream","springer":"runs","leker":"plays","snabb":"fast","klockan ett":"at one o'clock","köttbullar":"meatballs","potatis":"potatoes","restaurang":"restaurant","jättegott":"really tasty","de":"they" },
    qs: [["mc","How do they get to Djurgården?",["By boat","By underground","On foot"],0],["mc","What does Max want?",["Ice cream","Meatballs","To see the animals"],0],["tf","Sixten is big and slow.",false],["type","Vad äter familjen klockan ett?",["köttbullar","köttbullar med potatis","de äter köttbullar","de äter köttbullar med potatis"]]] }
];

const TEST_STORY = { title: "En lördag i Stockholm", text: [
  "Hej! Jag heter Daniel och jag kommer från Göteborg. Nu bor och jobbar jag i Stockholm, på ett hotell på Drottninggatan.",
  "På lördag jobbar jag inte. På morgonen dricker jag kaffe och läser i en park. Sedan åker jag tunnelbana till Östermalm.",
  "Där finns Östermalms saluhall. Det är en gammal och vacker saluhall med ost, fisk och bröd. Jag köper alltid en räksmörgås.",
  "På kvällen träffar jag min vän Sara. Hon kommer från London och pratar svenska jättebra. Vi äter middag och pratar om helgen."],
  gloss: { "nu":"now","morgonen":"the morning","läser":"read","sedan":"then","där":"there","saluhall":"food hall","gammal":"old","vacker":"beautiful","ost":"cheese","fisk":"fish","bröd":"bread","köper":"buy","alltid":"always","räksmörgås":"prawn sandwich","kvällen":"the evening","träffar":"meet","middag":"dinner","om":"about","helgen":"the weekend" },
  qs: [["mc","Where is Daniel from?",["Göteborg","Stockholm","London"],0],["mc","Where does Daniel work?",["At a hotel","At a café","At a museum"],0],["tf","Daniel works on Saturdays.",false],
    ["mc","What does he do in the morning?",["Drinks coffee and reads in a park","Goes to work","Plays football"],0],["mc","How does he get to Östermalm?",["By underground","By boat","By bus"],0],["tf","The food hall is new.",false],
    ["type","Vad köper Daniel alltid?",["en räksmörgås","räksmörgås","han köper en räksmörgås"]],
    ["type","Var kommer Sara ifrån?",["london","från london","hon kommer från london"]],
    ["type","Vem träffar Daniel på kvällen?",["sara","han träffar sara","sin vän sara","hans vän sara","min vän sara","en vän"]],
    ["type","Vilken gata ligger hotellet på?",["drottninggatan","på drottninggatan"]]] };

/* Real-life scripted conversations. Each step: npc line, then either choices or a typed reply checked by keywords */
const SCENES = [
  { id: "r1", unit: "u1", title: "Meet Elsa on Stortorget", setting: "You're meeting a language-exchange partner by the old well on Stortorget in Gamla stan.", who: "Elsa",
    steps: [
      { npc: "Hej! Är du killen från språkcaféet?", en: "Hi! Are you the guy from the language café?", choices: [["Ja, hej! Jag heter Rufus.",1,""],["Ja, jag är heter Rufus.",0,"Say 'jag heter Rufus' or 'jag är Rufus', not both."],["Hejdå!",0,"That's goodbye!"]] },
      { npc: "Trevligt att träffas! Jag heter Elsa. Var kommer du ifrån?", en: "Nice to meet you! I'm Elsa. Where are you from?", type: { hint: "Say where you're from: Jag kommer från…", keys: [["från"]], model: "Jag kommer från England." } },
      { npc: "Vad kul! Pratar du mycket svenska?", en: "How fun! Do you speak a lot of Swedish?", choices: [["Jag pratar lite svenska.",1,""],["Jag inte pratar svenska.",0,"'Inte' goes after the verb: jag pratar inte."],["Du pratar lite.",0,"'Du' means you. Start with 'jag' for I."]] },
      { npc: "Bra! Ska vi ta en fika?", en: "Great! Shall we go for a fika?", type: { hint: "Say yes, gladly, thanks…", keys: [["ja","gärna","absolut","okej","visst","kul"]], model: "Ja, gärna! Tack." } }
    ] },
  { id: "r2", unit: "u2", title: "Fika on Söder", setting: "It's three o'clock at a café on Götgatan. You're at the counter.", who: "Barista",
    steps: [
      { npc: "Hej! Vad vill du ha?", en: "Hi! What would you like?", type: { hint: "Order a drink: Jag vill ha… / En…, tack", keys: [["vill ha","kan jag få","en ","ett ","tack"],["kaffe","te","choklad","vatten","mjölk"]], model: "Jag vill ha en kopp kaffe, tack." } },
      { npc: "Något att äta?", en: "Anything to eat?", choices: [["Ja, en kanelbulle, tack.",1,""],["Ja, ett kanelbulle, tack.",0,"Kanelbulle is an en-word: en kanelbulle."],["Ja, jag är törstig.",0,"Törstig means thirsty. Hungry is hungrig."]] },
      { npc: "Äta här eller ta med?", en: "Eat in or take away?", choices: [["Här, tack.",1,""],["Ta med, tack.",1,""],["Jag heter här.",0,"'Jag heter' is for your name."]] },
      { npc: "Det blir sextio kronor. Kort eller Swish?", en: "That'll be sixty kronor. Card or Swish?", type: { hint: "Say card, please: Kort, tack", keys: [["kort","swish"]], model: "Kort, tack." } },
      { npc: "Varsågod! Påtår är gratis.", en: "Here you go! Refills are free.", type: { hint: "Say thank you very much", keys: [["tack"]], model: "Tack så mycket!" } }
    ] },
  { id: "r3", unit: "u3", title: "Find the Vasa Museum", setting: "You come up from the underground at T-Centralen and stop someone to ask the way.", who: "Stockholmare",
    steps: [
      { npc: "Hej, kan jag hjälpa dig?", en: "Hi, can I help you?", type: { hint: "Ask where the Vasa Museum is: Var ligger…?", keys: [["var ligger","var är","var finns"],["vasa"]], model: "Ja, tack. Var ligger Vasamuseet?" } },
      { npc: "Det ligger på Djurgården. Ta gröna linjen till Slussen.", en: "It's on Djurgården. Take the green line to Slussen.", choices: [["Gröna linjen till Slussen. Tack!",1,""],["Röda linjen till Slussen?",0,"Listen again: gröna means green."],["Jag bor på Djurgården.",0,"That means 'I live on Djurgården'."]] },
      { npc: "Sedan tar du båten. Det tar tio minuter.", en: "Then you take the boat. It takes ten minutes.", choices: [["Båten. Okej, tio minuter.",1,""],["Bussen? Två minuter?",0,"Båten is the boat and tio is ten."],["Jag vill ha en båt.",0,"You don't want to buy a boat!"]] },
      { npc: "Något mer?", en: "Anything else?", type: { hint: "Ask if there's a pharmacy here: Finns det…?", keys: [["finns det","var ligger","var finns"],["apotek"]], model: "Finns det ett apotek här?" } },
      { npc: "Ja, apoteket ligger där, till höger.", en: "Yes, the pharmacy is there, on the right.", choices: [["Till höger. Tack så mycket!",1,""],["Till vänster. Tack!",0,"Höger is right, vänster is left."],["Rakt fram?",0,"Listen again: till höger."]] }
    ] },
  { id: "r4", unit: "u4", title: "Weekend chat at Skansen", setting: "You're in the queue for coffee at Skansen. Oskar, a friendly local, starts chatting.", who: "Oskar",
    steps: [
      { npc: "Hej! Är du här med din familj?", en: "Hi! Are you here with your family?", choices: [["Nej, jag är här med en vän.",1,""],["Nej, jag har här med en vän.",0,"Use 'är' (am) here, not 'har' (have)."],["Ja, jag heter familj.",0,"'Jag heter' is for names."]] },
      { npc: "Har du syskon?", en: "Do you have any brothers or sisters?", type: { hint: "Jag har en bror / en syster… (or: Nej, jag har inga syskon)", keys: [["har","nej"],["bror","syster","inga","inte"]], model: "Jag har en bror och en syster." } },
      { npc: "Vad gillar du att göra i helgen?", en: "What do you like doing at the weekend?", type: { hint: "Jag gillar… / Jag tycker om…", keys: [["gillar","tycker om"]], model: "Jag gillar fotboll och musik." } },
      { npc: "Kul! Jag jobbar här på Skansen. Vill du se djuren?", en: "Fun! I work here at Skansen. Do you want to see the animals?", choices: [["Ja, gärna!",1,""],["Ja, jag jobbar djuren.",0,"Just say 'Ja, gärna!' (Yes, I'd love to)."],["Jag är djuren.",0,"That means 'I am the animals'!"]] }
    ] }
];

const WRITING = [
  { unit: "u1", title: "Introduce yourself", prompt: "Write 3 to 5 sentences: your name, where you're from, how you are, and what languages you speak.", need: ["jag heter…", "jag kommer från…", "jag pratar…"], model: "Hej! Jag heter Rufus. Jag kommer från England, men nu är jag i Stockholm. Jag mår jättebra. Jag pratar engelska och lite svenska." },
  { unit: "u2", title: "Order fika for two", prompt: "You're at a café with a friend. Write what you say: greet, order two drinks and something to eat, and ask the price.", need: ["hej", "vi vill ha / kan vi få", "hur mycket kostar det?"], model: "Hej! Vi vill ha två koppar kaffe och två kanelbullar, tack. Kan vi få ett glas vatten också? Hur mycket kostar det?" },
  { unit: "u3", title: "Text a friend directions", prompt: "Your friend is at T-Centralen. Text them how to get to your hotel: which line, where the hotel is, and what is near it.", need: ["ta … linjen", "ligger till höger / vänster", "det finns…"], model: "Hej Sara! Ta gröna linjen till Slussen. Gå rakt fram. Hotellet ligger till vänster. Det finns ett kafé och ett apotek nära hotellet." },
  { unit: "u4", title: "My weekend", prompt: "Write 4 to 6 sentences about your family and what you like to do at the weekend.", need: ["jag har…", "jag gillar / tycker om", "på lördag / på söndag"], model: "Jag har en bror och en syster. Min syster bor i London. På lördag jobbar jag inte. Jag gillar fotboll och musik. På söndag äter vi middag hos mina föräldrar." }
];

const EMO = {"hej":"👋","hejdå":"👋","god morgon":"🌅","god kväll":"🌙","tack":"🙏","tack så mycket":"💐","varsågod":"🤲","förlåt":"🙇","ursäkta":"✋","jag heter":"🪪","vad heter du?":"❓","trevligt att träffas":"🤝","hur mår du?":"💬","bra":"👍","jättebra":"🤩","en vän":"🧑‍🤝‍🧑","engelska":"🇬🇧","svenska":"🇸🇪","var kommer du ifrån?":"🌍","jag kommer från":"📍","vi ses":"👀","ja":"✅","nej":"❌","en stad":"🏙️",
"fika":"🥮","kaffe":"☕","en kopp kaffe":"☕","te":"🍵","vatten":"💧","mjölk":"🥛","en kanelbulle":"🌀","en smörgås":"🥪","en kaka":"🍪","ett glas":"🥛","notan":"🧾","jag vill ha":"🙋","kan jag få…?":"🙏","hur mycket kostar det?":"💰","jag är hungrig":"😋","jag är törstig":"🥤","att ta med":"🛍️","ett":"1️⃣","två":"2️⃣","tre":"3️⃣","fyra":"4️⃣","fem":"5️⃣","sex":"6️⃣","sju":"7️⃣","åtta":"8️⃣","nio":"9️⃣","tio":"🔟","varm":"🔥","kall":"🧊","god":"😋",
"en gata":"🛣️","ett torg":"⛲","tunnelbanan":"🚇","en station":"🚉","en hållplats":"🚏","en biljett":"🎫","ett museum":"🏛️","en park":"🌳","ett hotell":"🏨","en affär":"🛒","ett apotek":"💊","en bank":"🏦","till höger":"👉","till vänster":"👈","rakt fram":"⬆️","nära":"📌","långt bort":"🔭","här":"📍","där":"👆","var ligger…?":"🗺️","det finns":"✨","en lägenhet":"🏢","en båt":"⛴️","en linje":"〰️",
"en familj":"👨‍👩‍👧","en mamma":"👩","en pappa":"👨","en bror":"👦","en syster":"👧","en son":"👶","en dotter":"👧","en hund":"🐕","jag gillar":"❤️","jag tycker om":"😍","prata":"🗣️","äta":"🍽️","bo":"🏠","jobba":"💼","läsa":"📖","fotboll":"⚽","musik":"🎵","helgen":"🎉","idag":"📅","imorgon":"➡️","stor":"🐘","liten":"🐭","fin":"🌸","lördag":"🛍️","söndag":"🛶"};

const PHOTOS = {
  hero: { src: "img/sv_hero.jpg", t: "Riddarholmen from Stadshuset", by: "CEphoto, Uwe Aranas", lic: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Stockholm_Sweden_Riddarholmen-01.jpg" },
  u1: { src: "img/sv_gamlastan.jpg", t: "Stortorget, Gamla stan", by: "Simo Räsänen (Ximonic)", lic: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Stortorget_in_Gamla_Stan,_Stockholm,_Sweden,_2022_December.jpg" },
  u2: { src: "img/sv_fika.jpg", t: "Kanelbulle", by: "optische_taeuschung (Flickr)", lic: "CC BY-SA 2.0", url: "https://commons.wikimedia.org/wiki/File:Kanelbulle_in_Stockholm.jpg" },
  u3: { src: "img/sv_tcentralen.jpg", t: "T-Centralen", by: "Ingolf (Flickr)", lic: "CC BY-SA 2.0", url: "https://commons.wikimedia.org/wiki/File:Stockholm_-_Tunnelbana_-_T-Centralen_(11106155933).jpg" },
  u4: { src: "img/sv_skansen.jpg", t: "Wooden houses at Skansen", by: "Albert Jankowski", lic: "Public domain", url: "https://commons.wikimedia.org/wiki/File:Sweden._Stockholm._Djurg%C3%A5rden._Skansen_011.JPG" },
  vocab: { src: "img/sv_saluhall.jpg", t: "Östermalms saluhall", by: "Sharon Hahn Darlin (Flickr)", lic: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:%C3%96stermalms_Saluhall,_Stockholm,_Sweden_(13735623615).jpg" },
  grammar: { src: "img/sv_slottet.jpg", t: "Kungliga slottet", by: "Julian Herzog", lic: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Kungliga_slottet_The_Royal_Palace_Stockholm_2016_01.jpg" },
  listening: { src: "img/sv_stadshuset.jpg", t: "Stadshuset (City Hall)", by: "Arild Vågen", lic: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Stockholm_city_hall_June_2013.jpg" },
  reading: { src: "img/sv_bibliotek.jpg", t: "Stockholms stadsbibliotek", by: "Marcus Hansson (Flickr)", lic: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Interior_view_of_Stockholm_Public_Library.jpg" },
  writing: { src: "img/sv_vasa.jpg", t: "The Vasa ship, Vasamuseet", by: "Heineken85", lic: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Vasa_stockholm.JPG" },
  real: { src: "img/sv_prinsess.jpg", t: "Prinsesstårta", by: "Neko-chan", lic: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Princess_cake_with_flower_(cropped).jpg" },
  sign: { src: "img/sv_dalahast.jpg", t: "Dalahäst at Skansen", by: "W. Signesdottir H.", lic: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Dalah%C3%A4st_p%C3%A5_Skansen_i_Stockholm.jpg" }
};

/* Everything in the app that is specific to this language and country */
const T = {
  id: "sv", key: "svenska-stockholm-v1", doc: "progress-sv",
  logo: "Svenska · Stockholm", homeTab: "T-bana", lang: "Swedish", voice: "sv-SE", city: "Stockholm",
  plaque: ["Nivå 1 · Stockholm", "A1.1 · Gröna linjen"], heroAlt: "Riddarholmen, Stockholm", flagLabel: "Swedish flag colours",
  welcome: "Välkommen till Stockholm!", welcomeSub: "Your first stop on the Swedish line: four stations, six skills, one unlock test each.",
  line: "Gröna linjen: your stations", next: "Göteborg", preview: false, station: "Station",
  skills: { vocab: "Ordförråd", grammar: "Grammatik", listening: "Lyssna", reading: "Läsa", writing: "Skriva", real: "Vardagsliv" },
  realSub: "Conversations in Stockholm",
  praise: ["Bra jobbat!", "Perfekt!", "Snyggt!", "Precis!"], pass: "Godkänt! Test passed.", congrats: "Grattis! Göteborg is unlocked.",
  chips: ["å", "ä", "ö", "é"], art: /^(en|ett) /,
  gender: [[/^en /, "#006aa7", "en-word"], [/^ett /, "#e0a800", "ett-word"]], other: ["#4ba946", "phrase or verb"],
  words: "Ord", native: "Svenska", clear: "Jättetydligt!", bye: ["Vi ses!", "See you!"], excellent: "Utmärkt!",
  writeHere: "Skriv här…", chatPh: "Skriv på svenska…", heat: ["inf.", "pres.", "cmd."], sample: "Hej, hur mår du?",
  conj: "Put the verb in the right form",
  voiceCredit: "Swedish audio recorded with the open-source Piper text-to-speech engine and its NST Swedish voice, trained on the openly licensed NST speech database.",
  chat: { name: "Elsa", btn: "Free chat with a Stockholmer", setting: "You're having fika with Elsa at a café on Södermalm. Write in Swedish. She keeps it simple and corrects you gently.",
    persona: "You are Elsa, a friendly 27-year-old from Stockholm chatting with an English-speaking learner at CEFR A1 level, over fika in a café on Södermalm. Speak only simple present-tense Swedish (A1), short sentences, max 2 sentences per turn, and always end with an easy question. Topics: names, where people are from, fika and food, Stockholm places, family, the weekend. If the learner's last message has a Swedish mistake (word order, en/ett, verb form, spelling), give a short correction in English. Reply ONLY with JSON: {\"es\":\"your Swedish reply\",\"en\":\"English translation\",\"fix\":\"correction of their message in English with the corrected Swedish, or empty string if it was fine\"}" },
  teacher: "a kind but exact Swedish teacher marking a CEFR A1 learner (English speaker, learning Swedish)",
  criteria: "verb forms, en/ett and adjective agreement, word order (verb second, inte after the verb), spelling including å, ä and ö"
};

const LEVELS = window.COURSE ? window.COURSE.LEVELS : { es: [], sv: [] };

return { UNITS, WORDS, PERSONS, PERSON_EN, VERBS, CONJ, GRAM, BUILD, TIPS, LISTEN, DIALOGUES, STORIES, TEST_STORY, SCENES, WRITING, LEVELS, EMO, PHOTOS, T };
})();
