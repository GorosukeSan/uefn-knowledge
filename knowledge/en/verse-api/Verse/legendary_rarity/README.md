# legendary_rarity

> Summary: The highest rarity: legendary, gold.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
Set `legendary_rarity{}` in a [rarity_component](../rarity_component/README.md). It is the top of the five ranks starting at `common_rarity`, so among those `legendary_rarity[Rank]` succeeds only for legendary.

Mythic and exotic are not part of this set; choose them from [FortniteRarities](../../Fortnite/FortniteRarities/README.md). Its color is (0.584, 0.396, 0.060) in linear values (v44.00).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
legendary_rarity<public> := class<allocates>(epic_rarity):
    Color<override>:color = external {}
```

- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Color` | `color` | The color of this rank. |
