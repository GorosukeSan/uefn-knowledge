# Driving Canvas (generative AI cards) via MCP: lightening generated meshes and tidying UVs

> Summary: Canvas cards can be added, connected, run and exported entirely via MCP. How to tell which cards send to an external service, how to call without sending twice, how to reduce a generated mesh to about 1/10 of its triangles while keeping its look (Simplify Mesh → Create UVs → Transfer Textures), UV tidying and how to generate with good quality.
> Applies to: UEFN v44.00 | Confidence: Partially verified (sections without a marker: MCP runs, editor log and mesh measurements on v44.00)

## Problem / Background
- `RunCard` may send to an external service and use credits depending on the card type. The type list alone does not tell you.
- Generated meshes are heavy as is (for example a handheld tool: about 50,000 triangles, three 2048 textures, no collision), and UVs split into thousands of islands.

## Solution

### 1. Telling which cards send externally
A card whose `GetCardSchema` `settings` includes `Config.ServiceName` sends to an external service (Verified (v44.00): schema and the send count in the log after running).

| Sends externally | Computed on this PC |
|---|---|
| Generate Mesh / Image / Text / Texture / Topology / UVs, Isolate Object, Describe Image | Create UVs, Simplify Mesh, Transfer Textures, Create LODs, Create Collision, Mesh Settings, Image Grid, Text |

- `Generate UVs` (external) and `Create UVs` (this PC), and `Generate Topology` (external) and `Simplify Mesh` (this PC), have similar names.
- `Subcanvases` cards (Prompt to Mesh and so on) show empty settings but may contain generation (Unverified).
- `preferred` in `ListCardActions` recommends external cards first.
- `RefineCard` defaults `bRun` to true; omitting it sends immediately (tool schema). With `bRun: false` only the card is added and nothing is sent (Verified (v44.00)).
- Before spending credits, check the estimate and balance in the editor log when you place a generation card (`LogIncludedModels … [Credits] Estimate`).
- Write prompts in English. Japanese was rejected after sending with `Prompts must be written in English`.

### 2. Never send twice
- Do not apply automatic retry on communication failure to `RunCard` of external cards. A timeout can still have sent and be running.
- Keep a list of card types allowed to run and stop everything else. Do not treat unknown cards as safe.
- Compare the count of `GenerateSubmitted` in the log before and after to see whether it was really sent.
- A card that failed once may return `the Card did not start a run` and not send. A new card with the same input worked (Partially verified (once)).

### 3. Lightening steps (local computation only)
1. Export the generation result with `SaveCardToContent` and re-add it with `AddCardsFromAssets`.
2. `Simplify Mesh` (`TargetTriangleCount`) → `Create UVs` → `Transfer Textures` (connect the original mesh to `SourceMesh`).
3. Export and scale to the in-game size.
4. `Create Collision` → `Create LODs` → export → `SaveAsset`.

Example (one tool):

| | As generated | After the steps |
|---|---|---|
| Triangles | 53,321 | 5,015 (LOD 2,506 / 1,252) |
| Vertices | 59,128 | 6,285 |
| Textures | 2048 × 3 | 1024 × 3 |
| Collision | none | 4 convex hulls |

About 15 seconds of computation in total. Side by side with the same orientation and lighting, only rounded rims look slightly more angular (Partially verified (visual check of two stills)). A target of 5,000 triangles looks almost the same, 2,000 makes edges clearly angular, and 800 breaks the shape (Verified (v44.00): measurement and captures).

### 4. Tidying UVs
| Method | Triangles | Islands | Area used | Seam length | Vertices |
|---|---|---|---|---|---|
| As generated | 53,321 | 5,978 | 40% | 23% | 59,128 |
| Reduce only (`bClearUVs: False`) | 5,010 | 1,860 | 33% | 41% | — |
| Reduce → `Create UVs` | 5,015 | 879 | 70% | 25% | 6,285 |
| Rebuild into one skin → `Create UVs` | 5,000 | 182 | 70% | 14% | 4,097 |
| Rebuild into one skin → GeometryScript PatchBuilder | 5,000 | 53 | 67% | 11% | 3,921 |

