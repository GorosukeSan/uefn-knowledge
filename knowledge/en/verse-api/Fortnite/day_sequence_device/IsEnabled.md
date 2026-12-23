# day_sequence_device.IsEnabled

> Summary: Succeeds if this device is enabled, fails if it's disabled.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Succeeds if this device is enabled, fails if it's disabled.
IsEnabled<override>()<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `IsEnabled → Disable → IsEnabled → Enable → IsEnabled → FadeOut → FadeIn` → `start=1 disable=0 enable=1`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 有効なら成功し、無効なら失敗する（`<decides>`）。
isenabled_example := class(creative_device):
    @editable
    Target:day_sequence_device = day_sequence_device{}

    OnBegin<override>()<suspends>:void =
        if (Target.IsEnabled[]):
            Print("IsEnabled が成功した")
        else:
            Print("IsEnabled が失敗した")
```
