# Fit an island of scanned assets within the memory budget (techniques from a sample template)

> Summary: Tiling high-detail scanned assets as they are uses up the memory budget on textures. The official sample island Shadows of the Abbey uses tiny color textures plus detail textures packing four surfaces each, reusable kits and per-quality lighting, reaching a 172 MB download (less than half the 400 MB limit) with handheld and mobile support.
> Applies to: UEFN v44.10

## Problem / Background
- Each scanned asset has its own high-resolution textures (color, normal, roughness, AO), so covering an island with them runs out of memory.
- The techniques and numbers on this page come from the official page of the sample island.

## Solution

### 1. Split each surface into two layers (textures)
- **LF texture**: a tiny image per surface holding only the overall color (16x16 to 128x128, a few KB). This island has 163.
- **Overlay texture**: details such as cracks, grain and wear as one grayscale channel, **packing four surfaces into R, G, B and A** (42 textures).
- One parent material combines the two layers. Color is detail over the LF color; roughness is computed from color and overlay (range set by a min and max value); normals add fine tiling on top of the mesh normal. AO and moss masks baked into vertex color save textures.
- Detail fades out beyond about 40 m, leaving only the LF color. One Material Parameter Collection changes this distance for all materials.
- On mobile, real-time lighting is replaced by fake lighting that blends ground and sky colors using vertex color information.
- Result: 439 textures for the whole island. Except for the sky they are 1024x1024 or smaller, mostly 512x512 or smaller.

### 2. Multiply with kits and instances (meshes and materials)
- 306 meshes are placed 12,747 times. Variation comes from **material instances**, not new textures: a new wall look is one instance and a few tiny LF textures.
- Underground rooms have two layers. The shell (walls, floors, ceilings) uses simple pieces on a 512-unit grid (a wall is a 12-polygon box), and detail comes from decorations (columns, arches, stairs, about 970) placed off grid. The polygon budget goes where people look.
- Wall looks share one material family, projected in world space to hide seams.
- A wood kit (beams, boards, poles) shares one wood texture set and is assembled in the level, then merged into single meshes. Tint and moss are changed with instance switches.
- Damage, moss, mud and leaks are decals (351), adding no geometry.
- Meshes use Nanite, but for devices without Nanite they average about 1,400 triangles with a maximum of 50,000 and have hand-made LODs. Low and Medium skip the most detailed LOD.

### 3. Cheap rain, sea, ground, trees and light
- **Rain**: split into a small rain volume that follows the player (about 960 particles) and hand-placed Niagara effects (gutters, roof edges, doorways, ground). The following rain is one VFX Spawner moved by Verse 20 times a second. Indoors, mutator zones move the spawner far away, leaving falling drops to finish, and turn it off after 1.8 seconds. Hand-placed effects have collision and sorting off and are culled at 25-50 m. Heavy GPU effects run only on High and above.
- **Wetness**: material instance values (roughness range, floor water level and so on) instead of extra textures.
- **Sea**: not the UE water system but tiled planes with an opaque custom material. No refraction or translucency; four Gerstner waves through World Position Offset, ripples from two scrolling normals, and shallow/deep color by wave height. Shoreline foam is detected with distance fields.
- **Ground**: one landscape material (only grass, forest and mud layers are painted; cliffs are automatic by slope). Puddles appear automatically in mud on low flat ground.
- **Trees and grass**: trees use Nanite (10,000-12,000 triangles; about 30,000 for the hero tree) with wind computed in the material (no texture; vertex paint pins trunk and roots). Each grass type has one 512x512 atlas. Small dense grass casts no shadows and is thinned on low quality.
- **Light**: instead of bounce light, small shadowless short-range point lights plus a raised indirect lighting intensity. Moonlight shafts are volumetric scattering from spot lights aimed into fog. Flicker is one Light Function material (`LF_LightFlicker`; LF here means light function) that varies rhythm by position.

### 4. Switch lighting by quality level
- Build two lighting setups and switch automatically by Global Illumination Quality with the **Lighting Scalability Manager** (Content Browser, All > Fortnite > Lighting > Tools). Place it in the level, add actors to its list in Details and choose the quality levels (Low to Cinematic) at which each appears. Refresh Scalability applies it in the editor.
- High and above versus Low/Medium: bright versus dim moonlight, real-time sky light versus a fixed blue tint, volumetric versus non-volumetric fog, high versus standard bloom with adjusted exposure. Designing them separately keeps low quality from looking like the same scene with features removed. Check on several devices.
- The moon is a cool blue directional light with Source Angle 50 degrees (default 0.5) for soft shadows. Per-zone color grading stacks zone volumes over a global post process volume.
- Low dense fog is made with "fog cards", slowly drifting sprites (20-30 per effect). Low and Medium use an unlit version with half the count.

## Anti-patterns
- Laying out scanned assets with their original textures (several MB more per asset).
- Using a single lighting setup for all quality levels (low quality looks like a degraded version).
- Raining particles over the whole island (around the player is enough).

## Related
- [Lighting, Exposure and Per-Quality Switching](LightingAndNonLumen.md)
- [Checklist for Things That Disappear, Get Coarse or Go Dark on Mobile](MobileRenderingChecklist.md)
- Official: [Shadows of the Abbey](https://dev.epicgames.com/documentation/fortnite/shadows-of-the-abbey-island-in-fortnite)
