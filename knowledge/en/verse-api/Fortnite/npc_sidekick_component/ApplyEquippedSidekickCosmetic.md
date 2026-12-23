# npc_sidekick_component.ApplyEquippedSidekickCosmetic

> Summary: Apply the look and customizations of agent's currently equipped Sidekick to this Sidekick NPC. This will fail if the NPC does not use the FortniteSidekick cosmetic look or if the given agent does not have a Sidekick equipped in their locker.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/AI`

## Declaration
```verse
# Apply the look and customizations of agent's currently equipped Sidekick to this Sidekick NPC.
# This will fail if the NPC does not use the FortniteSidekick cosmetic look or if the given agent does not have a Sidekick equipped in their locker.
ApplyEquippedSidekickCosmetic<native><public>(Agent:agent)<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Notes
- Fails if the NPC does not use a FortniteSidekick cosmetic, or if `Agent` has no sidekick equipped in the locker.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/AI }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

applyequippedsidekickcosmetic_example := class<final_super>(component):
    ApplyTo(Agent:agent):void =
        if (Sidekick := Entity.GetComponent[npc_sidekick_component]):
            if (Sidekick.ApplyEquippedSidekickCosmetic[Agent]):
                Print("装備中のサイドキックの見た目を適用した")
```