- The island count comes from the shape more than unwrap settings. With overlapping parts, holes or split edges, every setting gave 780 to 880 islands. `StretchPriority`, `TextureSpacePriority` and `SeamPriority` only changed scoring weights for this shape; the chosen UVs were the same. A higher score does not mean better UVs.
- To rebuild into one skin use GeometryScript `apply_mesh_morphology` (CLOSE, 0.8% of length) → `apply_mesh_solidify` (grid 220) → smooth → remove small fragments → reduce. Reducing without closing gaps left splits at thin tube ends.
- Too few PatchBuilder islands stretches. Reopening with `recompute_mesh_u_vs` made area ratio variance worse.
- **Fewer islands does not mean better looks.** Up close, 879 and 79 islands were indistinguishable (Partially verified (visual)). What matters is vertex count and ease of hand painting.
- For angular tools, "reduce → Create UVs" gives cleaner edges. Use rebuilding for things you will repaint or with overlapping parts.

### 5. Caveats
- **Color transfers only when `SourceMesh` is an asset exported by Canvas.** With a duplicate or your own mesh it reports success but BaseColor is 1×1 and only normals are baked (Verified (v44.00): texture size measured in three cases, and white in captures). Scale after baking.
- `MaxHulls` of `Create Collision` applies per disconnected part (one case gave 50 hulls for 4). Rebuilding with `set_convex_decomposition_collisions` gave the requested number.
- `Create LODs` `LODCount`: levels that cannot be reduced are not made or are nearly identical to the previous one. Count after export.
- **Generated-content markers change.** A direct export has `Provenance.Generative: true`; after other cards it is `Provenance.Source: Converted`, `Generative: false`, and duplicating removes it. Record separately whether generative AI was used instead of relying on the marker, and do not edit markers by hand.
- Exporting to the same path right after deleting the asset fails with `An asset already exists`. Use another name.
- A card with results cannot change its input or settings. Add a new card to try other values.
- A string starting with `error:` may be returned without `isError`. Check both.
- `ListBackends` `generatorType` is `Image` / `Mesh` / `Text`. `ChainCards` connects matching ports when names are empty.
- `GetCardImages` only works for cards with results.
- Intermediate results remain in the project's `__CanvasObjects__`. Check references before deleting.
- Capturing a mesh right after export shows coarse mips and looks like a failed bake. Call `set_force_mip_levels_to_be_resident`, wait a few seconds and fix LOD to 0.

### 6. Rebuilding procedurally from a generated mesh (v44.00, Partially verified (one tool))
1. Export the result and get vertices with GeometryScript `copy_mesh_from_static_mesh` → `get_all_vertex_positions`.
2. Get the axis by joining the centers of the end rings and correct the tilt (generated objects are not aligned).
3. The median distance from the axis at regular intervals gives the profile of a solid of revolution. Measure widths per height for handles.
4. Assemble from revolutions, boxes, tubes and extrusions. Put color, roughness and metalness into vertex colors (zero textures).
5. Capture from six directions at the same size, orientation and lighting and compare silhouette overlap.
- Gains: change dimensions and color per part, no UV seams. Losses: organic edges and fine paint texture are hard.
- `append_simple_extrude_polygon` flips faces and breaks bevels when points are clockwise. Make them counter-clockwise using signed area.

### 7. Generating with good quality (v44.00, Partially verified (three subjects))
1. Make a front image (orthographic, one object, plain, even lighting, no shadows). For long objects use the side as the front.
2. From that image make back, left and right images one at a time, describing only what is visible from that direction (naming hidden parts gets them drawn in).
3. Check all four by eye before passing to `GenerateMesh`. `LeftImage` is the object's own left (right side when seen from the front). Reversed it raises no error but front and back patterns swap.
4. There are several models; compare on a small subject first.
- Feeding one angled image tilts the solid in some models. Shadow colors from dark lighting bake into the paint.
- A single front image does not fix depth (a box came out thin). Transparent glass can turn black; request opaque and change the material later.
- To control the shape, make a rough one, capture four directions, have the images redrawn and feed them in.
- `CreateLODs` switches early by default; adjust with `set_lod_screen_sizes`. The origin of a generated object is at its center, so raise floor objects by half their height.
- Content checks may reject (`prohibited content`). Do not rephrase to get through; make it another way.

## Anti-patterns
- Automatically retrying `RunCard` of external cards.
- Using a duplicated mesh as `SourceMesh` of `Transfer Textures`.
- Judging generative AI use only from the markers.

## Related
- [McpConnectionAndCallSafety](McpConnectionAndCallSafety.md), [McpWriteVerification](McpWriteVerification.md)
