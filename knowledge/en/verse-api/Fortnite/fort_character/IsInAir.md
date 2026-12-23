# fort_character.IsInAir

> Summary: Succeeds if this `fort_character` is standing in the air.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
# Succeeds if this `fort_character` is standing in the air.
IsInAir<public>()<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `TeleportTo the character 20m up and call Is...[] after 0.1 seconds (in the air) → after 2 seconds (landed)` → `air=1 falling=1 ground=0 velUp=-7.645139 | later air=0 ground=1`
<!-- CHK:BEGIN -->
- Verified (v44.00, in the editor; function value and whether it was falling as measured from position): `TeleportTo 20 m up and let it fall` → 1 while falling, 0 after landing

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# `fort_character` が空中に立っている状態なら成功する（`<decides>`）。
isinair_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
        then:
            if (Character.IsInAir[]):
                Print("IsInAir が成功した")
            else:
                Print("IsInAir が失敗した")
```
