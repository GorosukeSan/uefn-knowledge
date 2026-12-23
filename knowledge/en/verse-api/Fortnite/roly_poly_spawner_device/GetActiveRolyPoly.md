# roly_poly_spawner_device.GetActiveRolyPoly

> Summary: roly_poly_spawner_device.GetActiveRolyPoly
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
GetActiveRolyPoly<public>()<transacts><decides>:?roly_poly = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getactiverolypoly_example := class(creative_device):
    @editable
    Device:roly_poly_spawner_device = roly_poly_spawner_device{}

    OnBegin<override>()<suspends>:void =
        if (Poly := Device.GetActiveRolyPoly[]?):
            Print("ローリーポリーが出ている")
        else:
            Print("ローリーポリーはいない")
```
