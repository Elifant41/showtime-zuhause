'use strict';
C.imposterRaw = `
# Essen: Pizza, Döner, Sushi, Lasagne, Currywurst, Raclette, Pfannkuchen, Burger
# Tiere: Pinguin, Elefant, Giraffe, Krokodil, Eichhörnchen, Delfin, Känguru, Igel
# Orte: Zahnarzt, Flughafen, Schwimmbad, Friedhof, Baumarkt, Sauna, Kino, Campingplatz
# Berufe: Pilot, Bäcker, Detektiv, Friseur, Lehrer, Feuerwehrmann, Clown, Richter
# Dinge im Haus: Staubsauger, Toaster, Sofa, Badewanne, Kühlschrank, Spiegel, Wecker, Teppich
# Sport: Boxen, Golf, Schwimmen, Tennis, Skifahren, Reiten, Klettern, Bowling
# Feste: Weihnachten, Silvester, Hochzeit, Halloween, Fasching, Ostern, Oktoberfest, Geburtstag
# Fahrzeuge: U-Boot, Traktor, Roller, Hubschrauber, Straßenbahn, Einrad, Müllauto, Heißluftballon
# Fabelwesen: Drache, Hexe, Vampir, Zombie, Meerjungfrau, Einhorn, Riese, Zwerg
# Natur: Gewitter, Vulkan, Regenbogen, Wüste, Wasserfall, Schnee, Nebel, Erdbeben
# Peinliches: Offener Hosenstall, Rülpser, Mundgeruch, Stolpern, Verschlafen, Schweißfleck, Popel, Ohrwurm
# Süßes: Gummibärchen, Zuckerwatte, Donut, Lebkuchen, Marshmallow, Kaugummi, Eis, Schokolade
# Länder: Japan, Italien, Ägypten, Brasilien, Australien, Schweden, Mexiko, Indien
# Körper: Bauchnabel, Ellbogen, Zunge, Knie, Wimper, Ferse, Glatze, Daumen
# Technik: Drohne, Router, Fernbedienung, Drucker, Taschenrechner, Kopfhörer, Kamera, Roboter
# Schule & Uni: Mensa, Klausur, Spickzettel, Pausenhof, Tafel, Hausmeister, Beamer, Zeugnis
# Zustände: Eifersucht, Kater, Heimweh, Langeweile, Lampenfieber, Schluckauf, Muskelkater, Hunger
# Kleidung: Bademantel, Krawatte, Jogginghose, Badehose, Lochsocke, Hut, Gummistiefel, Dirndl
!# Nachtleben: Stripclub, Darkroom, Türsteher, Kotzen, Shots, Walk of Shame, Junggesellenabschied, Kater
!# Schlafzimmer: Handschellen, Kondom, Dildo, Quickie, Dessous, Massageöl, Safeword, Dreier
!# Dating: Ghosting, Sexting, Wingman, Freundschaft Plus, Knutschfleck, Nacktfoto, Affäre, Korb
`;
C.luegeRaw = `
Das Nationaltier von Schottland ist das ___. | Einhorn
Wombats haben Häufchen in Form von ___. | Würfeln
Der Frisbee-Entwickler Ed Headrick ließ seine Asche zu ___ verarbeiten. | Frisbees
In der Schweiz darf man ___ nicht einzeln halten. | Meerschweinchen
Ketchup wurde im 19. Jahrhundert als ___ verkauft. | Medizin
Im alten Rom benutzte man Urin als ___. | Waschmittel
In Japan gibt es Inseln, auf denen mehr ___ als Menschen leben. | Katzen
Die erste Computermaus war aus ___. | Holz
Auf Englisch heißt eine Gruppe Krähen „a ___ of crows“. | murder (Mord)
Schweden wechselte 1967 über Nacht die ___. | Fahrbahnseite
Nicht nur das Fell des Tigers ist gestreift, sondern auch seine ___. | Haut
Australien verlor 1932 einen „Krieg“ gegen ___. | Emus
Napoleon wurde einer Anekdote nach von einer Horde ___ überrannt. | Kaninchen
In Whittier, Alaska, wohnen fast alle Einwohner in einem einzigen ___. | Hochhaus
In Bern steht ein Brunnen mit einer Figur, die ___ frisst. | Kinder
In Finnland gibt es eine Weltmeisterschaft im Tragen von ___. | Frauen
Beim Cooper's Hill in England rennt man jedes Jahr einem ___ hinterher. | Käse
In Buñol bewerfen sich jedes Jahr Tausende mit ___. | Tomaten
In Ivrea bewirft man sich an Karneval mit ___. | Orangen
In Lopburi, Thailand, gibt es jährlich ein Festbuffet für ___. | Affen
Kühe haben beste ___. | Freundinnen
Ein Miterfinder der Zuckerwatte-Maschine war von Beruf ___. | Zahnarzt
Heroin wurde um 1900 verkauft als ___. | Hustenmittel
Der kürzeste Krieg der Geschichte dauerte rund 38 ___. | Minuten
Der Eiffelturm wird im Sommer ein paar Zentimeter ___. | höher
Flamingos bekommen ihre Farbe durch ___. | ihr Futter
Pinguinmännchen umwerben Weibchen teils mit ___. | Kieselsteinen
Auf dem Mond liegen zwei ___ von Alan Shepard. | Golfbälle
In Norwegen wurde ein ___ zum Brigadegeneral ernannt. | Pinguin
Im Kunstmuseum wurde eine an die Wand geklebte ___ für über 100.000 Dollar verkauft. | Banane
Der Pez-Spender war ursprünglich gedacht als Hilfe für Leute, die nicht mehr ___ wollten. | rauchen
Luftpolsterfolie war ursprünglich gedacht als ___. | Tapete
Knetmasse „Play-Doh“ war ursprünglich ein Mittel zum ___. | Tapetenreinigen
!Der Wirkstoff von Viagra wurde eigentlich erforscht gegen ___. | Herzprobleme
!In Reykjavík gibt es ein Museum für ___. | Penisse
!In Kawasaki trägt man jährlich bei einem Fest riesige ___ durch die Straßen. | Penisse
!Erpel haben einen Penis in Form eines ___. | Korkenziehers
!Im alten Ägypten verhütete man unter anderem mit ___. | Krokodilkot
!J. H. Kellogg hoffte, fades Essen würde helfen gegen ___. | Masturbation
!Bonobos lösen Streit gern durch ___. | Sex
!Seepocken haben im Verhältnis zum Körper den längsten ___. | Penis
`;
/* Frage | A | B | richtige | Erklärung */
C.oderRaw = `
Was ist schwerer? | Ein Blauwal | Zehn afrikanische Elefanten | A | Rund 140 t gegen 60 t.
Wer lebte zeitlich näher an der Mondlandung? | Kleopatra | Die Erbauer der Cheops-Pyramide | A | Rund 2.000 gegen 4.500 Jahre Abstand.
Was gab es früher? | Universität Oxford | Aztekenreich | A | In Oxford wurde schon um 1096 gelehrt.
Was liegt südlicher? | Rom | New York | B | New York 40,7° Nord, Rom 41,9°.
Was hat mehr Einwohner? | Kanada | Kalifornien | A | Rund 41 gegen 39 Millionen.
Was ist größer? | Grönland | Afrika | B | Afrika ist rund 14-mal so groß.
Was ist heißer? | Ein Blitz | Die Sonnenoberfläche | A | Rund 30.000 °C gegen 5.500 °C.
Was wurde zuerst erfunden? | Feuerzeug | Reibzündholz | A | 1823 gegen 1826.
Wer hat mehr Knochen? | Ein Baby | Ein Erwachsener | A | Babys haben rund 300, später wachsen welche zusammen.
Was ist länger? | Ein Venustag (Eigendrehung) | Ein Venusjahr | A | 243 gegen 225 Erdentage.
Was ist botanisch eine Nuss? | Haselnuss | Erdnuss | A | Die Erdnuss ist eine Hülsenfrucht.
Welches Tier tötet jährlich mehr Menschen? | Hai | Mücke | B | Mücken übertragen Krankheiten wie Malaria.
Was hat pro 100 ml mehr Koffein? | Cola | Filterkaffee | B | Rund 10 gegen 40 mg.
Welches Land ist größer? | Deutschland | Japan | B | 357.000 gegen 378.000 km².
Was ist größer? | Tiefe des Marianengrabens | Höhe des Mount Everest | A | Rund 11 km gegen 8,8 km.
Was gibt es länger? | Coca-Cola | Nintendo | A | 1886 gegen 1889.
Was gab es zuerst? | Haie | Bäume | A | Haie sind über 400 Millionen Jahre alt.
Welche Stadt liegt nördlicher? | Berlin | London | A | 52,5° gegen 51,5° Nord.
Was besteht aus mehr Wasser? | Gurke | Wassermelone | A | Rund 96 % gegen 92 %.
Wo ist der Schall schneller? | In Luft | In Wasser | B | Im Wasser gut viermal so schnell.
Was hat mehr Vitamin C? | Orange | Rote Paprika | B | Paprika hat mehr als doppelt so viel.
Was dauert länger? | Eine Elefantenschwangerschaft | Zwei Menschenschwangerschaften | A | Rund 22 gegen 18 Monate.
Was war früher? | Erste Pizza Margherita (Legende) | Telefonpatent | B | 1889 gegen 1876.
Was ist älter? | Kölner Dom (Baubeginn) | Machu Picchu | A | 1248 gegen rund 1450.
Wo leben mehr Menschen? | Bayern | Österreich | A | Rund 13 gegen 9 Millionen.
Wo leben mehr Menschen? | Großraum Tokio | Australien | A | Rund 37 gegen 27 Millionen.
Welcher Planet hat mehr bekannte Monde? | Saturn | Jupiter | A | Saturn hat über 270 (Stand 2025).
Was wiegt mehr? | 1 Liter Öl | 1 Liter Wasser | B | Deshalb schwimmt Öl oben.
Wer hat mehr Beine? | Krabbe | Ameise | A | 10 gegen 6.
Was hat mehr Zähne? | Schnecke | Krokodil | A | Auf der Raspelzunge sitzen Tausende Zähnchen.
Was kam zuerst? | Das iPhone | Die Nintendo Wii | B | Wii 2006, iPhone 2007.
Welche Sprache hat mehr Muttersprachler? | Spanisch | Englisch | A | Rund 480 gegen 390 Millionen.
Was ist höher? | Eiffelturm | Berliner Fernsehturm | B | 330 m gegen 368 m.
Was ist teurer pro Kilo? | Gold | Safran | A | Gold kostet ein Vielfaches.
Was hat mehr Tasten? | Klavier | Normale PC-Tastatur | B | 88 gegen rund 105.
Was ist näher an Berlin (Luftlinie)? | Paris | Warschau | B | Rund 880 gegen 520 km.
Welcher Monat hat 28 Tage? | Nur der Februar | Alle Monate | B | Mindestens 28 Tage haben alle!
Wo ist es am Südpol kälter? | Im Juli | Im Januar | A | Dort ist dann Winter.
Was wurde zuerst gebaut? | Eiffelturm | Freiheitsstatue | B | 1889 gegen 1886.
Was ist häufiger? | Rechtshänder | Menschen mit Blutgruppe A oder 0 | A | Rund 90 % gegen gut 80 %.
!Wer hat im Verhältnis zum Körper den längeren Penis? | Gorilla | Seepocke | B | Seepocken: bis zum Achtfachen der Körperlänge.
!Was gab es zuerst? | Kondome | Elektrische Vibratoren | A | Kondome sind im 16. Jahrhundert beschrieben.
!Wer nutzt Sex, um Streit zu schlichten? | Bonobo | Regenwurm | A | Make love, not war.
!Was verbrennt mehr? | 30 Minuten Sex | 30 Minuten Joggen | B | Joggen gewinnt deutlich.
!Wessen erigierter Penis ist im Schnitt länger? | Gorilla | Mensch | B | Rund 4 gegen 13 cm.
`;
/* Reihenfolge = Rang; / = auch gültig */
C.topRaw = `
# Die größten Länder der Welt (Fläche) | Russland, Kanada, USA/Vereinigte Staaten/Amerika, China, Brasilien, Australien, Indien, Argentinien, Kasachstan, Algerien
# Die größten Städte Deutschlands (Einwohner, Ende 2021) | Berlin, Hamburg, München, Köln, Frankfurt/Frankfurt am Main, Stuttgart, Düsseldorf, Leipzig, Dortmund, Essen
# Die größten Bundesländer (Fläche) | Bayern, Niedersachsen, Baden-Württemberg, Nordrhein-Westfalen/NRW, Brandenburg, Mecklenburg-Vorpommern, Hessen, Sachsen-Anhalt, Rheinland-Pfalz, Sachsen
# Die Bundesländer mit den meisten Einwohnern | Nordrhein-Westfalen/NRW, Bayern, Baden-Württemberg, Niedersachsen, Hessen, Rheinland-Pfalz, Sachsen, Berlin, Schleswig-Holstein, Brandenburg
# Die häufigsten Buchstaben in deutschen Texten | E, N, I, S, R, A, T, D, H, U
# Die Planeten nach Größe | Jupiter, Saturn, Uranus, Neptun, Erde, Venus, Mars, Merkur
# Die Planeten ab der Sonne | Merkur, Venus, Erde, Mars, Jupiter, Saturn, Uranus, Neptun
# Die größten EU-Länder (Fläche) | Frankreich, Spanien, Schweden, Deutschland, Finnland, Polen, Italien, Rumänien, Griechenland, Bulgarien
# Die EU-Länder mit den meisten Einwohnern | Deutschland, Frankreich, Italien, Spanien, Polen, Rumänien, Niederlande/Holland, Belgien
# Die höchsten Berge der Welt | Mount Everest/Everest, K2, Kangchendzönga, Lhotse, Makalu, Cho Oyu, Dhaulagiri, Manaslu, Nanga Parbat, Annapurna
# Die größten Ozeane | Pazifik/Pazifischer Ozean/Stiller Ozean, Atlantik/Atlantischer Ozean, Indischer Ozean/Indik, Südlicher Ozean/Südpolarmeer/Antarktischer Ozean, Arktischer Ozean/Nordpolarmeer/Arktis
# Die größten Kontinente | Asien, Afrika, Nordamerika, Südamerika, Antarktika/Antarktis, Europa, Australien/Ozeanien
# Die Kanzler mit der längsten Amtszeit (bis 2025) | Helmut Kohl/Kohl, Angela Merkel/Merkel, Konrad Adenauer/Adenauer, Helmut Schmidt/Schmidt, Gerhard Schröder/Schröder, Willy Brandt/Brandt, Olaf Scholz/Scholz, Ludwig Erhard/Erhard, Kurt Georg Kiesinger/Kiesinger
# Die größten Länder Afrikas (Fläche) | Algerien, DR Kongo/Kongo, Sudan, Libyen, Tschad, Niger, Angola, Mali, Südafrika, Äthiopien
# Die größten Länder Südamerikas (Fläche) | Brasilien, Argentinien, Peru, Kolumbien, Bolivien, Venezuela, Chile, Paraguay, Ecuador, Guyana
# Die größten Inseln der Welt | Grönland, Neuguinea, Borneo, Madagaskar, Baffininsel/Baffin Island, Sumatra, Honshu, Victoria-Insel/Victoria Island, Großbritannien, Ellesmere-Insel/Ellesmere Island/Ellesmere
# Die häufigsten Elemente im Körper (Masse) | Sauerstoff, Kohlenstoff, Wasserstoff, Stickstoff, Calcium/Kalzium, Phosphor
# Die häufigsten Elemente der Erdkruste (Masse) | Sauerstoff, Silicium/Silizium, Aluminium, Eisen, Calcium/Kalzium, Natrium, Kalium, Magnesium
`;
C.kettenRaw = `
# Deutsche Bundesländer | Bayern, Sachsen, Thüringen, Hessen, Berlin, Hamburg, Bremen, Saarland, Brandenburg, Niedersachsen, Sachsen-Anhalt, Rheinland-Pfalz, Schleswig-Holstein, Baden-Württemberg, Nordrhein-Westfalen/NRW, Mecklenburg-Vorpommern
# EU-Länder | Belgien, Bulgarien, Dänemark, Deutschland, Estland, Finnland, Frankreich, Griechenland, Irland, Italien, Kroatien, Lettland, Litauen, Luxemburg, Malta, Niederlande/Holland, Österreich, Polen, Portugal, Rumänien, Schweden, Slowakei, Slowenien, Spanien, Tschechien, Ungarn, Zypern
# Länder Südamerikas | Argentinien, Bolivien, Brasilien, Chile, Ecuador, Guyana, Kolumbien, Paraguay, Peru, Suriname, Uruguay, Venezuela
# US-Bundesstaaten | Alabama, Alaska, Arizona, Arkansas, Kalifornien/California, Colorado, Connecticut, Delaware, Florida, Georgia, Hawaii, Idaho, Illinois, Indiana, Iowa, Kansas, Kentucky, Louisiana, Maine, Maryland, Massachusetts, Michigan, Minnesota, Mississippi, Missouri, Montana, Nebraska, Nevada, New Hampshire, New Jersey, New Mexico, New York, North Carolina, North Dakota, Ohio, Oklahoma, Oregon, Pennsylvania, Rhode Island, South Carolina, South Dakota, Tennessee, Texas, Utah, Vermont, Virginia, Washington, West Virginia, Wisconsin, Wyoming
# Länder Afrikas | Ägypten, Algerien, Angola, Äquatorialguinea, Äthiopien, Benin, Botswana, Burkina Faso, Burundi, Dschibuti, Elfenbeinküste, Eritrea, Eswatini/Swasiland, Gabun, Gambia, Ghana, Guinea, Guinea-Bissau, Kamerun, Kap Verde, Kenia, Komoren, Kongo, DR Kongo, Lesotho, Liberia, Libyen, Madagaskar, Malawi, Mali, Marokko, Mauretanien, Mauritius, Mosambik, Namibia, Niger, Nigeria, Ruanda, Sambia, São Tomé und Príncipe, Senegal, Seychellen, Sierra Leone, Simbabwe, Somalia, Südafrika, Sudan, Südsudan, Tansania, Togo, Tschad, Tunesien, Uganda, Zentralafrikanische Republik
# Sternzeichen | Widder, Stier, Zwillinge, Krebs, Löwe, Jungfrau, Waage, Skorpion, Schütze, Steinbock, Wassermann, Fische
# Deutsche Kanzler und Kanzlerinnen (ab 1949) | Adenauer, Erhard, Kiesinger, Brandt, Schmidt, Kohl, Schröder, Merkel, Scholz, Merz
# Planeten des Sonnensystems | Merkur, Venus, Erde, Mars, Jupiter, Saturn, Uranus, Neptun
# Deutsche Landeshauptstädte (mit Stadtstaaten) | Stuttgart, München, Berlin, Potsdam, Bremen, Hamburg, Wiesbaden, Schwerin, Hannover, Düsseldorf, Mainz, Saarbrücken, Dresden, Magdeburg, Kiel, Erfurt
# Monate | Januar, Februar, März, April, Mai, Juni, Juli, August, September, Oktober, November, Dezember
# Bundesländer Österreichs | Wien, Niederösterreich, Oberösterreich, Salzburg, Tirol, Vorarlberg, Kärnten, Steiermark, Burgenland
# Schachfiguren | König, Dame, Turm, Läufer, Springer, Bauer
# Todsünden | Hochmut/Stolz, Geiz/Habgier, Wollust, Zorn, Völlerei, Neid, Trägheit/Faulheit
# Griechische Buchstaben | Alpha, Beta, Gamma, Delta, Epsilon, Zeta, Eta, Theta, Iota/Jota, Kappa, Lambda, My, Ny, Xi, Omikron, Pi, Rho, Sigma, Tau, Ypsilon, Phi, Chi, Psi, Omega
# Edelgase | Helium, Neon, Argon, Krypton, Xenon, Radon, Oganesson
# Weihnachtslied-Tage und Wochentage: die Wochentage | Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag/Sonnabend, Sonntag
`;
C.erklRaw = `
Regenschirm: Regen, nass, aufspannen
Staubsauger: saugen, Boden, putzen
Zahnarzt: Zähne, Bohrer, Praxis
Känguru: Australien, hüpfen, Beutel
Feuerwehr: Feuer, löschen, rot
Achterbahn: Looping, Freizeitpark, schnell
Schneemann: Winter, Karotte, kalt
Kaffeemaschine: Kaffee, Bohne, morgens
Pinguin: Antarktis, Frack, Vogel
Gitarre: Saiten, Musik, spielen
Pirat: Schiff, Augenklappe, Schatz
Toilette: Klo, spülen, WC
Wasserrutsche: Schwimmbad, rutschen, nass
Zauberer: Magie, Hut, Kaninchen
Fahrstuhl: Aufzug, Etage, hoch
Mumie: Ägypten, Binden, tot
Einhorn: Pferd, Horn, Regenbogen
Boxkampf: Ring, schlagen, Handschuhe
Seiltänzer: Zirkus, Balance, Seil
Krokodil: Zähne, Sumpf, Reptil
Sonnenbrand: rot, Haut, Creme
Dönerbude: Fleisch, Soße, Brot
Vampir: Blut, Zähne, Nacht
Trampolin: springen, hüpfen, hoch
Schnarchen: Schlaf, laut, Nase
Mikrowelle: Küche, warm, Essen
Vogelscheuche: Feld, Krähe, Stroh
Glatze: Haare, Kopf, kahl
Führerschein: Auto, Prüfung, fahren
Riesenrad: Jahrmarkt, drehen, hoch
Cowboy: Pferd, Hut, Westen
Seifenblase: pusten, platzen, Kinder
Hochzeit: Braut, Kleid, Ring
Selfie: Foto, Handy, selbst
Banane: gelb, Affe, krumm
Hexe: Besen, fliegen, Märchen
Kettensäge: Holz, Baum, laut
Surfbrett: Welle, Meer, stehen
Schluckauf: hicks, Luft, erschrecken
Kaktus: Wüste, Stachel, Pflanze
Astronaut: Weltall, Rakete, Mond
Friseur: Haare, schneiden, Schere
Roboter: Maschine, Metall, Technik
Schlafwandler: Nacht, gehen, träumen
Popcorn: Kino, Mais, salzig
Dinosaurier: ausgestorben, T-Rex, Urzeit
Muskelkater: Sport, Schmerz, Training
Gefängnis: Gitter, Verbrecher, Zelle
Sandburg: Strand, Eimer, bauen
Drache: Feuer, fliegen, Ritter
Zeitmaschine: Zukunft, Vergangenheit, reisen
Kopfstand: Kopf, verkehrt, Yoga
Faultier: langsam, Baum, schlafen
Schatzkarte: Pirat, X, suchen
Opernsänger: Bühne, singen, laut
Geisterbahn: Grusel, Jahrmarkt, erschrecken
Hängematte: liegen, Baum, Garten
Skelett: Knochen, Körper, tot
Ohrwurm: Lied, Kopf, Musik
Flugzeug: fliegen, Pilot, Himmel
Leuchtturm: Licht, Meer, Schiff
Schildkröte: Panzer, langsam, Tier
Blitz: Donner, Gewitter, hell
Gespenst: Geist, Laken, spuken
!Stripperin: Stange, ausziehen, tanzen
!Kondom: Verhütung, Gummi, Sex
!Knutschfleck: Hals, saugen, rot
!Handschellen: Polizei, fesseln, Bett
!Quickie: schnell, Sex, kurz
!Nacktbaden: See, ausziehen, schwimmen
!Katerfrühstück: Alkohol, Morgen, Essen
!Domina: Peitsche, Leder, Herrin
!Dessous: Unterwäsche, Spitze, sexy
!Orgasmus: kommen, Höhepunkt, Sex
!Dreier: drei, Sex, Personen
!Nacktfoto: schicken, Handy, Bild
!Swingerclub: Paare, tauschen, Sex
!Kotzen: Übelkeit, Alkohol, Mund
!Bordell: Geld, Sex, Haus
!Vibrator: brummen, Batterie, Spielzeug
`;
/* Flaggen: h/v = Streifen, x = Nordisches Kreuz, p = Schweizer Kreuz */
const FK = { r: '#d52b1e', w: '#fff', b: '#003da5', k: '#111', g: '#fcd116', n: '#007a3d', o: '#ff8200', l: '#4189dd', d: '#9e3039' };
C.flaggen = {};
`Deutschland h krg;Österreich h rwr;Niederlande h rwb;Russland h wbr;Bulgarien h wnr;Ungarn h rwn;Estland h lkw;Litauen h gnr;Polen h wr;Ukraine h bg;Jemen h rwk;Armenien h rbo;Gabun h ngb;Sierra Leone h nwl;Kolumbien h ggbr;Lettland h ddwdd;Mauritius h rbgn;Thailand h rwbbwr;Costa Rica h bwrrwb;Frankreich v bwr;Italien v nwr;Irland v nwo;Belgien v kgr;Rumänien v bgr;Nigeria v nwn;Elfenbeinküste v own;Mali v ngr;Guinea v rgn;Peru v rwr;Japan h w disc r;Bangladesch h n disc r;Palau h l disc g;Laos h rbbr disc w;Niger h own disc o;Vietnam h r star g;Somalia h l star w;Ghana h rgn star k;Burkina Faso h rn star g;Senegal v ngr star n;Kamerun v nrg star g;Schweden x bg;Finnland x wb;Dänemark x rw;Norwegen x rwb;Island x bwr;Schweiz p r;Tschechien h wr tri b;Sudan h rwk tri n;Bahamas h lgl tri k;Kuba h bwbwb tri r`
  .split(';').forEach((s) => { const m = s.match(/^(.+?) ([hvxp]) (\w+)(?: (disc|star|tri) (\w))?$/); C.flaggen[m[1]] = m.slice(2); });
