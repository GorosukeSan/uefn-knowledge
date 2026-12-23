# fort_character.SetLinearVelocity

> Summary: Set a ‘fort_character’s linear velocity in meters/second. Will not do anything if physics is disabled.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## Declaration
```verse
# Set a ‘fort_character’s linear velocity in meters/second. Will not do anything if physics is disabled.
SetLinearVelocity<public>(LinearVelocity:(/Verse.org/SpatialMath:)vector3):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `SetLinearVelocity of 1500 upward → GetLinearVelocity and height after 0.05 seconds` → `velUpAfter0.05=0.000000 roseAfter0.35=0.000000`
<!-- CHK:BEGIN -->
- v44.00: `While falling, push sideways with SetLinearVelocity / ApplyLinearImpulse (mass × 1000) / ApplyForce (5 frames)` → both the velocity reading and the position difference stayed 0. On the characters of this island it did not move either on the ground or in the air

## Notes
- No effect if physics is disabled

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# `fort_character` の線形速度をメートル/秒で設定する。物理が無効なら何も起こらない。
setlinearvelocity_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
        then:
            Character.SetLinearVelocity(vector3{Forward := 0.0, Left := 0.0, Up := 100.0})
```
