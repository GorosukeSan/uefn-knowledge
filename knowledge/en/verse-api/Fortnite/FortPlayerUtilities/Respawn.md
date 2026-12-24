# FortPlayerUtilities.Respawn

> Summary: Respawns the character for `InAgent` at the provided `RespawnPosition` and applies the yaw of `RespawnRotation`.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/FortPlayerUtilities`

## Declaration
```verse
# Respawns the character for `InAgent` at the provided `RespawnPosition` and applies the yaw of `RespawnRotation`.
(InAgent:agent).Respawn<native><public>(RespawnPosition:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, RespawnRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts>:void

@available {MinUploadedAtFNVersion := 4400}
# Respawns the character for `InAgent` at the translation of `RespawnTransform` and applies the yaw of its rotation.
(InAgent:agent).Respawn<native><public>(RespawnTransform:(/Verse.org/SpatialMath:)transform)<transacts>:void
```

- Overloads: 2

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.Respawn(...)` on a value of `agent`
- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Behavior in the editor
- v44.00: `Respawn(current position + 200 forward) on a living player → position` → `before=(L=-3.283064,U=102.849461,F=-245.795120) after=(L=-10.700413,U=161.942686,F=-45.795120) sameChar=t`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/FortPlayerUtilities }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }

# Respawns the agent's character at the given position.
respawn_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Character := Agent.GetFortCharacter[]):
            Transform := Character.GetTransform()
            Agent.Respawn(Transform.Translation, Transform.Rotation)
```
