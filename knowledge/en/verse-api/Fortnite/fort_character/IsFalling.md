# fort_character.IsFalling

> Summary: Succeeds if this `fort_character` is in falling locomotion state.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
# Succeeds if this `fort_character` is in falling locomotion state.
IsFalling<public>()<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Verified (v44.00, in the editor; while stationary and while falling, agrees with IsInAir and IsOnGround): `Each state when standing / 0.3 s after TeleportTo 20 m up` → `rest: falling=0 glide=0 fly=0 water=0 crouch=0 dbno=0 air=0 ground=1 | 20m up after 0.3s: falling=1 glide=0 fly=0 water=0 crouch=0 dbno=0 air=1 ground=0`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# `fort_character` が落下状態なら成功する（`<decides>`）。
isfalling_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
        then:
            if (Character.IsFalling[]):
                Print("IsFalling が成功した")
            else:
                Print("IsFalling が失敗した")
```
