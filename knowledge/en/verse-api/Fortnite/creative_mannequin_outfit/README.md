# creative_mannequin_outfit

> Summary: A ready-made mannequin outfit from Fortnite. Use it to give everyone the same look or to try out changing outfits.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## How to use it
This dresses a character in the mannequin outfit.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /UnrealEngine.com/Characters/Cosmetics/Outfits }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

DressAsMannequin(Agent:agent):void =
    if (Loadout := Agent.GetFortCharacter[].GetEntity[].GetComponent[fort_cosmetic_loadout_component]):
        Loadout.SetCosmetic(OutfitCosmeticCategory, creative_mannequin_outfit)
```

If your own outfit does not show up, try this one instead. If the character turns into the mannequin, the code that applies it is fine and the problem is in your prefab or class.

## Behavior and notes
- Pass the class name, not `creative_mannequin_outfit{}`.
- Players return to their own look when they respawn. Apply it again after each respawn to keep it on.
- There is no function to take it off (v44.10).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# The Fortnite Creative mannequin outfit. To dress a Fortnite character in it, call SetCosmetic(OutfitCosmeticCategory, creative_mannequin_outfit) on the fort_cosmetic_loadout_component of the character's entity.
creative_mannequin_outfit<public> := class<concrete><final>(fort_outfit_cosmetic):
    Styles<override>:[(/UnrealEngine.com:)Characters.Cosmetics.cosmetic_style]castable_concrete_subtype((/UnrealEngine.com:)Characters.Cosmetics.cosmetic_prefab) = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Styles` | `[cosmetic_style]castable_concrete_subtype(cosmetic_prefab)` | The prefab for each style |

## Related
- [cosmetic_loadout_component](../../UnrealEngine/cosmetic_loadout_component/README.md)
- [Dress players in your own look](../../../uefn/03_UI_Presentation/CustomOutfitCosmetics.md)
