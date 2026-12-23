# Playspaces.GetPlayspaceForEntity

> Summary: Returns an associated `fort_playspace` for this entity.  * Fails if this entity is not in the scene, and therefore not associated with a playspace.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Playspaces`

## Declaration
```verse
# Returns an associated `fort_playspace` for this entity.  * Fails if this entity is not in the scene, and therefore not associated with a playspace.
(InEntity:entity).GetPlayspaceForEntity<native><public>()<transacts><decides>:fort_playspace
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.GetPlayspaceForEntity(...)` on a value of `entity`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetPlayspaceForEntity[] with the player character's entity, an entity put in the scene and one not put in → number of GetPlayers (1 with the device's GetPlayspace)` → `char=ok(players=1) inScene=ok(players=1) offScene=fail`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Fortnite.com/Playspaces }
using { /UnrealEngine.com/Temporary/Diagnostics }

getplayspaceforentity_example := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            Print("プレイスペース内のプレイヤー: {Playspace.GetPlayers().Length} 人")
```
