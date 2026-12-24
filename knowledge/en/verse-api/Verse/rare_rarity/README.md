# rare_rarity

> Summary: The middle of the five rarities: rare, blue.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
Set `rare_rarity{}` in a [rarity_component](../rarity_component/README.md). "Play an effect for rare or better" is just `rare_rarity[Rank]`, because epic and legendary derive from this type.

Its color is (0.177, 0.097, 0.871) in linear values (v44.00). See [rarity](../rarity/README.md) for picking exactly rare.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
rare_rarity<public> := class<allocates>(uncommon_rarity):
    Color<override>:color = external {}
```

- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Color` | `color` | The color of this rank. |
