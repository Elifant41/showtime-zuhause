'use strict';
/* Quiz-Tafel: je Kategorie genau 5 Fragen, von leicht nach schwer. "!#" = 18+. Frage | richtig | falsch | falsch | falsch */
C.tafelRaw = `
# 🍕 Fressnarkose
Aus welchem Land stammt Sushi? | Japan | China | Korea | Thailand
Welcher Käse gehört klassisch auf die Pizza Margherita? | Mozzarella | Gouda | Feta | Emmentaler
Woraus wird Hummus hauptsächlich gemacht? | Kichererbsen | Linsen | Kidneybohnen | Sesamkörnern
Welche Nuss steckt in echtem Nougat nach deutscher Art? | Haselnuss | Cashew | Erdnuss | Paranuss
Wie heißt die Maßeinheit für Chilischärfe? | Scoville | Brix | Kelvin | Mohs
# 🐙 Viecher, die keiner bestellt hat
Wie viele Beine hat eine Spinne? | Acht | Sechs | Zehn | Zwölf
Wie heißt das Junge vom Schwein? | Ferkel | Fohlen | Kitz | Welpe
Welches Säugetier legt Eier? | Schnabeltier | Opossum | Gürteltier | Biber
Wie viele Mägen bzw. Magenkammern hat eine Kuh? | Vier | Zwei | Drei | Sechs
Welches Tier kann nach Verletzungen seine Gliedmaßen und sogar Herzgewebe nachbilden? | Axolotl | Maulwurf | Igel | Chamäleon
# 🗺️ Verlaufen, verfahren, verloren
Auf welchem Kontinent liegt Ägypten? | Afrika | Asien | Europa | Südamerika
Was ist die Hauptstadt von Kanada? | Ottawa | Toronto | Montreal | Vancouver
An wie viele Länder grenzt Deutschland? | Neun | Sieben | Acht | Zehn
Welches Land ist vollständig von Südafrika umschlossen? | Lesotho | Eswatini | Botswana | Malawi
Was ist die Hauptstadt von Kasachstan? | Astana | Almaty | Taschkent | Bischkek
# 👑 Könige, Kriege, Katastrophen
Wer war der erste Präsident der USA? | George Washington | Abraham Lincoln | Thomas Jefferson | John Adams
In welchem Jahr begann der Zweite Weltkrieg? | 1939 | 1936 | 1941 | 1914
Wie viele Ehefrauen hatte Heinrich VIII.? | Sechs | Vier | Acht | Drei
Welche Stadt wurde 79 n. Chr. vom Vesuv verschüttet? | Pompeji | Karthago | Syrakus | Ravenna
In welchem Jahr wurde der Westfälische Frieden geschlossen? | 1648 | 1618 | 1555 | 1701
# 🚀 Zu den Sternen und zurück
Welcher Planet heißt der Rote Planet? | Mars | Venus | Jupiter | Merkur
Wer betrat als Zweiter den Mond? | Buzz Aldrin | Michael Collins | Alan Bean | Pete Conrad
Wie lange braucht das Sonnenlicht ungefähr zur Erde? | 8 Minuten | 8 Sekunden | 1 Stunde | 1 Tag
Zu welchem Planeten gehört der Mond Titan? | Saturn | Jupiter | Neptun | Uranus
Wie heißt der nach der Sonne nächste bekannte Stern? | Proxima Centauri | Sirius | Beteigeuze | Wega
# 🎸 Krach und Kuschelrock
Welches Instrument hat schwarze und weiße Tasten? | Klavier | Geige | Trompete | Harfe
Welche Band hat den Sänger Till Lindemann? | Rammstein | Die Toten Hosen | Scorpions | Die Ärzte
Wer komponierte „Für Elise“? | Beethoven | Mozart | Bach | Chopin
Welche Band veröffentlichte „The Dark Side of the Moon“? | Pink Floyd | Led Zeppelin | Deep Purple | The Doors
Wie viele Sinfonien vollendete Beethoven? | Neun | Sieben | Zwölf | Fünf
# 🎥 Das Buch war besser
Wer ist Lukes Vater in Star Wars? | Darth Vader | Yoda | Han Solo | Obi-Wan Kenobi
Wie heißt der Löwenkönig, Vater von Simba? | Mufasa | Scar | Rafiki | Zazu
Wer schrieb „Der Herr der Ringe“? | J. R. R. Tolkien | C. S. Lewis | George R. R. Martin | Terry Pratchett
Wer spielte den Joker in „The Dark Knight“? | Heath Ledger | Joaquin Phoenix | Jack Nicholson | Jared Leto
Welcher Film gewann als erster den Oscar als bester Film? | Wings | Metropolis | Sunrise | Cimarron
# 🧪 Explodiert das?
Wofür steht H₂O? | Wasser | Sauerstoff | Salz | Helium
Welches Element hat das Symbol Fe? | Eisen | Fluor | Blei | Francium
Welchen pH-Wert hat reines Wasser bei 25 °C? | 7 | 0 | 5 | 14
Welches ist das leichteste Element? | Wasserstoff | Helium | Lithium | Sauerstoff
Welches Element hat die Ordnungszahl 79? | Gold | Silber | Platin | Quecksilber
# 💀 Was dein Körper so treibt
Womit pumpt der Körper Blut? | Herz | Lunge | Leber | Niere
Wie viele Milchzähne hat ein vollständiges Kindergebiss? | 20 | 24 | 28 | 32
Welches Vitamin bildet die Haut bei Sonnenlicht? | Vitamin D | Vitamin C | Vitamin A | Vitamin K
Wo im Körper liegt der kleinste Knochen? | Im Ohr | In der Nase | Im Zeh | Im Finger
Welche Zellen transportieren Sauerstoff im Blut? | Erythrozyten | Leukozyten | Thrombozyten | Lymphozyten
# 💻 Haben Sie es aus- und eingeschaltet?
Wofür steht „www“? | World Wide Web | World Web Wide | Wide World Web | Web World Wide
Wie viele Bit hat ein Byte? | 8 | 4 | 10 | 16
Wer gründete Microsoft zusammen mit Paul Allen? | Bill Gates | Steve Jobs | Steve Wozniak | Larry Page
Welche Dezimalzahl ist binär 1010? | 10 | 8 | 12 | 20
Wer schrieb im 19. Jahrhundert ein frühes Programm für eine Rechenmaschine? | Ada Lovelace | Marie Curie | Grace Hopper | Mary Shelley
# 🎮 Nur noch eine Runde
Welches Tier ist Sonic? | Igel | Fuchs | Hase | Maulwurf
Wie heißt der Held in „The Legend of Zelda“? | Link | Zelda | Ganon | Epona
Welches Pokémon hat die Nummer 1 im Pokédex? | Bisasam | Pikachu | Glumanda | Schiggy
Wer erfand Tetris? | Alexei Paschitnow | Shigeru Miyamoto | Hideo Kojima | Nolan Bushnell
Wie hieß der Held aus „Donkey Kong“ ursprünglich? | Jumpman | Hammerman | Plumber | Climber
# ⚽ Sofa-Sportler
Wie viele Minuten dauert eine Fußballhalbzeit regulär? | 45 | 30 | 40 | 60
In welcher Sportart gibt es einen Aufschlag und ein Ass? | Tennis | Rudern | Judo | Turnen
Wie viele Spieler hat ein Volleyballteam auf dem Feld? | Sechs | Fünf | Sieben | Acht
Wer gewann die Fußball-WM der Männer 2014? | Deutschland | Argentinien | Spanien | Brasilien
In welcher Stadt fanden 1896 die ersten Olympischen Spiele der Neuzeit statt? | Athen | Paris | London | Rom
# 🏛️ Griechischer Wein
Wie heißt der griechische Göttervater? | Zeus | Hades | Apollon | Ares
Was verwandelt Medusa alle, die sie ansehen? | Zu Stein | Zu Gold | Zu Staub | Zu Schweinen
Was bewacht der Höllenhund Kerberos? | Die Unterwelt | Den Olymp | Troja | Das Orakel
Wer musste ewig einen Stein den Berg hinaufrollen? | Sisyphos | Tantalos | Prometheus | Atlas
Wie heißt der Fährmann der Toten? | Charon | Hermes | Thanatos | Orpheus
# 🇩🇪 Typisch deutsch
Welche Farben hat die deutsche Flagge? | Schwarz, Rot, Gold | Schwarz, Weiß, Rot | Rot, Weiß, Gold | Schwarz, Blau, Gold
Wie viele Bundesländer gibt es? | 16 | 14 | 15 | 18
Was feiert man am 3. Oktober? | Tag der Deutschen Einheit | Mauerfall | Reformationstag | Tag der Arbeit
In welcher Stadt sitzt das Bundesverfassungsgericht? | Karlsruhe | Berlin | Kassel | Leipzig
Wann trat das Grundgesetz in Kraft? | 1949 | 1945 | 1955 | 1990
# 🥨 Sachsen, wo die Schönen wachsen
Was ist die Hauptstadt von Sachsen? | Dresden | Leipzig | Chemnitz | Zwickau
Welche Dresdner Kirche wurde 2005 nach Wiederaufbau geweiht? | Frauenkirche | Kreuzkirche | Hofkirche | Dreikönigskirche
Welches Gebirge liegt bei Dresden an der Elbe? | Elbsandsteingebirge | Harz | Rhön | Taunus
Wie hieß Chemnitz von 1953 bis 1990? | Karl-Marx-Stadt | Leninstadt | Ernst-Thälmann-Stadt | Stalinstadt
Welcher sächsische Kurfürst hieß „der Starke“? | August | Moritz | Johann | Albert
# 🤡 Denglisch & Fremdwörter
Was heißt „Handy“ auf Englisch im Alltag? | Mobile phone | Handphone | Hand call | Pocket caller
Was bedeutet „become“? | Werden | Bekommen | Kommen | Behalten
Was ist ein Palindrom? | Vorwärts und rückwärts gleich | Ein Zungenbrecher | Ein Gegensatz | Ein Reim
Was ist ein Euphemismus? | Beschönigung | Übertreibung | Widerspruch | Wortspiel
Was bedeutet „prokrastinieren“? | Aufschieben | Vorhersagen | Beschleunigen | Protestieren
# 🔢 Mathe-Trauma
Was ist 7 mal 8? | 56 | 54 | 63 | 48
Was ist die Quadratwurzel aus 144? | 12 | 14 | 11 | 16
Wie groß ist die Winkelsumme im Dreieck? | 180° | 90° | 360° | 270°
Welche Zahl ist die einzige gerade Primzahl? | 2 | 4 | 0 | 6
Welche Zahl folgt: 1, 1, 2, 3, 5, 8, 13, …? | 21 | 18 | 20 | 26
# 📚 Weltliteratur in unter 8 Sekunden
Wer schrieb „Faust“? | Goethe | Schiller | Kafka | Brecht
Wie heißen Shakespeares tragische Liebende aus Verona? | Romeo und Julia | Tristan und Isolde | Hero und Leander | Faust und Gretchen
In was verwandelt sich Gregor Samsa? | Ungeziefer | Wolf | Baum | Vogel
Wer schrieb „1984“? | George Orwell | Aldous Huxley | Ray Bradbury | H. G. Wells
Wer schrieb „Schuld und Sühne“? | Dostojewski | Tolstoi | Tschechow | Puschkin
# 🎨 Kunst oder kann das weg?
Was schnitt sich Vincent van Gogh ab? | Ohr | Finger | Zeh | Nasenspitze
In welchem Museum hängt die „Mona Lisa“? | Louvre | Prado | Uffizien | Tate Modern
Wer malte „Der Schrei“? | Edvard Munch | Gustav Klimt | Egon Schiele | Paul Klee
Welcher Künstler malte zerfließende Uhren? | Salvador Dalí | Pablo Picasso | René Magritte | Joan Miró
Wer reichte 1917 ein Urinal als Kunstwerk ein? | Marcel Duchamp | Man Ray | Andy Warhol | Joseph Beuys
# 💰 Reich und pleite
Wie heißt die Währung in Japan? | Yen | Won | Yuan | Baht
Wie viele Cent hat ein Euro? | 100 | 10 | 50 | 1000
Wofür steht der „Bulle“ an der Börse? | Steigende Kurse | Fallende Kurse | Insolvenz | Dividende
In welcher Stadt sitzt die Europäische Zentralbank? | Frankfurt | Brüssel | Luxemburg | Straßburg
Was war Opfer der Spekulationsblase in Holland um 1637? | Tulpenzwiebeln | Windmühlen | Käse | Pfeffer
# 🚗 Brumm brumm
Welche Farbe hat das oberste Ampellicht? | Rot | Gelb | Grün | Weiß
Welche Automarke hat vier Ringe? | Audi | BMW | Opel | Skoda
Woher kommt die Marke Volvo? | Schweden | Deutschland | Frankreich | Japan
Wie viel Promille sind in der Probezeit in Deutschland erlaubt? | 0,0 | 0,3 | 0,5 | 0,8
Wer unternahm 1888 die erste Fernfahrt mit dem Automobil? | Bertha Benz | Gottlieb Daimler | Henry Ford | Rudolf Diesel
# 🎄 Feste feiern
An welchem Tag ist Heiligabend? | 24. Dezember | 25. Dezember | 6. Dezember | 31. Dezember
Wer bringt an Ostern die Eier? | Osterhase | Nikolaus | Christkind | Zahnfee
Welches Gemüse höhlt man an Halloween aus? | Kürbis | Zucchini | Rettich | Melone
Wie viele Kerzen hat ein Chanukka-Leuchter samt Dienerkerze? | Neun | Sieben | Acht | Zwölf
Wann wurde das erste Münchner Oktoberfest gefeiert? | 1810 | 1710 | 1871 | 1918
# 🕵️ True Crime light
Wie heißt der Partner von Sherlock Holmes? | Dr. Watson | Hastings | Poirot | Moriarty
Welcher Serienmörder trieb 1888 in London sein Unwesen? | Jack the Ripper | Zodiac | Son of Sam | Ted Bundy
Wofür wurde Al Capone verurteilt? | Steuerhinterziehung | Mord | Bankraub | Entführung
Auf welcher Insel lag das Gefängnis „The Rock“? | Alcatraz | Rikers Island | Robben Island | Elba
Wie hieß der nie gefasste Flugzeugentführer von 1971? | D. B. Cooper | John Dillinger | Frank Abagnale | Ronnie Biggs
# 🦖 Ausgestorben wie dein Liebesleben
Welcher Dino ist der berühmteste Fleischfresser? | Tyrannosaurus rex | Triceratops | Stegosaurus | Brachiosaurus
Was tötete vermutlich die Dinos? | Asteroideneinschlag | Sintflut | Seuche | Säbelzahntiger
Welches Tier ist mit Mammuts eng verwandt? | Elefant | Nashorn | Bison | Nilpferd
Auf welcher Insel lebte der Dodo? | Mauritius | Madagaskar | Neuseeland | Sri Lanka
In welchem Erdzeitalter lebte der T. rex? | Kreide | Trias | Jura | Perm
# 🍹 Bar jeder Vernunft
Woraus wird Wein gemacht? | Trauben | Hopfen | Reis | Agaven
Welches Land ist für Guinness bekannt? | Irland | Schottland | Belgien | USA
Was kommt in einen klassischen Gin Tonic? | Gin und Tonic Water | Gin und Cola | Gin und Wermut | Gin und Bier
Welche Zutat macht den Moscow Mule scharf? | Ginger Beer | Chili | Pfeffer | Meerrettich
Aus welcher Region muss echter Champagner stammen? | Champagne | Burgund | Bordeaux | Elsass
!# 🔞 Bienchen und Blümchen
Wozu benutzt man ein Kondom? | Verhütung | Hautpflege | Muskelaufbau | Zahnreinigung
Wie heißt der männliche Samenerguss in der Fachsprache? | Ejakulation | Ovulation | Menstruation | Erektion
Welches Hormon gilt als wichtigstes männliches Sexualhormon? | Testosteron | Progesteron | Insulin | Melatonin
Wie heißt die operative Sterilisation des Mannes? | Vasektomie | Appendektomie | Zirkumzision | Kastration
Seit welchem Jahr ist die Antibabypille in Westdeutschland erhältlich? | 1961 | 1951 | 1971 | 1981
!# 🔞 Versaut, aber gebildet
Nach welcher Zahl ist eine gegenseitige Oralsexstellung benannt? | 69 | 42 | 88 | 99
Wie nennt man jemanden ohne sexuelle Anziehung zu anderen? | Asexuell | Bisexuell | Pansexuell | Heterosexuell
Nach wem ist der Sadismus benannt? | Marquis de Sade | Sadko | Sadie Adler | Sadat
Nach wem ist der Masochismus benannt? | Leopold von Sacher-Masoch | Jean Masoch | Marco Maso | Masaccio
Wer veröffentlichte 1948 einen berühmten Report über das Sexualverhalten des Mannes? | Alfred Kinsey | Sigmund Freud | Oswalt Kolle | William Masters
!# 🔞 Nachtschicht
Wie heißt das Verschicken erotischer Nachrichten? | Sexting | Catfishing | Trolling | Doxing
Wofür steht „FWB“? | Friends with benefits | Fun with boys | Free weekend bed | First wild ball
Wie heißt das Pariser Varieté mit der roten Mühle? | Moulin Rouge | Crazy Horse | Lido | Folies Bergère
Welcher Verleger gründete den „Playboy“? | Hugh Hefner | Larry Flynt | Bob Guccione | Rupert Murdoch
Wer zierte das erste Playboy-Cover 1953? | Marilyn Monroe | Bettie Page | Brigitte Bardot | Jayne Mansfield
!# 🔞 Tierisch versaut
Womit locken Pfauen Weibchen an? | Schwanzfedern | Gesang | Geschenken | Höhlenbau
Welches Tier frisst das Männchen manchmal beim Sex? | Gottesanbeterin | Marienkäfer | Schmetterling | Heuschrecke
Was haben Schnecken wie die Weinbergschnecke? | Beide Geschlechter | Kein Geschlecht | Drei Geschlechter | Wechselndes Geschlecht je Monat
Wie viele Penisse haben männliche Schlangen? | Zwei | Einen | Drei | Keinen
Womit stechen sich Weinbergschnecken beim Vorspiel? | Liebespfeilen | Zähnen | Fühlern | Dornen
!# 🔞 Kater-Biologie
Was ist das klassische Symptom eines Katers? | Kopfschmerzen | Fieber | Haarausfall | Husten
Welches Organ baut Alkohol hauptsächlich ab? | Leber | Niere | Magen | Milz
In welches giftige Zwischenprodukt wird Alkohol abgebaut? | Acetaldehyd | Methanol | Aceton | Ammoniak
Welches Hormon hemmt Alkohol, sodass man öfter muss? | Antidiuretisches Hormon | Insulin | Adrenalin | Oxytocin
Wie viel Promille baut ein Körper grob pro Stunde ab? | 0,1 bis 0,2 | 0,5 bis 0,6 | 1,0 | 0,01
`;
C.tafel = [];
lines(C.tafelRaw).forEach((l) => {
  const a = l[0] === '!', t = l.replace(/^!/, '');
  if (t[0] === '#') C.tafel.push({ t: t.slice(2), a, qs: [] });
  else { const p = l.split('|').map((x) => x.trim()); C.tafel[C.tafel.length - 1].qs.push({ q: p[0], o: p.slice(1) }); }
});
