# @strandedowl/score-ring

React-Komponente: zeigt einen Wert als animierten Kreisring (z. B. Punktestand).
Veröffentlicht auf **GitHub Packages**.

## Installation

GitHub Packages verlangt auch zum Installieren ein Token (Personal Access Token classic mit `read:packages`).

`.npmrc` im Projekt:
```
@strandedowl:registry=https://npm.pkg.github.com
```

Einmalig anmelden (Benutzername + Token als Passwort):
```bash
npm login --scope=@strandedowl --auth-type=legacy --registry=https://npm.pkg.github.com
npm install @strandedowl/score-ring
```

## Verwendung

```jsx
import ScoreRing from '@strandedowl/score-ring';

<ScoreRing value={9} maxvalue={12} label="Punkte" />
```

| Prop       | Typ    | Default   | Beschreibung                     |
|------------|--------|-----------|----------------------------------|
| `value`    | number | –         | aktueller Wert                   |
| `maxvalue` | number | –         | Wert, bei dem der Ring voll ist  |
| `size`     | number | `120`     | Durchmesser in px                |
| `stroke`   | number | `12`      | Ringdicke in px                  |
| `color`    | string | `#e8590c` | Ringfarbe                        |
| `label`    | string | –         | Text unter der Zahl (optional)   |

## Build & Publish

```bash
npm install
npm run build        # erzeugt dist/score-ring.js (ESM) und dist/score-ring.cjs
npm login --scope=@strandedowl --auth-type=legacy --registry=https://npm.pkg.github.com
npm publish          # Ziel kommt aus publishConfig.registry
```
