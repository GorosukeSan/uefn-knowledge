# cosmetic_category

> Summary: A slot for something a character wears. Each slot holds one item, and putting on a new one replaces the old.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Characters/Cosmetics`

## How to use it
For Fortnite characters, use `OutfitCosmeticCategory`, the slot for outfits. Pass it to `SetCosmetic` on [cosmetic_loadout_component](../cosmetic_loadout_component/README.md). This puts an outfit on only when the slot is empty.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Characters/Cosmetics }
using { /UnrealEngine.com/Characters/Cosmetics/Outfits }

DressIfEmpty(Loadout:cosmetic_loadout_component, Outfit:castable_concrete_subtype(cosmetic)):void =
    if (Loadout.CosmeticLoadout[OutfitCosmeticCategory]):
        # Already wearing something
    else:
        Loadout.SetCosmetic(OutfitCosmeticCategory, Outfit)
```

## Behavior and notes
Making a category of your own does not change a Fortnite character. Categories other than outfits are ignored with a warning in the log.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# A slot in a cosmetic loadout. Categories are unique, named, module-level instances compared by identity.
cosmetic_category<native><public> := class<unique><final><allocates>:
    # The display name of this category.
    Name<public>:message

    # The full description of this category.
    Description<public>:message
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Name` | `message` | Display name |
| `Description` | `message` | Description |

## Related
- [cosmetic_loadout_component](../cosmetic_loadout_component/README.md)
- [Outfits](../Outfits/README.md)
