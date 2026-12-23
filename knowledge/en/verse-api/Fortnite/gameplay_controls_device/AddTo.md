# gameplay_controls_device.AddTo

> Summary: Adds the gameplay control to the `Player`'s gameplay controls stack and pushes it to be the active control.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Adds the gameplay control to the `Player`'s gameplay controls stack and pushes it to be the active control.
AddTo<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `AddTo(P) with the third person device → 0.3 seconds → RemoveFrom(P) → AddToAll → RemoveFromAll → Disable → Enable` → `no error`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# ゲームプレイコントロールを`Agent`のコントロールスタックに追加し、アクティブなコントロールにする。
addto_example := class(creative_device):
    @editable
    Target:gameplay_controls_third_person_device = gameplay_controls_third_person_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.AddTo(Agent)
```
