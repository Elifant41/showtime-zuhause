# Showtime Zuhause – Einrichtung

## 1. Firebase (einmalig, ca. 10 Minuten)

1. https://console.firebase.google.com öffnen → **Projekt hinzufügen** → z. B. `showtime-zuhause`. Google Analytics: aus.
2. **Authentication** → **Jetzt starten** → **Anmeldemethode** → **Anonym** → aktivieren → Speichern.
3. **Realtime Database** → **Datenbank erstellen** → Standort **Belgien (europe-west1)** → **im gesperrten Modus** starten.
   (Nicht „Firestore“ – das ist etwas anderes.)
4. Dort im Reiter **Regeln** alles löschen, den Inhalt von `database.rules.json` einfügen → **Veröffentlichen**.
5. Zahnrad → **Projekteinstellungen** → unten **Meine Apps** → Symbol **</>** → Name eingeben → registrieren (ohne Hosting).
6. Die angezeigten Werte in `firebase-config.js` eintragen, also `null` ersetzen:

   ```js
   window.FIREBASE_CONFIG = {
     apiKey: '…',
     authDomain: '…',
     databaseURL: 'https://….europe-west1.firebasedatabase.app',
     projectId: '…',
     appId: '…',
   };
   ```
   Fehlt `databaseURL` in der Anzeige, steht sie oben auf der Seite der Realtime Database.

## 2. Online stellen (GitHub Pages)

1. Neues öffentliches Repository `showtime-zuhause` anlegen, alle Dateien hochladen (Ordner `icons` nicht vergessen).
2. **Settings → Pages → Deploy from a branch → main → / (root) → Save**.
3. Nach 1–2 Minuten läuft es unter `https://DEIN-NAME.github.io/showtime-zuhause/`.

## 3. Spielen

- **iPad/PC:** Seite öffnen → **Dieses Gerät ist die Bühne**. Per AirPlay auf den TV spiegeln.
- **Handys:** QR-Code scannen, Namen eingeben, fertig.
- **Discord:** Bühne am PC öffnen, Browserfenster **mit Ton** streamen, Code oder Link in den Chat. Vorher „Ort: Discord“ wählen.
- **Host:** „Jemand ist Host“ → die Person antippen. Sie tritt ganz normal mit ihrem Handy bei und bekommt dort Lösungen und Steuerung.

Die Bühne muss während des Spiels offen bleiben. Wird sie neu geladen, geht es mit der aktuellen Runde weiter.
