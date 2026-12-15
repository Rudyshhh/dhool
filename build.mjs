import * as e from 'esbuild'; import fs from 'node:fs'; const en = ['src/still.js', 'src/app.js', 'src/film.js'].filter(f => fs.existsSync(f));
await e.build({ entryPoints: en, outdir: 'web', bundle: true, format: 'esm', minify: true, external: ['module', 'fs', 'path', 'url', 'crypto', 'worker_threads', 'node:*'], define: { 'process.env.NODE_ENV': '"production"' }, logLevel: 'warning' });
fs.copyFileSync('node_modules/@mujoco/mujoco/mujoco.wasm', 'web/mujoco.wasm');
