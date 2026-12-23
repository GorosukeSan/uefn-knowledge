# billboard_device.SetTextSize

> Summary: Sets the *Text Size* of the device *Text*. Clamped to range [8, 24].
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the *Text Size* of the device *Text*. Clamped to range [8, 24].
SetTextSize<public>(Size:int):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Verified (v44.00, in the editor; read back a typical value and both end values (48 → 24, -3 → 8)): `Defaults of GetTextSize and GetShowBorder → SetTextSize(48), SetShowBorder(inverted) → read back → SetText, ShowText, HideText, UpdateDisplay → restore` → `size0=12 set48=24 setNeg=8 border0=0 toggled=1`
<!-- CHK:BEGIN -->

## Notes
- The value is rounded to 8-24

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# デバイスの *Text* の *Text Size* を設定する。範囲 [8, 24] に丸められる。
settextsize_example := class(creative_device):
    @editable
    Target:billboard_device = billboard_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.SetTextSize(16)
```
