# Semantic Search (AI search in the Content Browser)

> Summary: a search mode in the UEFN Content Browser that finds assets by the meaning of their look and context: how indexing works and which types are covered, that asset data is sent to Fab.com to create captions (no opt-out), how to use it and how to call it from MCP.
> Applies to: UEFN v44.10 | Confidence: Official docs (checked 2026-12-17)

## Problem / Background
- Name search misses assets when names and tags do not match. Data leaves your machine, so check first on confidential islands.

## Solution

### 1. How it works
- The index holds AI-made captions, tags and embeddings (number sequences representing meaning). Queries are embedded too and close assets are listed with scores; hovering shows caption and tags.
- Fortnite assets come with a read-only index in UEFN and are searchable immediately. **Your project's assets are indexed separately** (`Saved\SemanticSearch\SearchIndex.bin` in the project). Supported types are indexed automatically on open and save.
- Indexing collects thumbnails, asset paths, classes and some metadata for AI captioning. **This data is sent to Fab.com to create captions and you cannot opt out.**
- When Fab.com is unreachable, matching against already indexed captions and tags is combined with normal search.

### 2. Coverage
- Indexed types: Static Mesh, Skeletal Mesh, Material, Material Instance, Texture.
- Other types and **licensed brand or partner IP assets are not indexed**; they appear by name match.

### 3. Usage
- Click the **AI** indicator right of the search bar (cyan when on; click again for normal search). The indexed count appears bottom right, and failures can be retried with refresh.
- Type ordinary words (wooden crate, glowing neon sign, low-poly rock). Folder, collection and class filters narrow the set before ranking.
- **Find Similar**: pick it from an asset's right-click menu to insert `/find-similar <asset path>`. By default only the current folder is searched. No results if the asset is not indexed.

### 4. From MCP
- `SemanticSearchToolset.SemanticSearchToolset` (Search and others) calls the same index.

## Anti-patterns
- Leaving automatic indexing on without checking, on an island with material that must not leave.
- Looking for brand assets with AI search (search by name).

## Related
- [McpCapabilityMatrix](McpCapabilityMatrix.md)
- Official documentation (checked 2026-12-17): [Semantic Search](https://dev.epicgames.com/documentation/fortnite/semantic-search-in-fortnite)
