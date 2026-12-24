# cosmetic_loadout_component

> Summary: Holds what a character is wearing. Use `SetCosmetic` to change it.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Characters/Cosmetics`

## How to use it
Fortnite characters already have `fort_cosmetic_loadout_component`, which is built on this. This dresses a player in a team outfit.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /UnrealEngine.com/Characters/Cosmetics }
using { /UnrealEngine.com/Characters/Cosmetics/Outfits }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

DressForTeam(Agent:agent, TeamOutfit:castable_concrete_subtype(cosmetic)):void =
    if (Loadout := Agent.GetFortCharacter[].GetEntity[].GetComponent[fort_cosmetic_loadout_component]):
        Loadout.SetCosmetic(OutfitCosmeticCategory, TeamOutfit)
```

Find it on the character's `entity` and pass the outfit as a class. Players return to their own look when they respawn, so call this after every respawn.

## Behavior and notes
- You cannot add this to a character yourself. Use the one it already has.
- There is no function to take something off (v44.10), so replace it with another outfit.
- To dress players from the start, fill in `CosmeticLoadout` on a prefab based on [fort_player_character](../../Fortnite/fort_player_character/README.md).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Lives on the base character entity
cosmetic_loadout_component<native><public> := class<final_super><epic_internal>(component):
    @editable
    var<private> CosmeticLoadout<native><public>:[cosmetic_category]castable_concrete_subtype(cosmetic) = external {}

    # Put NewCosmetic in Category, replacing whatever occupied it.
    SetCosmetic<final><native><public>(Category:cosmetic_category, NewCosmetic:castable_concrete_subtype(cosmetic)):void

    # Applies the authored loadout through the same path a runtime change takes.
    OnAddedToScene<override>():void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `CosmeticLoadout` | `[cosmetic_category]castable_concrete_subtype(cosmetic)` | What is worn in each slot |

## Functions
| Function | Description |
| --- | --- |
| `SetCosmetic` | Puts an item in a slot, replacing what was there |

## Related
- [cosmetic](../cosmetic/README.md)
- [cosmetic_category](../cosmetic_category/README.md)
- [Dress players in your own look](../../../uefn/03_UI_Presentation/CustomOutfitCosmetics.md)
