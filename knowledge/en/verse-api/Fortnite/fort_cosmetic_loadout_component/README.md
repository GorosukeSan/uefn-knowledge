# fort_cosmetic_loadout_component

> Summary: Dresses the Fortnite character linked to this entity with the loadout's outfit, using the full Fortnite character customization. Players are re-dressed in place on top of their own loadout, which is left untouched. NPCs spawned by fort_npc_component are re-dressed in place, and their later spawns wear the outfit. This component requires linking to a Fortnite character.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Characters`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Dresses the Fortnite character linked to this entity with the loadout's outfit, using the full Fortnite character customization.
# Players are re-dressed in place on top of their own loadout, which is left untouched.
# NPCs spawned by fort_npc_component are re-dressed in place, and their later spawns wear the outfit.
# This component requires linking to a Fortnite character.
fort_cosmetic_loadout_component<native><public> := class<final><epic_internal>((/UnrealEngine.com:)Characters.Cosmetics.cosmetic_loadout_component):
```

- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Behavior in the editor
(Unverified)
