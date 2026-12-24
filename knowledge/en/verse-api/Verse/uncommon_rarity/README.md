# uncommon_rarity

> Summary: The second lowest rarity: uncommon, green.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
Set `uncommon_rarity{}` in `Rarity` of a [rarity_component](../rarity_component/README.md). `uncommon_rarity[Rank]` also succeeds for rare and above, so it alone expresses "everything except common".

Its color is a deep green, (0.083, 0.176, 0.024) in linear values (v44.00). See [rarity](../rarity/README.md) for comparing ranks.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
uncommon_rarity<public> := class<allocates>(common_rarity):
    Color<override>:color = external {}
```

- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Color` | `color` | The color of this rank. |