function flagSVG(name) {
  const f = C.flaggen[name]; if (!f) return '';
  const [t, cs, ex, ec] = f, W = 90, H = 60; let s = '';
  if (t === 'h') [...cs].forEach((c, i) => { s += `<rect y="${i * H / cs.length}" width="${W}" height="${H / cs.length + 0.3}" fill="${FK[c]}"/>`; });
  if (t === 'v') [...cs].forEach((c, i) => { s += `<rect x="${i * W / cs.length}" width="${W / cs.length + 0.3}" height="${H}" fill="${FK[c]}"/>`; });
  if (t === 'x') { s = `<rect width="${W}" height="${H}" fill="${FK[cs[0]]}"/><path d="M0 30H90M33 0V60" stroke="${FK[cs[1]]}" stroke-width="13"/>`; if (cs[2]) s += `<path d="M0 30H90M33 0V60" stroke="${FK[cs[2]]}" stroke-width="6"/>`; }
  if (t === 'p') s = `<rect width="${W}" height="${H}" fill="${FK[cs[0]]}"/><path d="M45 12V48M27 30H63" stroke="#fff" stroke-width="12"/>`;
  if (ex === 'disc') s += `<circle cx="45" cy="30" r="${name === 'Niger' ? 7 : name === 'Laos' ? 12 : 17}" fill="${FK[ec]}"/>`;
  if (ex === 'star') { const r = /Vietnam|Somalia/.test(name) ? 17 : 10; s += `<polygon points="${Array.from({ length: 10 }, (_, i) => { const R = i % 2 ? r * 0.39 : r, a = Math.PI * (i / 5 - 0.5); return (45 + R * Math.cos(a)).toFixed(1) + ',' + (30 + R * Math.sin(a)).toFixed(1); }).join(' ')}" fill="${FK[ec]}"/>`; }
  if (ex === 'tri') s += `<polygon points="0,0 ${name === 'Sudan' ? 30 : 45},30 0,60" fill="${FK[ec]}"/>${name === 'Kuba' ? '<text x="5" y="37" font-size="20" fill="#fff">★</text>' : ''}`;
  return `<svg class="flag" viewBox="0 0 ${W} ${H}">${s}</svg>`;
}
/* Eigene Zeichnungen (100×100) */
C.bilder = {
  Haus: '<rect x="22" y="45" width="56" height="42" fill="#e8c39e"/><path d="M14 47 50 15 86 47Z" fill="#c0392b"/><rect x="43" y="62" width="15" height="25" fill="#6d4526"/><rect x="27" y="54" width="12" height="12" fill="#8cd3ff"/>',
  Schneemann: '<circle cx="50" cy="70" r="24" fill="#fff"/><circle cx="50" cy="34" r="16" fill="#fff"/><path d="M50 35 70 39 50 41Z" fill="#ff8200"/><rect x="36" y="4" width="28" height="15" fill="#222"/><rect x="29" y="17" width="42" height="5" fill="#222"/><circle cx="44" cy="30" r="2"/><circle cx="56" cy="30" r="2"/>',
  Fisch: '<ellipse cx="45" cy="50" rx="32" ry="20" fill="#ff9f43"/><path d="M72 50 95 32V68Z" fill="#e67e22"/><circle cx="28" cy="45" r="4"/><path d="M45 35Q58 50 45 65" fill="none" stroke="#fff" stroke-width="5"/>',
  Pilz: '<path d="M10 50Q50-15 90 50Z" fill="#d63031"/><rect x="38" y="50" width="24" height="38" rx="8" fill="#f5e6ca"/><circle cx="35" cy="34" r="6" fill="#fff"/><circle cx="58" cy="26" r="7" fill="#fff"/><circle cx="72" cy="42" r="4" fill="#fff"/>',
  Regenschirm: '<path d="M8 52Q50-18 92 52Z" fill="#8e44ad"/><path d="M50 50V82Q50 92 60 88" fill="none" stroke="#c9a27e" stroke-width="5"/>',
  Rakete: '<path d="M50 5Q72 30 66 70H34Q28 30 50 5Z" fill="#ecf0f1"/><path d="M34 55 18 78 36 72ZM66 55 82 78 64 72Z" fill="#e74c3c"/><circle cx="50" cy="36" r="8" fill="#3498db"/><path d="M40 72 50 96 60 72Z" fill="#f39c12"/>',
  Segelboot: '<path d="M12 68H88L74 86H26Z" fill="#8d5524"/><path d="M48 10V64H16Z" fill="#fff"/><path d="M54 20V64H82Z" fill="#ff6b6b"/><rect y="84" width="100" height="16" fill="#2980b9"/>',
  Eiswaffel: '<path d="M32 48H68L50 96Z" fill="#d9a066"/><circle cx="39" cy="38" r="16" fill="#ff9ff3"/><circle cx="61" cy="38" r="16" fill="#8d5524"/><circle cx="50" cy="22" r="16" fill="#fff3b0"/>',
  Brille: '<g fill="#8cd3ff" stroke="#eee" stroke-width="6"><circle cx="28" cy="50" r="19"/><circle cx="72" cy="50" r="19"/></g><path d="M46 48Q50 42 54 48M9 46 2 40M91 46 98 40" fill="none" stroke="#eee" stroke-width="5"/>',
  Sonnenblume: '<rect x="47" y="50" width="6" height="48" fill="#27ae60"/><g fill="#f1c40f"><circle cx="50" cy="16" r="12"/><circle cx="72" cy="25" r="12"/><circle cx="76" cy="48" r="12"/><circle cx="60" cy="63" r="12"/><circle cx="38" cy="63" r="12"/><circle cx="24" cy="48" r="12"/><circle cx="28" cy="25" r="12"/></g><circle cx="50" cy="40" r="19" fill="#6d4526"/>',
  Katze: '<path d="M22 12 42 30H58L78 12 82 58Q70 88 50 88T18 58Z" fill="#7f8c8d"/><circle cx="37" cy="50" r="6" fill="#2ecc71"/><circle cx="63" cy="50" r="6" fill="#2ecc71"/><path d="M45 62H55L50 68Z" fill="#ff9ff3"/><path d="M38 66 10 62M38 70 12 74M62 66 90 62M62 70 88 74" stroke="#eee" stroke-width="2"/>',
  Auto: '<path d="M5 62 18 58 30 38H66L80 58 95 62V74H5Z" fill="#e74c3c"/><circle cx="27" cy="74" r="11"/><circle cx="74" cy="74" r="11"/><path d="M33 43H47V57H26ZM52 43H63L72 57H52Z" fill="#8cd3ff"/>',
  Leuchtturm: '<path d="M38 28H62L70 92H30Z" fill="#fff"/><path d="M37 42H63L65 56H35ZM33 70H67L69 84H31Z" fill="#e74c3c"/><rect x="40" y="14" width="20" height="14" fill="#f1c40f"/><path d="M36 14 50 3 64 14Z" fill="#c0392b"/>',
  Kaktus: '<rect x="41" y="12" width="18" height="66" rx="9" fill="#27ae60"/><path d="M41 52H26V32M59 44H76V26" fill="none" stroke="#27ae60" stroke-width="12" stroke-linecap="round"/><path d="M30 74H70L64 96H36Z" fill="#c0693a"/>',
  Burger: '<path d="M12 42Q14 12 50 12T88 42Z" fill="#e0a050"/><rect x="10" y="44" width="80" height="8" fill="#2ecc71"/><rect x="12" y="52" width="76" height="14" rx="5" fill="#6d4526"/><path d="M12 52H88L70 62Z" fill="#f1c40f"/><rect x="12" y="68" width="76" height="16" rx="8" fill="#e0a050"/>',
  Pizza: '<path d="M50 94 10 20Q50 0 90 20Z" fill="#f1c40f"/><path d="M10 20Q50 0 90 20L86 30Q50 12 14 30Z" fill="#c68642"/><g fill="#c0392b"><circle cx="38" cy="38" r="7"/><circle cx="60" cy="40" r="7"/><circle cx="49" cy="64" r="7"/></g>',
  Glühbirne: '<circle cx="50" cy="38" r="30" fill="#ffe066"/><rect x="38" y="64" width="24" height="20" rx="4" fill="#95a5a6"/><path d="M40 70H60M40 77H60" stroke="#555" stroke-width="3"/><path d="M40 62V42L50 50 60 42V62" fill="none" stroke="#e67e22" stroke-width="3"/>',
  Uhr: '<circle cx="50" cy="50" r="42" fill="#fff" stroke="#2c3e50" stroke-width="7"/><path d="M50 50V22M50 50 70 60" stroke="#2c3e50" stroke-width="5"/><g fill="#e74c3c"><circle cx="50" cy="14" r="3"/><circle cx="86" cy="50" r="3"/><circle cx="50" cy="86" r="3"/><circle cx="14" cy="50" r="3"/></g>',
  Krone: '<path d="M10 78V28L32 50 50 18 68 50 90 28V78Z" fill="#f1c40f"/><rect x="10" y="74" width="80" height="11" fill="#d4a017"/><circle cx="50" cy="64" r="6" fill="#e74c3c"/><circle cx="28" cy="66" r="5" fill="#3498db"/><circle cx="72" cy="66" r="5" fill="#2ecc71"/>',
  Schlüssel: '<circle cx="26" cy="50" r="20" fill="none" stroke="#f1c40f" stroke-width="10"/><path d="M46 50H94M78 50V68M90 50V64" stroke="#f1c40f" stroke-width="10"/>',
  Heißluftballon: '<circle cx="50" cy="36" r="32" fill="#e74c3c"/><path d="M50 4Q28 36 50 68Q72 36 50 4" fill="#f1c40f"/><path d="M38 66 42 80M62 66 58 80" stroke="#eee" stroke-width="2"/><rect x="40" y="80" width="20" height="14" fill="#8d5524"/>',
  Gitarre: '<circle cx="36" cy="66" r="24" fill="#c0693a"/><circle cx="52" cy="46" r="17" fill="#c0693a"/><circle cx="40" cy="60" r="9" fill="#222"/><path d="M48 52 88 12" stroke="#8d5524" stroke-width="8"/><path d="M82 8 95 20" stroke="#8d5524" stroke-width="9"/>',
  Wassermelone: '<path d="M6 30H94Q88 84 50 84T6 30Z" fill="#27ae60"/><path d="M14 30H86Q80 75 50 75T14 30Z" fill="#ff5e6c"/><g fill="#222"><circle cx="34" cy="44" r="3"/><circle cx="50" cy="42" r="3"/><circle cx="66" cy="44" r="3"/><circle cx="42" cy="58" r="3"/><circle cx="58" cy="58" r="3"/></g>',
  Geist: '<path d="M20 90V42Q20 10 50 10T80 42V90L70 80 60 90 50 80 40 90 30 80Z" fill="#f5f6fa"/><ellipse cx="40" cy="42" rx="5" ry="8"/><ellipse cx="60" cy="42" rx="5" ry="8"/><ellipse cx="50" cy="62" rx="6" ry="8"/>',
  Marienkäfer: '<circle cx="50" cy="26" r="15" fill="#222"/><circle cx="50" cy="58" r="33" fill="#e74c3c"/><path d="M50 26V91" stroke="#222" stroke-width="4"/><g fill="#222"><circle cx="34" cy="48" r="6"/><circle cx="66" cy="48" r="6"/><circle cx="36" cy="72" r="6"/><circle cx="64" cy="72" r="6"/></g>',
  Pinguin: '<ellipse cx="50" cy="52" rx="30" ry="42" fill="#222"/><ellipse cx="50" cy="62" rx="19" ry="28" fill="#fff"/><circle cx="41" cy="28" r="5" fill="#fff"/><circle cx="59" cy="28" r="5" fill="#fff"/><path d="M44 36H56L50 45ZM30 92H46V96H30ZM54 92H70V96H54Z" fill="#f39c12"/>',
  Anker: '<circle cx="50" cy="15" r="9" fill="none" stroke="#bdc3c7" stroke-width="6"/><path d="M50 24V90M30 38H70M12 58Q16 90 50 90T88 58" fill="none" stroke="#bdc3c7" stroke-width="8"/>',
  Ampel: '<rect x="32" y="4" width="36" height="78" rx="9" fill="#2c3e50"/><circle cx="50" cy="19" r="10" fill="#e74c3c"/><circle cx="50" cy="43" r="10" fill="#f1c40f"/><circle cx="50" cy="67" r="10" fill="#2ecc71"/><rect x="46" y="82" width="8" height="18" fill="#7f8c8d"/>',
  Hai: '<path d="M4 58Q40 28 80 50L96 32V74L80 60Q40 84 4 58Z" fill="#7f8c8d"/><path d="M40 40 56 12 62 43Z" fill="#636e72"/><circle cx="20" cy="54" r="3"/><path d="M10 62 18 66 22 61 28 67 32 62 38 68" fill="none" stroke="#fff" stroke-width="3"/>',
  Würfel: '<rect x="14" y="14" width="72" height="72" rx="14" fill="#fff"/><g fill="#222"><circle cx="32" cy="32" r="7"/><circle cx="68" cy="32" r="7"/><circle cx="50" cy="50" r="7"/><circle cx="32" cy="68" r="7"/><circle cx="68" cy="68" r="7"/></g>',
};
const picSVG = (n) => `<svg viewBox="0 0 100 100">${C.bilder[n] || ''}</svg>`;
/* Aufbereiten */
(() => {
  const P = (l) => ({ a: l[0] === '!', t: l.replace(/^!/, '').trim() });
  let cat = '', cur = null;
  C.quiz = [];
  lines(C.quizRaw).forEach((l) => { if (l[0] === '#') { cat = l.slice(2); return; } const { a, t } = P(l), p = t.split('|').map((x) => x.trim()); C.quiz.push({ c: cat, q: p[0], o: p.slice(1), a }); });
  C.hl = [];
  lines(C.hlRaw).forEach((l) => { const { a, t } = P(l); if (t[0] === '#') C.hl.push(cur = { c: t.slice(2), a, items: [] }); else cur.items = t.split(';').map((x) => { const [n, v] = x.split('='); return [n, +v]; }); });
  const simple = (raw) => lines(raw).map(P);
  const pair = (raw) => simple(raw).map((x) => ({ a: x.a, p: x.t.split('|').map((y) => y.trim()) }));
  C.gedanke = simple(C.gedankeRaw); C.rang = simple(C.rangRaw); C.janein = simple(C.janeinRaw);
  C.skala = pair(C.skalaRaw); C.andere = pair(C.andereRaw); C.luege = pair(C.luegeRaw); C.oder = pair(C.oderRaw);
  C.imposter = simple(C.imposterRaw).map((x) => { const [c, w] = x.t.slice(2).split(':'); return { a: x.a, c, w: w.split(',').map((y) => y.trim()) }; });
  const list = (raw) => pair(raw).map((x) => ({ a: x.a, t: x.p[0].replace('# ', ''), l: x.p[1].split(',').map((y) => y.trim()) }));
  C.top = list(C.topRaw);
  C.ketten = list(C.kettenRaw.replace('Weihnachtslied-Tage und Wochentage: die Wochentage', 'Wochentage'));
  C.erkl = simple(C.erklRaw).map((x) => { const [w, f] = x.t.split(':'); return { a: x.a, w, f: f.split(',').map((y) => y.trim()) }; });
})();
