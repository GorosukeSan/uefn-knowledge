# epic_rarity

> Summary: The second highest rarity: epic, purple.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
Set `epic_rarity{}` in a [rarity_component](../rarity_component/README.md). `epic_rarity[Rank]` succeeds for epic and legendary only, which suits effects such as a special glow for the top two ranks.

Its color is (0.133, 0.040, 0.192) in linear values (v44.00). For Fortnite items, choose `Epic` from [FortniteRarities](../../Fortnite/FortniteRarities/README.md).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
epic_rarity<public> := class<allocates>(rare_rarity):
    Color<override>:color = external {}
```

- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Color` | `color` | The color of this rank. |
