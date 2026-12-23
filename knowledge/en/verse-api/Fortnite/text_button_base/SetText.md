# text_button_base.SetText

> Summary: Sets the text displayed in the widget.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/UI`

## Declaration
```verse
# Sets the text displayed in the widget.
SetText<native><public>(InText:message):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v43.12, in the editor): `SetText on button_loud → GetText` → `go`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /UnrealEngine.com/Temporary/SpatialMath }
using { /Verse.org/Colors }

settext_example := class(creative_device):
    Label<localizes>:message = "決定"

    OnBegin<override>()<suspends>:void =
        Button := button_loud{DefaultText := Label}
        Button.SetText(NewLabel)

    NewLabel<localizes>:message = "キャンセル"
```
