# text_button_base.GetText

> Summary: Gets the text currently in the widget.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/UI`

## Declaration
```verse
# Gets the text currently in the widget.
GetText<native><public>():string
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Receive button_loud / regular / quiet as text_button_base, GetText → SetText → GetText → SetText(empty)` → `loud one>two>[] default=one | regular one>two>[] default=one | quiet one>two>[] default=one`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /UnrealEngine.com/Temporary/SpatialMath }
using { /Verse.org/Colors }
using { /UnrealEngine.com/Temporary/Diagnostics }

gettext_example := class(creative_device):
    Label<localizes>:message = "決定"

    OnBegin<override>()<suspends>:void =
        Button := button_loud{DefaultText := Label}
        Print("ボタンの文字: {Button.GetText()}")
```
