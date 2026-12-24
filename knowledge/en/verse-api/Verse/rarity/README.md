# rarity
> Summary: The base type of rarity values. All five rarities belong to it.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## The five steps
Each type inherits from the one to its left: `common_rarity` → `uncommon_rarity` → `rare_rarity` → `epic_rarity` → `legendary_rarity`. So `rare_rarity[Rank]` succeeds for epic and legendary too. To check for exactly rare, add `not epic_rarity[Rank]`.

Each one has a `Color` that you can use directly for the frame of an item. `rarity{}` and `common_rarity{}` share the same gray (v44.00).

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/SceneGraph }

# Makes an item frame in the color of its rarity
MakeFrame(Rank:rarity):color_block =
    color_block:
        DefaultColor := Rank.Color
        DefaultDesiredSize := vector2{X := 96.0, Y := 96.0}
```

The type is `<unique>`, so two values made with `epic_rarity{}` are not equal with `=`. Check the step with a cast.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
# Rarity may be used by gameplay and presentation systems to classify and rank things.
rarity<native><public> := class<castable><concrete><unique><allocates>:
    @editable
    Color<native><public>:color = external {}
```

- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Color` | `color` | The color of this step. |

## Related
- [rarity_component (attaching it to an entity)](../rarity_component/README.md)
