# Outfits (module)

> Summary: The module that holds `OutfitCosmeticCategory`, the slot for outfits.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Characters/Cosmetics/Outfits`

## How to use it
Pass it as the first argument of `SetCosmetic`. It needs its own `using` line in addition to `Cosmetics`.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /UnrealEngine.com/Characters/Cosmetics }
using { /UnrealEngine.com/Characters/Cosmetics/Outfits }

WearMannequin(Loadout:cosmetic_loadout_component):void =
    Loadout.SetCosmetic(OutfitCosmeticCategory, creative_mannequin_outfit)
```

## Values
| Name | Type | Description |
| --- | --- | --- |
| `OutfitCosmeticCategory` | `cosmetic_category` | The slot for outfits |

## Related
- [cosmetic_loadout_component](../cosmetic_loadout_component/README.md)
- [cosmetic_category](../cosmetic_category/README.md)
