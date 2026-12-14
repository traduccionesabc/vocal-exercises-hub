# VocalHub — Biblioteca Multi-Canal de Ejercicios de Canto

Aplicación web en React + Vite + TypeScript diseñada para organizar, buscar, filtrar y practicar ejercicios vocales de distintos canales de YouTube bajo una **taxonomía pedagógica universal de 11 categorías**.

Incluye **7 canales integrados** (**826 vídeos** y **101 listas temáticas**):

- **Dots Singing (`@DotsSinging`)** — 343 vídeos y 34 listas
- **Jeff Rolka (`@JeffRolka`)** — 258 ejercicios vocales guiados al piano/guitarra y 42 listas
- **Clases de canto DREKXEL (`@clasesdecantoDREKXEL`)** — 77 calentamientos, rutinas y ejercicios guiados en español y 11 listas
- **Saher Galt (`@SaherGalt`)** — 69 prácticas interactivas de riffs/runs, afinación, lectura cantada, armonías y ritmo + 5 listas
- **Cheryl Porter Vocal Coach (`@CherylPorterVocalCoach`)** — 38 ejercicios/workouts vocales y 1 lista
- **Dr Dan's Voice Essentials (`@DrDanRobinson`)** — 21 calentamientos, enfriamientos y ejercicios y 6 listas
- **Areh (`@Areh`)** — 20 escalas, calentamientos y ejercicios guiados en español y 2 listas

## Categorías universales (pensadas para crecer con cualquier canal)

1. **Rutinas y Calentamientos** (*Full Warm-Ups & Routines*)
2. **Respiración y Apoyo** (*Breathing & Breath Support*)
3. **Resonancia y SOVT** (*Resonance, Placement & SOVT*)
4. **Voz de Pecho y Graves** (*Chest Voice & Low Register*)
5. **Voz de Cabeza y Falsete** (*Head Voice, Falsetto & Whistle*)
6. **Voz Mixta y Pasaje** (*Mixed Voice, Passaggio & Bridging*)
7. **Agilidad, Rango y Escalas** (*Agility, Range Extension & Scales*)
8. **Riffs, Runs e Improvisación** (*Riffs, Runs, Melisma & Jazz/Blues*)
9. **Vocales, Dicción y Expresión** (*Vowels, Onset, Diction & Vibrato*)
10. **Oído Musical y Solfeo** (*Ear Training, Solfege & Theory*)
11. **Consejos, Herramientas y Repertorio** (*Tips, Tools & Repertoire*)

## Cómo ejecutar la app

```bash
npm install
npm run dev
```

Para compilar a producción (PWA):

```bash
npm run build
```

Para generar el archivo único portable (`portable/vocalhub.html`, sin servidor):

```bash
npm run build:portable
```

## Publicar y compartir en cualquier dispositivo

### 1. Archivo único portable (listo ya)
Usa [portable/vocalhub.html](portable/vocalhub.html) (~665 KB). Puedes subirlo a Google Drive, enviarlo por WhatsApp/Telegram o guardarlo en el móvil y abrirlo en cualquier navegador sin instalar ni configurar nada.

### 2. GitHub Pages (URL pública permanente + PWA instalable)
El repositorio incluye el workflow automático `.github/workflows/deploy-pages.yml`:

```bash
git add .
git commit -m "feat: initial VocalHub multi-channel release"
git remote add origin https://github.com/<TU_USUARIO>/vocal-exercises-hub.git
git push -u origin main
```

Luego en GitHub: **Settings → Pages → Source: GitHub Actions**. Quedará publicada en `https://<TU_USUARIO>.github.io/vocal-exercises-hub/` y podrás instalarla en iOS/Android con **"Añadir a pantalla de inicio"**.

### 3. Firebase Hosting (`*.web.app` + PWA instalable)
La configuración está lista en `firebase.json`:

```bash
npx -y firebase-tools@latest login
npx -y firebase-tools@latest use --add
npm run build
npx -y firebase-tools@latest deploy --only hosting
```

## Cómo añadir nuevos canales de canto en el futuro

Tienes **dos caminos**:

1. **Directamente desde la interfaz web**: pulsa **"Añadir canal / vídeo"** para crear un nuevo canal, añadir vídeos individuales o pegar listas completas (`URL | Título | Duración`). El clasificador bilingüe (ES/EN) detecta automáticamente categoría, tipo de voz, nivel y etiquetas técnicas. Puedes exportar e importar tu biblioteca en JSON.
2. **Como módulo integrado en código**:
   - Crea `src/data/channels/<nombre-canal>.ts` exportando un `ChannelBundle`.
   - Impórtalo en `src/data/channels/index.ts` dentro de `BUILT_IN_CHANNEL_BUNDLES`.
