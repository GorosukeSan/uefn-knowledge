# fort_character.IsGliding

> Summary: Succeeds if this `fort_character` is in gliding locomotion state.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
# Succeeds if this `fort_character` is in gliding locomotion state.
IsGliding<public>()<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `TeleportTo 150m up and read IsGliding, IsFalling and vertical speed after 1 to 5 seconds` → `t1:g0f1vz=-26 t2:g0f1vz=-29 t3:g0f1vz=-40 t4:g0f1vz=-40 t5:g0f0vz=0 | back: falling=0 glide=0 fly=0 water=0 crouch=0 dbno=0 air=0 ground=1`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# `fort_character` が滑空状態なら成功する（`<decides>`）。
isgliding_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
        then:
            if (Character.IsGliding[]):
                Print("IsGliding が成功した")
            else:
                Print("IsGliding が失敗した")
```
