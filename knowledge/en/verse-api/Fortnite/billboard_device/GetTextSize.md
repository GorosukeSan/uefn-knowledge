# billboard_device.GetTextSize

> Summary: Returns the *Text Size* of the device *Text*.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the *Text Size* of the device *Text*.
GetTextSize<public>()<transacts>:int = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Verified (v44.00, in the editor; read back a typical value and both end values (48 → 24, -3 → 8)): `Defaults of GetTextSize and GetShowBorder → SetTextSize(48), SetShowBorder(inverted) → read back → SetText, ShowText, HideText, UpdateDisplay → restore` → `size0=12 set48=24 setNeg=8 border0=0 toggled=1`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# デバイスの *Text* の *Text Size* を `int` で返す。
gettextsize_example := class(creative_device):
    @editable
    Target:billboard_device = billboard_device{}

    OnBegin<override>()<suspends>:void =
        Value := Target.GetTextSize()
        Print("GetTextSize の値: {Value}")
```
