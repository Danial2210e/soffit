// MapLibre loads its worker and styles by URL, so the files it needs are copied to /public after install.
import { copyFileSync, mkdirSync } from "node:fs";
mkdirSync("public/vendor", { recursive: true });
for (const f of ["maplibre-gl-worker.mjs", "maplibre-gl-shared.mjs", "maplibre-gl.css"]) copyFileSync(`node_modules/maplibre-gl/dist/${f}`, `public/vendor/${f}`);
