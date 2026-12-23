# conditional_button_device.SetInteractionText

> Summary: Sets the text that appears when `agent`s approach the device. `Text` is limited to `150` characters and will revert back to default if empty.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the text that appears when `agent`s approach the device. `Text` is limited to `150` characters and will revert back to default if empty.
SetInteractionText<public>(Text:message):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetInteractionText(text)` → `no error`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

ExampleText<localizes>:message = "鍵を使う"

# 近づいたときに出る文を変える（150 文字まで。空なら既定に戻る）。
setinteractiontext_example := class(creative_device):
    @editable
    Target:conditional_button_device = conditional_button_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.SetInteractionText(ExampleText)
```
