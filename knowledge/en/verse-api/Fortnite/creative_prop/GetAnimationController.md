# creative_prop.GetAnimationController

> Summary: Returns an `animation_controller` used to animate `Prop`. Only a subset of `creative_prop` types can be animated, though this may change in the future. A few examples of props that cannot be animated yet are: * Walls attached to buildings * Treasure chests * Loot llamas
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns an `animation_controller` used to animate `Prop`. Only a subset of `creative_prop` types can be animated, though this may change in the future. A few examples of props that cannot be animated yet are:
# * Walls attached to buildings
# * Treasure chests
# * Loot llamas
(Prop:creative_prop).GetAnimationController<public>()<transacts><decides>:animation_controller = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.GetAnimationController(...)` on a value of `creative_prop`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetAnimationController[] of a placed wooden crate prop` → `ok`
<!-- CHK:BEGIN -->

## Notes
- Some props cannot be animated (building walls, chests, Loot Llamas, etc.)

## Example
```verse
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Fortnite.com/Devices }
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getanimationcontroller_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        if (Result := Prop.GetAnimationController[]):
            Print("GetAnimationController で値が取れた")
        else:
            Print("GetAnimationController が失敗した")
```
