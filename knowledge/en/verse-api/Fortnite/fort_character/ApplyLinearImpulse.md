# fort_character.ApplyLinearImpulse

> Summary: Apply a linear impulse to a ‘fort_character’ with units in Newton*seconds. Will not do anything if physics is disabled.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
# Apply a linear impulse to a ‘fort_character’ with units in Newton*seconds. Will not do anything if physics is disabled.
ApplyLinearImpulse<public>(LinearImpulse:(/Verse.org/SpatialMath:)vector3):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v43.12, in the editor): `ApplyLinearImpulse of 50000 upward → velocity after 0.1 seconds` → `v0=(L=0.000000,U=0.000000,F=0.000000) v1=(L=0.000000,U=0.000000,F=0.000000)`
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `While falling, push sideways with SetLinearVelocity / ApplyLinearImpulse (mass × 1000) / ApplyForce (5 frames)` → both the velocity reading and the position difference stayed 0. On the characters of this island it did not move either on the ground or in the air (reason not verified)

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# キャラクターに衝撃（力積）を与える。
applylinearimpulse_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
        then:
            Character.ApplyLinearImpulse(vector3{Forward := 0.0, Left := 0.0, Up := 100.0})
```
