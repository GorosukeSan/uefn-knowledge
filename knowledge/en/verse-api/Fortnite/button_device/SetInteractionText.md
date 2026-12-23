# button_device.SetInteractionText

> Summary: Sets the text that displays when an `agent` is close to this button and looks at it. `Text` is limited to `64` characters.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the text that displays when an `agent` is close to this button and looks at it. `Text` is limited to `64` characters.
SetInteractionText<public>(Text:message):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetInteractionText("Probe") → empty message` → `no error`
<!-- CHK:BEGIN -->

## Notes
- Text is limited to 64 characters

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

ExampleText<localizes>:message = "調べる"

# プレイヤーがボタンに近づいて見たときに表示されるテキストを設定する。`Text` は64文字まで。
setinteractiontext_example := class(creative_device):
    @editable
    Target:button_device = button_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.SetInteractionText(ExampleText)
```
