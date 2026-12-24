# A little Christmas surprise for Anjali

A standalone HTML/CSS/JavaScript Christmas greeting. No build process, backend, database, or external library.

## Files
- `index.html` — password gateway and main page
- `style.css` — responsive styling and photograph treatment
- `script.js` — exact password check, image fallbacks, animated 3D-projected tree
- `assets/music.mp3` — **you supply this**. Choose a track you have permission to use. Music attempts to start after the correct password is submitted; if the browser blocks playback, use the Play music button. If missing, the button hides.
- `assets/photo.jpg` — **you supply this** (do not rename)

The photograph is intentionally **not** included or fabricated. Until added, the main page shows a labeled placeholder. The background will remain a dark forest color.

## Local testing
Double-click `index.html` and open it in a modern browser. Enter `Anjali` exactly. Other capitalization and trailing spaces fail. Use the browser's responsive device mode to inspect 375x812, 390x844, and 430x932. Reload to return to the gateway.

## GitHub Pages
1. Create a GitHub repository and upload `index.html`, `style.css`, `script.js` and the `assets` folder to the repository root.
2. In repository Settings > Pages, select **Deploy from a branch**, branch **main**, folder **/(root)**, and save.
3. Open the GitHub Pages URL shown in Settings > Pages after deployment. All references are relative, so a repository subpath is supported.

## Important
The password gate is visual only. It is not security. The photo and password can be found by anyone inspecting the public repository or downloaded files.

The tree uses a rotating perspective projection of individually shaded branches and ornaments on a canvas. This is a lightweight 3D-looking scene, not a Three.js mesh.
