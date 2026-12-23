# roly_poly.SetFrightened

> Summary: Set the Frightened status of the Roly Poly. * Setting to true will frighten the Roly Poly. * Setting to false will soothe the Roly Poly. * An 'agent' can be provided and will be passed back as the signaled events 'agent'. * Depending on the state the Roly Poly is in, it may take a few seconds for the FrightenedEvent to be signaled. Ex. When a player is in the Roly Poly, it will buck the player and enter the frightened state when it lands on solid ground.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Set the Frightened status of the Roly Poly.
# * Setting to true will frighten the Roly Poly.
# * Setting to false will soothe the Roly Poly.
# * An 'agent' can be provided and will be passed back as the signaled events 'agent'.
# * Depending on the state the Roly Poly is in, it may take a few seconds for the FrightenedEvent to be signaled. Ex. When a player is in the Roly Poly, it will buck the player and enter the frightened state when it lands on solid ground.
SetFrightened<public>(Frightened:logic, Agent:?agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetFrightened(true) → 3 seconds → SetFrightened(false) → 3 seconds: FrightenEvent and SootheEvent (spawner side) and GetTransform (near the spawner?) → Dismiss → GetActiveRolyPoly` → `roly=(6600.000000,4200.000000,22.928784) spawner=(6600.000000,4200.000000,0.000000) old=(6600.000000,4200.000000,22.928784) verse=(L=-4200.000000,U=22.928784,F=6600.000000) | after true ev=fright | after false ev=fright,soothe | disable active=0`

## Notes
- Depending on the state, it can take a few seconds until `FrightenedEvent` is notified (if a player is riding, the player is thrown off when it lands on the ground and it becomes frightened).

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Game }
using { /Fortnite.com/Characters }

setfrightened_example := class(creative_device):
    @editable
    Spawner:roly_poly_spawner_device = roly_poly_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Spawner.Spawn()
        if (Poly := Spawner.GetActiveRolyPoly[]?):
            Poly.SetFrightened(true, false)
```
