# Landing Page (React/Vite)

Diese Seite stammt aus Coriginals und ist mit Coriginals verbunden: Anmeldungen, Besuche und Vergleiche laufen
weiter über Coriginals.

```sh
npm install
npm run dev      # Vorschau auf http://localhost:5173
npm run build    # fertige Dateien in dist/
```

## Was du ändern darfst
- Texte in `src/content.json`, Gestaltung in `src/theme.css` und den Komponenten unter `src/sections/`.

## Was drin bleiben muss
- Die Zeile mit `/e/c.js` in `index.html` (Zählung und Anmeldung).
- Das Formular mit `data-lp-form="signup"` und der Einwilligungstext (Nachweis nach Art. 7 DSGVO).
- Die Markierungen `data-lp-section` und `data-lp-slot` (unsichtbar; damit lernt Coriginals und testet Texte).
- `lp.json`: damit wird eine geänderte Seite in Coriginals eine neue Fassung dieser Seite.

Kommt die Seite über GitHub zurück, baut Coriginals sie und legt sie als Vorschau an. Live geht sie erst per Klick.
Für KI-Werkzeuge wie Cursor oder Bolt: Texte stehen gesammelt in `src/content.json`.
