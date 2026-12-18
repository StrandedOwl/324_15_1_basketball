# M324 – React-Package erstellen, publizieren und einbinden

Andrin Heinis · 5IA23b · 18.12.2026

## 1. Vorgehen (Recherche-Essenz)

1. **Komponente isolieren:** Die Komponente kommt in ein eigenes Projekt (`score-ring/`) mit eigenem `package.json`.
2. **Als Library bauen:** Vite im *Library Mode* (`build.lib`) bündelt `src/index.js` nach `dist/` (ESM `score-ring.js` und CommonJS `score-ring.cjs`).
   `react` ist **external** und nur als `peerDependency` deklariert, damit das einbindende Projekt *seine* React-Version verwendet (sonst gäbe es zwei React-Kopien und Hook-Fehler).
3. **package.json für Publikation:** `main`, `module` und `exports` zeigen auf `dist/`. `files: ["dist"]` sorgt dafür, dass nur der Build publiziert wird. `prepublishOnly` baut automatisch vor dem Publizieren.
4. **Lokal testen:** `npm pack` erzeugt genau das Archiv, das ausgeliefert würde. Mit `npm install ./score-ring/strandedowl-score-ring-1.0.0.tgz` lässt es sich vor dem Publizieren testen.
5. **Publizieren auf GitHub Packages:**
   - Der Name muss mit dem GitHub-Benutzer gescoped sein: `@strandedowl/score-ring`.
   - `package.json` enthält `"publishConfig": { "registry": "https://npm.pkg.github.com" }`.
   - `.npmrc` leitet den Scope auf GitHub um: `@strandedowl:registry=https://npm.pkg.github.com`.
   - Die Anmeldung läuft über ein Personal Access Token (classic) mit `write:packages`.
6. **Einbinden:** `npm install @strandedowl/score-ring` → landet in `node_modules`, dann `import ScoreRing from '@strandedowl/score-ring'`. Auch zum Installieren braucht es bei GitHub Packages ein Token (`read:packages`).

## 2. Mein React-Package: `@strandedowl/score-ring`

Komponente `ScoreRing`: zeigt einen Punktestand als animierten Kreisring (SVG, Inline-Styles, daher kein CSS-Import nötig).

| Prop | Typ | Beschreibung |
|---|---|---|
| `value` / `maxvalue` | number | aktueller Wert / Wert für vollen Ring |
| `size`, `stroke`, `color`, `label` | optional | Grösse, Dicke, Farbe, Beschriftung |

Struktur:
```
score-ring/
├── package.json      (name, exports, files, peerDependencies)
├── vite.config.js    (Library Mode, react external)
└── src/
    ├── index.js      (Export)
    └── ScoreRing.jsx (Komponente)
```

![`score-ring/package.json`: Scope-Name, `exports`, `publishConfig` (GitHub Packages) und `files`](screenshots/01_score-ring_package-json.png)

![`npm run build` im Ordner `score-ring`: Vite erzeugt `dist/score-ring.js` (ESM) und `dist/score-ring.cjs`](screenshots/02_score-ring_build.png)

## 3. Publiziertes Package

```bash
cd score-ring
npm login --scope=@strandedowl --auth-type=legacy --registry=https://npm.pkg.github.com
npm whoami --registry=https://npm.pkg.github.com   # StrandedOwl
npm publish                                       # + @strandedowl/score-ring@1.0.0
npm view @strandedowl/score-ring version          # 1.0.0
```

Benutzername ist der GitHub-Benutzer, Passwort das Token (wird nie im Projekt gespeichert).

![Package `score-ring` auf der GitHub-Packages-Seite von StrandedOwl](screenshots/03_github_packages.png)

Nach dem Publizieren war das Package zuerst *Private* (Screenshot). Danach wurde es unter *Package settings → Change visibility* auf **public** gestellt, damit Lehrer und Lernpartner es sehen und installieren können.

## 4. Eigenes Package im Basketball-Projekt

`.npmrc` im Projekt: `@strandedowl:registry=https://npm.pkg.github.com`

```bash
npm install @strandedowl/score-ring@latest
```

In `package.json` steht danach `"@strandedowl/score-ring": "^1.0.0"` statt dem lokalen Archiv (`file:score-ring/strandedowl-score-ring-1.0.0.tgz`). `npm run build` und `npm run lint` laufen ohne Fehler.

`src/components/Team.jsx`:
```jsx
import ScoreRing from '@strandedowl/score-ring';
...
<ScoreRing value={points} maxvalue={maxpoints} label="Punkte" />
```

![`package.json` der App: `@strandedowl/score-ring` mit Versionsnummer aus GitHub Packages](screenshots/04_app_package-json.png)

![Laufende App (`npm run dev`): ScoreRing unter jedem Team zeigt die Punkte](screenshots/05_app_scorering.png)

## 5. Package vom Lernpartner

```bash
npm install <package-des-lernpartners>
```

```jsx
import PartnerComponent from '<package-des-lernpartners>';
```

> 📷 *Screenshot: `package.json` mit dem Partner-Package + App mit der Partner-Komponente*
