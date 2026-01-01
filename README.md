# Hick's Law Experiment Demo

This is a jsPsych Hick's Law experiment with 3/5/7-choice blocks, auto-saved CSV data, and a simple shape/key mapping.

## Structure
- index.html: Entry point loading jsPsych via CDN and hooking in styles/scripts.
- script.js: Experiment logic (init jsPsych, 7-shape pool, block generator, full timeline).
- style.css: Shape rendering (circle, square, triangle, diamond, star, hexagon, heart) and layout.
- data/: Placeholder folder for exported CSV data.

## Run locally
1. Open index.html in VS Code.
2. Start a static server (e.g., Live Server) and open the page.
3. Keep the keyboard in English layout; check Console (F12) for errors.
4. After finishing, a CSV named hicks_law_results.csv is downloaded automatically.

## Next steps
- Tune repetitions per block inside createHickBlock.
- Swap or add shapes/keys in fullStimuliSet.
- Style tweaks for visibility or larger targets as needed.
