# fort_character.IsOnGround

> Summary: Succeeds if this `fort_character` is standing on the ground.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
# Succeeds if this `fort_character` is standing on the ground.
IsOnGround<public>()<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v43.12, in the editor): `Each Is...[] while standing` → `active=1 ground=1 air=0 falling=0 crouch=0 water=0 glide=0 fly=0 dbno=0`
<!-- CHK:BEGIN -->
- Verified (v44.00, in the editor; function value and whether it was falling as measured from position): `TeleportTo 20 m up and let it fall` → 0 while falling, 1 after landing

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

isonground_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
        then:
            if (Character.IsOnGround[]):
                Print("IsOnGround が成功した")
            else:
                Print("IsOnGround が失敗した")
```
