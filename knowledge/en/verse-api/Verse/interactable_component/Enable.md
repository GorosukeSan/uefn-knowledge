# interactable_component.Enable

> Summary: Enable interaction with the component.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Enable interaction with the component.
Enable<native><override>():void
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Disable → Enable on interactable_component{} → IsEnabled, CanInteract, and Start` → `isEnabled=on canInteract=ok start=ok started=1 succeeded=1 canceled=0`

## Specification
- The digest description is only "enables interaction of the component". Doing `Disable` then `Enable`, `IsEnabled[]`, `CanInteract[]` and `Start[]` all succeed, and each event fires once (UEFN editor record).
- The default with nothing done is enabled. Even without calling `Enable`, `IsEnabled[]` succeeds right after attaching (UEFN editor record: `default=on`).
- `fort_item_pickup_interactable_component` overrides `Enable` (digest), and Disable → Enable brings `CanInteract[]` back to success (UEFN editor record).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 一定時間だけ無効にする
DisableFor(C:interactable_component, Seconds:float)<suspends>:void =
    C.Disable()
    Sleep(Seconds)
    C.Enable()
```
