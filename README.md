# Anime Pilot — interactive web lab

Mobile and desktop mode. The original MIT-licensed mainline project is unchanged. The Pages branch builds on its procedural character, textures, rigs, expressions, and animation clips.

- Auto quality uses the full mesh on WebGL desktops and a 91,668-triangle mesh on phones or WebGL-limited browsers. High/Lite can be chosen manually.
- MediaPipe Face and Pose Landmarker runs on the device, loading the inference assets only when needed; photos are never sent to a server.
- 29 facial/body controls, manual reference markers, and GNM neutral/shaped OBJ proportion transfer (not the GNM neural predictor itself). GNM data is generated externally, e.g. from Google's official model under Apache 2.0: https://github.com/google/GNM.
- Development overlay lives in development/. To rebuild, copy its contents over a checkout of the original source, run npm ci, npm run bake, node web/lod.mjs, then npm run build. Copy the runtime JS chunks and CSS to Pages and gzip/split both GLB models as needed. Mobile and high mesh buffers are served separately.

- Damped localized secondary-motion springs for the chest and hips, independently adjustable, with a shared firmness control. Sparse mesh updates work in both rendering modes and preserve fit geometry.
