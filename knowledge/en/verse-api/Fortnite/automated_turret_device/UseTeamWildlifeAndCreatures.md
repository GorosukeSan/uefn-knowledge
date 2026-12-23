# automated_turret_device.UseTeamWildlifeAndCreatures

> Summary: Set the turret to the Wildlife & Creatures team. * Only usable if `Possible Targets` is not set to `Everyone`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Set the turret to the Wildlife & Creatures team.
# * Only usable if `Possible Targets` is not set to `Everyone`.
UseTeamWildlifeAndCreatures<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `UseTeamWildlifeAndCreatures → set back with SetTeam(P)` → `no error`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# タレットを野生動物・クリーチャーのチームにする。
useteamwildlifeandcreatures_example := class(creative_device):
    @editable
    Target:automated_turret_device = automated_turret_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.UseTeamWildlifeAndCreatures()
```
