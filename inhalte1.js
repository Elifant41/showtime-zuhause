'use strict';
/* Alle Inhalte. "!" am Zeilenanfang = 18+. Quiz: "# Kategorie", dann Frage | richtig | falsch | falsch | falsch */
const lines = (s) => s.trim().split('\n').map((l) => l.trim()).filter(Boolean);
const C = {};
C.quizRaw = `
# 🧀 Käse, Wurst & Wahnsinn
Woher stammt der Gouda ursprünglich? | Niederlande | Schweiz | Dänemark | Belgien
Welche Zutat macht Pesto alla genovese grün? | Basilikum | Petersilie | Spinat | Rucola
Aus welcher Pflanze wird Tequila gemacht? | Agave | Kaktusfeige | Zuckerrohr | Mais
Was ist Tofu? | Geronnene Sojamilch | Gepresster Reis | Pilzprotein | Weizeneiweiß
Welches Gewürz ist pro Gramm meist das teuerste? | Safran | Vanille | Kardamom | Zimt
Was steckt klassisch in einem Cordon bleu? | Schinken und Käse | Spinat und Feta | Pilze und Speck | Ei und Senf
Welche dieser Früchte ist botanisch eine Beere? | Banane | Erdbeere | Himbeere | Brombeere
Woraus besteht Marzipan hauptsächlich? | Mandeln und Zucker | Haselnüsse und Honig | Kokos und Zucker | Pistazien und Milch
# 🦥 Tierisch peinlich
Welche Form haben Wombat-Häufchen? | Würfel | Kugeln | Ringe | Spiralen
Wie viele Herzen hat ein Oktopus? | Drei | Eins | Zwei | Acht
Welches Tier hält beim Schlafen manchmal Händchen? | Seeotter | Waschbär | Koala | Biber
Bei welchem Tier werden die Männchen schwanger? | Seepferdchen | Clownfisch | Pinguin | Schnabeltier
Welche Farbe hat das Blut von Pfeilschwanzkrebsen? | Blau | Grün | Gelb | Schwarz
Welches Säugetier kann aktiv fliegen? | Fledermaus | Gleithörnchen | Riesengleiter | Flugbeutler
Wie viele Höcker hat ein Dromedar? | Einen | Zwei | Drei | Keinen
Welches Tier kann seinen Kopf um etwa 270 Grad drehen? | Eule | Papagei | Adler | Storch
!Welches Tier ist für seinen korkenzieherförmigen Penis berühmt? | Ente | Hund | Elefant | Delfin
!Wie prüfen Giraffenmännchen die Paarungsbereitschaft? | Sie kosten den Urin des Weibchens | Sie bringen Blätter | Sie tanzen | Sie summen
# 🚽 Klogespräche
Welche Farbe kann Urin nach viel Rote Bete annehmen? | Rötlich | Blau | Grün | Schwarz
Wie heißt die Angst vor engen Räumen? | Klaustrophobie | Agoraphobie | Akrophobie | Arachnophobie
Wann ist der Welttoilettentag? | 19. November | 1. April | 24. Dezember | 8. Mai
Wofür steht „WC“? | Water Closet | Wash Corner | White Chair | Wall Cabin
Nach welchem Essen riecht der Urin vieler Menschen streng? | Spargel | Kartoffeln | Reis | Gurke
Womit sollte man ein verstopftes Klo klassisch befreien? | Pümpel | Nudelholz | Schneebesen | Teesieb
# 🧠 Unnützes Wissen
Welches Land hat keine rechteckige Flagge? | Nepal | Bhutan | Peru | Oman
Wie viele Zeitzonen nutzt China offiziell? | Eine | Drei | Fünf | Acht
Welcher Planet liegt beim Drehen fast auf der Seite? | Uranus | Mars | Saturn | Merkur
Wie viele Augen hat ein Spielwürfel insgesamt? | 21 | 18 | 24 | 20
Welches Metall ist bei Zimmertemperatur flüssig? | Quecksilber | Blei | Zinn | Aluminium
Wie heißt das Ende am Schnürsenkel? | Pinke | Öse | Lasche | Tülle
Wie lange dreht sich die Venus einmal um sich selbst? | Länger als ihr Jahr | Ein halbes Venusjahr | 24 Stunden | Zehn Stunden
Wie viele Sekunden hat eine Stunde? | 3600 | 6000 | 2400 | 1440
# 💼 Büro-Albtraum
Wofür steht „PDF“? | Portable Document Format | Public Data File | Print Document File | Private Digital Form
Welche Tastenkombination macht unter Windows rückgängig? | Strg + Z | Strg + X | Strg + R | Strg + B
Was bedeutet „CC“ in E-Mails? | Carbon Copy | Copy Contact | Closed Chat | Central Copy
Wofür steht „asap“? | As soon as possible | Always send a paper | Ask someone about papers | At seven a.m. please
Wie beginnt die Buchstabenreihe einer deutschen Tastatur? | QWERTZ | QWERTY | AZERTY | ABCDEF
Was ist die Schufa? | Auskunftei für Kreditwürdigkeit | Gewerkschaft | Krankenkasse | Steuerbehörde
# 💔 Liebe, Triebe, Katastrophen
Wie heißt der römische Liebesgott? | Amor | Mars | Bacchus | Vulkan
Was ist Ghosting? | Plötzlicher Kontaktabbruch | Nachts schreiben | Heimlich folgen | Fake-Profile
Welches Hormon gilt als Kuschelhormon? | Oxytocin | Adrenalin | Insulin | Melatonin
Der wievielte Hochzeitstag ist die Goldene Hochzeit? | Der 50. | Der 25. | Der 40. | Der 60.
!Wie heißt das Kondom umgangssprachlich auch? | Pariser | Wiener | Berliner | Römer
!Welches indische Werk beschreibt Liebesstellungen? | Kamasutra | Mahabharata | Ramayana | Upanishaden
!Wofür steht das „B“ in BDSM? | Bondage | Beauty | Body | Bravery
!Wogegen wurde der Viagra-Wirkstoff ursprünglich erforscht? | Herz-Kreislauf-Probleme | Haarausfall | Schlafstörungen | Heuschnupfen
!Wie heißt die Vorliebe für Füße? | Podophilie | Bibliophilie | Cinephilie | Nekrophilie
# 🎮 Zocken & Internet
Welche Farbe hat ein Creeper in Minecraft? | Grün | Blau | Rot | Gelb
Wie heißt Marios Bruder? | Luigi | Wario | Toad | Yoshi
Was bedeutet „AFK“? | Away from keyboard | All for kills | Ask for kindness | Always fake kills
Welche Firma brachte den Game Boy heraus? | Nintendo | Sega | Sony | Atari
Wofür steht „NPC“? | Non-player character | New player card | Next power cycle | No point counted
In welchem Jahr erschien das erste iPhone? | 2007 | 2005 | 2009 | 2010
Wie heißt das erste YouTube-Video? | Me at the zoo | Charlie bit my finger | Evolution of Dance | Gangnam Style
Wie viele Felder hat ein Schachbrett? | 64 | 81 | 48 | 100
# 🎬 Glotze & Popcorn
Wie heißt der grüne Oger aus dem Sumpf? | Shrek | Hulk | Grinch | Yoda
Welche Pille nimmt Neo in „Matrix“? | Die rote | Die blaue | Die grüne | Beide
In welcher Stadt spielt „Breaking Bad“? | Albuquerque | Phoenix | Houston | Denver
Wie heißt Harry Potters Eule? | Hedwig | Pigwidgeon | Errol | Krummbein
Welche Hautfarbe hat Homer Simpson? | Gelb | Orange | Rosa | Blau
Wie viele Infinity-Steine gibt es bei Marvel? | Sechs | Fünf | Sieben | Vier
Wer führte Regie bei „Pulp Fiction“? | Quentin Tarantino | Martin Scorsese | Guy Ritchie | David Fincher
Was für ein Tier ist Nemo? | Clownfisch | Doktorfisch | Goldfisch | Kugelfisch
# 🍺 Kneipenwissen
Was gehört neben Wasser, Malz und Hefe ins Bier nach Reinheitsgebot? | Hopfen | Zucker | Reis | Salz
Welche Spirituose gehört in einen Mojito? | Rum | Wodka | Gin | Whisky
Woraus wird Sake gebraut? | Reis | Gerste | Kartoffeln | Pflaumen
Wie viele Karten hat ein Skatblatt? | 32 | 36 | 52 | 24
Wie viele Punkte bringt ein Dartpfeil höchstens? | 60 | 50 | 25 | 20
Welche Kugel wird beim 8-Ball zuletzt versenkt? | Die schwarze | Die rote | Die gelbe | Die blaue
!Welche Spirituose steckt in „Sex on the Beach“? | Wodka | Rum | Gin | Tequila
# 🌍 Fernweh
Welches Land hat die meisten Seen der Welt? | Kanada | Finnland | Schweden | Russland
Was ist die Hauptstadt von Australien? | Canberra | Sydney | Melbourne | Perth
Welcher Fluss fließt durch Dresden? | Elbe | Oder | Spree | Saale
Welches Land liegt auf zwei Kontinenten? | Türkei | Griechenland | Norwegen | Japan
Was ist der kleinste Staat der Welt? | Vatikanstadt | Monaco | San Marino | Nauru
In welchem Land liegt Machu Picchu? | Peru | Bolivien | Mexiko | Chile
Welche Stadt heißt auch „Big Apple“? | New York | Chicago | Boston | Los Angeles
Welches Land sieht auf der Karte aus wie ein Stiefel? | Italien | Griechenland | Kroatien | Chile
# 🏰 Früher war alles schlimmer
Wer krönte sich 1804 selbst zum Kaiser? | Napoleon | Wilhelm II. | Franz Joseph | Nero
Wann fiel die Berliner Mauer? | 1989 | 1987 | 1990 | 1991
Was trugen im 18. Jahrhundert viele Adlige auf dem Kopf? | Gepuderte Perücken | Filzkappen | Glashelme | Baseballcaps
Wer malte die „Mona Lisa“? | Leonardo da Vinci | Michelangelo | Raffael | Rembrandt
Womit reinigten die Römer unter anderem Wäsche? | Urin | Wein | Olivenöl | Milch
Wer war der erste Mensch im All? | Juri Gagarin | Neil Armstrong | Alan Shepard | Buzz Aldrin
Welche Hündin flog 1957 ins All? | Laika | Lassie | Belka | Rex
# 🎵 Ohrwurm-Zone
Welche Band sang „Bohemian Rhapsody“? | Queen | ABBA | The Beatles | Genesis
Aus welchem Land kommt ABBA? | Schweden | Norwegen | Dänemark | Niederlande
Wie viele Saiten hat eine klassische Gitarre? | Sechs | Vier | Sieben | Fünf
Wie viele Tasten hat ein normales Klavier? | 88 | 76 | 96 | 64
Wer gilt als „King of Pop“? | Michael Jackson | Elvis Presley | Prince | Usher
Wer sang „99 Luftballons“? | Nena | Nina Hagen | Sandra | Helene Fischer
Aus welcher Stadt kommen die Beatles? | Liverpool | London | Manchester | Leeds
# 🔬 Chemiebaukasten
Welches Element hat das Symbol „Au“? | Gold | Silber | Aluminium | Kupfer
Was ist H₂O₂? | Wasserstoffperoxid | Schweres Wasser | Salzsäure | Ozon
Woraus besteht Diamant? | Kohlenstoff | Quarz | Glas | Silizium
Wie viele Knochen hat ein Erwachsener ungefähr? | 206 | 150 | 312 | 98
Was ist flächenmäßig das größte äußere Organ? | Haut | Leber | Lunge | Herz
Was nehmen Pflanzen für die Fotosynthese auf? | Kohlendioxid | Stickstoff | Helium | Methan
# ⚽ Sportskanonen
Wie viele Spieler stehen beim Fußball pro Team auf dem Feld? | 11 | 10 | 12 | 9
Wie lang ist ein Marathon? | 42,195 km | 40 km | 45,5 km | 38,2 km
Wie viele Ringe hat das Olympia-Symbol? | Fünf | Vier | Sechs | Sieben
Aus welchem Land stammt Judo? | Japan | China | Korea | Thailand
Welche Sportart nutzt einen Puck? | Eishockey | Curling | Lacrosse | Polo
Wie viele Löcher hat ein voller Golfplatz? | 18 | 12 | 20 | 9
Wie heißt es beim Bowling, wenn der erste Wurf alles abräumt? | Strike | Spare | Split | Gutter
# 👶 Kindheitstrauma
Was für ein Tier ist Benjamin Blümchen? | Elefant | Nashorn | Nilpferd | Bär
Was verliert Aschenputtel auf der Treppe? | Schuh | Ring | Handschuh | Krone
Welche Haarfarbe hat der Pumuckl? | Rot | Grün | Blau | Schwarz
Wer wohnt in der Villa Kunterbunt? | Pippi Langstrumpf | Heidi | Ronja | Momo
Wie viele Geißlein gibt es im Märchen? | Sieben | Sechs | Neun | Drei
Wer frisst Rotkäppchens Großmutter? | Der Wolf | Der Fuchs | Der Bär | Die Hexe
# 📜 Verrückte Regeln & Rekorde
Welches Land stellte am „Dagen H“ 1967 auf Rechtsverkehr um? | Schweden | Finnland | Irland | Island
In welchem Land fährt man links? | Japan | Frankreich | China | Brasilien
Wie hoch ist der Burj Khalifa? | 828 m | 628 m | 1.028 m | 528 m
Was ist das schnellste Landtier? | Gepard | Löwe | Antilope | Strauß
Was ist das größte Tier der Erde? | Blauwal | Elefant | Riesenkalmar | Walhai
Welches Tier darf man in der Schweiz nicht allein halten? | Meerschweinchen | Hauskatze | Goldhamster | Vogelspinne
# 🩲 Unter der Gürtellinie
!Was ist ein Dildo? | Sexspielzeug | Käsesorte | Tanzstil | Kartenspiel
!In welcher Stadt liegt die Reeperbahn? | Hamburg | Berlin | Köln | Bremen
!Welche Stadt hat das Rotlichtviertel De Wallen? | Amsterdam | Brüssel | Prag | Kopenhagen
!Wie heißt die Neigung, sich öffentlich zu entblößen? | Exhibitionismus | Voyeurismus | Fetischismus | Masochismus
!Wie heißt die Lust am heimlichen Zuschauen? | Voyeurismus | Exhibitionismus | Sadismus | Monogamie
!Wofür steht „FKK“? | Freikörperkultur | Frohe Körperkunst | Freie Kleiderkur | Fitnesskörperkurs
!In welcher Stadt gibt es ein Penismuseum? | Reykjavík | Oslo | Wien | Lissabon
!Was ist ein Safeword? | Vereinbartes Stoppwort | WLAN-Passwort | Kosename | Anmachspruch
`;
/* Höher/Tiefer: "# Thema", dann Name=Wert;… */
C.hlRaw = `
# Zucker (ca. g je 100 g)
Cola=10.6;Ketchup=22;Nuss-Nougat-Creme=56;Banane=12;Weiße Schokolade=59;Gurke=1.7;Gummibärchen=46;Honig=80;Wassermelone=6
# Kalorien (ca. kcal je 100 g)
Gurke=15;Butter=740;Banane=89;Pommes=290;Chips=535;Apfel=52;Schokolade=560;Gekochter Reis=130;Avocado=160;Olivenöl=884
# Eiweiß (ca. g je 100 g)
Hähnchenbrust=23;Magerquark=12;Parmesan=36;Banane=1;Trockene Linsen=24.5;Erdnüsse=26;Toastbrot=8;Kuhmilch=3.4
# Höhe (m)
Eiffelturm=330;Burj Khalifa=828;Kölner Dom=157;Berliner Fernsehturm=368;Freiheitsstatue mit Sockel=93;Zugspitze=2962;Mount Everest=8849;Schiefer Turm von Pisa=56;Brocken=1141
# Jahr der Erfindung oder Einführung
Telefonpatent von Bell=1876;Erstes iPhone=2007;YouTube=2005;Wikipedia=2001;Facebook=2004;Game Boy=1989;Klettverschluss-Patent=1955;Dampflok von Trevithick=1804;Euro-Bargeld=2002
# Höchstgeschwindigkeit (ca. km/h)
Gepard=110;Hauskatze=48;Faultier=0.25;Strauß=70;Usain Bolt=44;Wanderfalke im Sturzflug=320;Elefant=40;Schnecke=0.003
# Lebenserwartung (ca. Jahre)
Hamster=2.5;Hauskatze=15;Elefant=65;Grönlandhai=270;Pferd=28;Riesenschildkröte=150;Wellensittich=8
# Tragzeit (ca. Tage)
Elefant=650;Mensch=270;Hund=63;Hamster=17;Giraffe=450;Kaninchen=31;Pferd=340;Schwein=115
# Gewicht erwachsener Tiere (ca. kg)
Blauwal=140000;Afrikanischer Elefant=6000;Nashorn=2300;Löwe=190;Hauskatze=4.5;Giraffe=1100;Eisbär=450;Koala=10
# Fläche (Tsd. km²)
Deutschland=357;Frankreich (Europa)=544;Island=103;Polen=313;Italien=301;Österreich=84;Schweiz=41;Japan=378;Ägypten=1002;Australien=7688
# Einwohner (grob, Millionen)
Deutschland=84;Österreich=9;Japan=124;Island=0.4;Frankreich=68;Nigeria=225;Indien=1430;USA=335;Australien=27;Brasilien=212
# Länge des Flusses (ca. km)
Rhein=1233;Donau=2857;Amazonas=6400;Elbe=1094;Spree=400;Main=527;Themse=346;Wolga=3530
# Filmstart (Jahr)
Titanic=1997;Der weiße Hai=1975;Shrek=2001;Avatar=2009;Matrix=1999;Findet Nemo=2003;Der König der Löwen=1994;Barbie=2023;Jurassic Park=1993
# Alkohol (typisch, Vol.-%)
Helles Bier=5;Rotwein=13;Jägermeister=35;Wodka=40;Radler=2.5;Eierlikör=20;Absinth=60;Aperol=11
# Anzahl
Zähne eines Erwachsenen=32;Klaviertasten=88;Schachfelder=64;Bundesländer=16;Karten im Pokerdeck=52;Roulette-Felder=37;Knochen eines Erwachsenen=206;Minuten eines Fußballspiels=90;Primzahlen unter 100=25
# Durchmesser (km)
Erde=12756;Mond=3475;Mars=6792;Jupiter=142984;Sonne=1392700;Pluto=2377;Venus=12104
!# Dauer (Minuten, Median oder typisch)
Geschlechtsverkehr (Studie)=5.4;Pornofilm in Spielfilmlänge=90;Ein Ei hart kochen=10;Powernap=20;Zähneputzen=3
!# Länge (ca. cm)
Menschenpenis erigiert=13;Gorillapenis erigiert=4;Elefantenpenis=100;Blauwalpenis=240;Neuer Bleistift=17.5;EC-Karte=8.6;Spaghetti roh=26
`;
C.gedankeRaw = `
Nenne etwas, das man im Kühlschrank vergisst
Nenne eine Ausrede fürs Zuspätkommen
Nenne etwas, das klebt
Nenne ein Tier, das arrogant wirkt
Nenne einen Pizzabelag
Nenne etwas, das im Schwimmbad eklig ist
Nenne einen typischen Hundenamen
Nenne ein Gericht, das jeder kochen kann
Nenne etwas, das teurer ist, als es sein sollte
Nenne eine Superkraft
Nenne etwas, das nachts Geräusche macht
Nenne etwas aus einer Handtasche
Nenne einen Grund, eine Party früh zu verlassen
Nenne ein Schimpfwort, das auch Oma sagt
Nenne etwas typisch Deutsches
Nenne ein Urlaubsland
Nenne etwas, das man verleiht und nie zurückbekommt
Nenne ein Möbelstück
Nenne etwas Rundes
Nenne ein Instrument
Nenne ein Werkzeug
Nenne etwas, wovor Kinder Angst haben
Nenne eine Eissorte
Nenne einen Beruf mit Uniform
Nenne etwas, das im Zug nervt
Nenne etwas, das beim Grillen nicht fehlen darf
Nenne eine Farbe, die niemand als Auto will
Nenne etwas für die einsame Insel
Nenne einen Film, bei dem alle heulen
Nenne einen Bösewicht
Nenne etwas, das Geld frisst
Nenne etwas aus dem Bad
Nenne ein Gemüse, das keiner mag
Nenne etwas, das Studenten ständig essen
Nenne ein Geräusch, das nervt
Nenne etwas, das stinkt
Nenne einen Feiertag
Nenne ein Körperteil, das man sich oft stößt
Nenne etwas, das man wütend kaputt macht
Nenne etwas, das man im Möbelhaus kauft, ohne es zu brauchen
Nenne etwas, das man nur im Urlaub macht
Nenne einen schlechten Babynamen
Nenne etwas, das im Horrorfilm immer passiert
Nenne etwas, das eine Beziehung ruiniert
!Nenne einen Ort, an dem man gern mal Sex hätte
!Nenne einen Abturner beim Date
!Nenne etwas, das man nackt nicht tun sollte
!Nenne einen Kosenamen fürs beste Stück
!Nenne etwas aus der Nachttischschublade
!Nenne einen Grund, beim Sex zu lachen
!Nenne etwas, das man nach einem One-Night-Stand sucht
!Nenne ein Lebensmittel fürs Schlafzimmer
!Nenne etwas, das man betrunken tut und bereut
!Nenne ein Versteck für Sexspielzeug
!Nenne eine Sexstellung
`;
C.skalaRaw = `
kalt | heiß
langweilig | aufregend
billig | teuer
leise | laut
unnütz | nützlich
peinlich | cool
ungesund | gesund
leicht zu kochen | schwer zu kochen
harmlos | gefährlich
altmodisch | modern
schlechter Superheld | guter Superheld
schlechtes Haustier | perfektes Haustier
winzig | riesig
ekelhaft | lecker
überschätzt | unterschätzt
Kinderkram | nur für Erwachsene
schlechtes Geschenk | tolles Geschenk
unromantisch | romantisch
Partykiller | Partyhymne
kratzig | kuschelig
Pyjama-Outfit | Gala-Outfit
erlaubt | hochkriminell
macht müde | macht wach
Luxus | überlebenswichtig
schlechter erster Satz beim Date | perfekter erster Satz
hasst Oma | liebt Oma
riecht schlimm | riecht himmlisch
kurz | dauert ewig
Glück | Können
weich | hart
unsexy Beruf | sexy Beruf
würde ich nie tun | sofort
schlechte Zombie-Waffe | super Zombie-Waffe
ganz normal | völlig abgefahren
Tragödie | Komödie
Montagsgefühl | Freitagsgefühl
Dorf | Großstadt
Geheimnis | darf jeder wissen
leicht zu buchstabieren | unmöglich zu buchstabieren
Snack | Festmahl
!Abturner | Anturner
!brav | versaut
!schlechtes Safeword | perfektes Safeword
!nüchtern machbar | nur betrunken machbar
!Küsschen | hemmungslos
!unsexy Geräusch | sexy Geräusch
!schlechter Ort für Sex | idealer Ort für Sex
!harmloses Geheimnis | Trennungsgrund
`;
C.andereRaw = `
Wie viele Stunden Schlaf sind perfekt? | Wie viele Stunden am Handy pro Tag sind noch okay?
Nenne ein Essen, das du täglich essen könntest. | Nenne ein Essen, das du nur im Notfall isst.
Wohin würdest du auswandern? | Wo machst du am liebsten eine Woche Urlaub?
Welches Tier wärst du gern? | Welches Tier findest du am witzigsten?
Was nimmst du zum Strand mit? | Was nimmst du zum Wandern mit?
Wer hier überlebt eine Zombie-Apokalypse? | Wer hier stirbt bei einer Zombie-Apokalypse zuerst?
Wie viel Euro gibst du höchstens für Schuhe aus? | Wie viel Euro gibst du höchstens für ein Abendessen aus?
Was machst du an einem freien Sonntag? | Was machst du, wenn du krank bist?
Nenne einen Film, den du liebst. | Nenne einen Film, den du für überschätzt hältst.
Wer hier kocht am besten? | Wer hier isst am meisten?
Was würdest du dir für 10.000 € kaufen? | Was würdest du dir für 500 € kaufen?
Welche Superkraft hättest du gern? | Welche Superkraft wäre ziemlich nutzlos?
Wie viele Kinder sind ideal? | Wie viele Haustiere sind ideal?
Nenne etwas Gelbes. | Nenne etwas Saures.
Wer hier ist am lautesten? | Wer hier redet am meisten Unsinn?
Was ist ein gutes Geschenk für Mama? | Was ist ein gutes Geschenk für den Chef?
Was isst du im Kino? | Was isst du nachts um drei?
Was hast du als Kind geliebt? | Was machst du heimlich immer noch gern?
Wie alt fühlst du dich? | Wie alt ist das perfekte Alter?
Wie viele echte Freunde braucht man? | Wie viele Paar Schuhe braucht man?
Nenne einen Beruf, den du bewunderst. | Nenne einen Beruf, den du nie machen würdest.
Welcher Promi wäre ein guter Nachbar? | Welcher Promi nervt dich?
Was darf im Auto nicht fehlen? | Was darf im Rucksack nicht fehlen?
Wer hier landet mal im Gefängnis? | Wer hier wird mal Millionär?
Was machst du nach einem Lottogewinn? | Was machst du in der Rente?
Nenne etwas, das man im Winter trägt. | Nenne etwas, das man auf der Baustelle trägt.
Wie viele Minuten duschst du? | Wie viele Minuten sitzt du auf dem Klo?
Was machst du im Aufzug? | Was machst du in einer langweiligen Vorlesung?
Beschreibe dein letztes Date mit einem Wort. | Beschreibe deinen letzten Zahnarztbesuch mit einem Wort.
Wen hier rufst du nachts um drei an? | Mit wem hier würdest du eine Bank ausrauben?
!Wo war dein bester Kuss? | Wo war dein peinlichster Moment?
!Was trägst du im Bett? | Was trägst du im Fitnessstudio?
!Wer hier hat die wildeste Fantasie? | Wer hier ist heimlich total brav?
!Was sagst du im Bett? | Was sagst du, wenn Essen richtig gut ist?
!Wie viele Minuten sollte Sex dauern? | Wie viele Minuten sollte eine Pause dauern?
!Beschreibe einen Ex mit einem Wort. | Beschreibe deinen Chef mit einem Wort.
!Wer hier würde am ehesten strippen? | Wer hier würde am ehesten Karaoke singen?
!Was turnt dich an? | Was macht dich beim Essen glücklich?
!Was machst du am liebsten nackt? | Was machst du am liebsten im Dunkeln?
!Mit welchem Promi würdest du ins Bett gehen? | Mit welchem Promi würdest du essen gehen?
`;
C.rangRaw = `
Wer überlebt am längsten auf einer einsamen Insel?
Wer verschläft am ehesten die eigene Hochzeit?
Wer hat das größte Schauspieltalent?
Wer gründet am ehesten eine Sekte?
Wer verliert am schlechtesten?
Wer ist am schwersten zu erreichen?
Wer wird am ehesten berühmt?
Wer hat den schrägsten Musikgeschmack?
Wer lacht über die schlechtesten Witze?
Wer kann am besten lügen?
Wer gibt am meisten Geld für Quatsch aus?
Wer stirbt im Horrorfilm zuerst?
Wer wäre das strengste Elternteil?
Wer verläuft sich in der eigenen Stadt?
Wer würde am ehesten einen Bären streicheln?
Wer hält es am längsten ohne Handy aus?
Wer wird im Alter am verrücktesten?
Wer wäre der beste Bankräuber?
Wer weint am schnellsten bei Filmen?
Wer bereut am ehesten ein Tattoo?
Wer ist am ehesten heimlich ein Alien?
Wer hat immer eine Ausrede?
Wer wandert am ehesten spontan aus?
Wer ist am chaotischsten?
Wer hat am meisten Tanzflächen-Energie?
Wer diskutiert mit einem Automaten?
Wer googelt bei Schnupfen sofort tödliche Krankheiten?
Wer schickt die längsten Sprachnachrichten?
Wer wäre am besten als Detektiv?
Wer kämpft ums letzte Stück Pizza?
!Wer flirtet am auffälligsten?
!Wer hat die schmutzigste Fantasie?
!Wer verträgt am wenigsten Alkohol?
!Wer hätte am ehesten Sex beim ersten Date?
!Wer schickt am ehesten ein Nacktbild an die falsche Person?
!Wer geht am ehesten in einen Swingerclub?
!Wer ist im Bett am ehesten dominant?
!Wer bereut am häufigsten Nachrichten um 3 Uhr nachts?
!Wer hat den peinlichsten Suchverlauf?
!Wer ist am lautesten im Bett?
`;
C.janeinRaw = `
Hast du schon mal so getan, als wärst du krank?
Hast du schon mal Essen vom Boden gegessen?
Hast du schon mal ins Schwimmbecken gepinkelt?
Hast du schon mal ein Geschenk weiterverschenkt?
Hast du schon mal in der Öffentlichkeit geweint?
Hast du schon mal heimlich fremde Nachrichten gelesen?
Hast du schon mal in einer Prüfung geschummelt?
Redest du mit Tieren, als würden sie antworten?
Hast du schon mal unter der Dusche einen Streit geübt?
Hast du schon mal gelogen, um eine Verabredung abzusagen?
Hast du dich schon mal selbst gegoogelt?
Hast du schon mal versehentlich „Ich hab dich lieb“ zu Fremden am Telefon gesagt?
Bist du schon mal schwarzgefahren?
Glaubst du an Geister?
Hast du schon mal ein Haustier lieber gehabt als dessen Besitzer?
Hast du schon mal auf einer Hochzeit übers Paar gelästert?
Hast du schon mal einen Film nur gelobt, um dazuzugehören?
Hast du schon mal über 20 Versuche für ein Selfie gebraucht?
Hast du schon mal einen Namen vergessen und nie nachgefragt?
Hast du schon mal ein Buch gelobt, das du nicht gelesen hast?
Hast du schon mal WG- oder Familien-Essen aus dem Kühlschrank geklaut?
Beneidest du heimlich jemanden aus dieser Runde?
Würdest du für eine Million ein Jahr aufs Internet verzichten?
Hast du heute schon gelogen?
Pinkelst du unter der Dusche?
Würdest du deine Zukunft kennen wollen?
Hast du schon mal zurückgewunken, obwohl jemand anderes gemeint war?
Hast du schon mal etwas kaputt gemacht und es nie zugegeben?
Singst du allein im Auto oder Zimmer?
Hast du schon mal beim Sport so getan, als würdest du nur kurz dehnen?
!Hattest du schon mal Sex im Freien?
!Hast du schon mal ein Nacktbild verschickt?
!Hast du schon mal einen Orgasmus vorgetäuscht?
!Hattest du schon mal einen One-Night-Stand?
!Fandest du schon mal jemanden aus der Runde heiß?
!Hast du schon mal im Auto rumgemacht?
!Hast du schon mal betrunken einem Ex geschrieben?
!Besitzt du ein Sexspielzeug?
!Warst du schon mal nackt baden?
!Hast du schon mal mehrere Personen an einem Abend geküsst?
!Wurdest du schon mal beim Sex erwischt?
!Würdest du einen Dreier ausprobieren?
!Hast du im falschen Moment schon mal den falschen Namen gesagt?
!Hattest du schon mal einen erotischen Traum über Bekannte?
`;
