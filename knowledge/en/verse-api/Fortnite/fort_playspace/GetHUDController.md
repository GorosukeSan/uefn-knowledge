# fort_playspace.GetHUDController

> Summary: Get the `fort_hud_controller` for the current `fort_playspace`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Playspaces`

## Declaration
```verse
# Get the `fort_hud_controller` for the current `fort_playspace`.
(Playspace:fort_playspace).GetHUDController<native><public>():fort_hud_controller
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
- Extension function: call `X.GetHUDController(...)` on a value of `fort_playspace`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetPlayspace().GetHUDController()` → `no error`

## Example
```verse
using { /Fortnite.com/Playspaces }
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 現在の `fort_playspace` の `fort_hud_controller` を返す。
gethudcontroller_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Playspace := GetPlayspace()
        Value := Playspace.GetHUDController()
        Print("GetHUDController を取得した")
```
