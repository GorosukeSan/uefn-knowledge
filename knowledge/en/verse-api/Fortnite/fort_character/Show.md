# fort_character.Show

> Summary: Sets this `fort_character` visibility to visible.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
# Sets this `fort_character` visibility to visible.
Show<public>():void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Is it still IsActive after Hide → Show` → `no error activeAfter=1`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }

# `fort_character` を表示状態にする。
show_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
        then:
            Character.Show()
```
