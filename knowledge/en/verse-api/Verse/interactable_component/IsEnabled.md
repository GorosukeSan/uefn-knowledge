# interactable_component.IsEnabled

> Summary: Succeeds if the component is enabled, fails if it’s disabled.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Succeeds if the component is enabled, fails if it’s disabled.
IsEnabled<native><override>()<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Default → Disable → Enable` → `default=on afterDisable=off afterEnable=on`
- Partially verified (v44.00, in the editor): `Start[] while disabled` → `startWhileDisabled=fail started=0 succeeded=0 canceled=0`

## Specification
- Enabled right after attaching (UEFN editor record: `default=on`). Fails after `Disable` and returns to success with `Enable` (`afterDisable=off afterEnable=on`).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 有効なものを数える
CountEnabled(Cs:[]interactable_component)<transacts>:int =
    var N:int = 0
    for (C : Cs, C.IsEnabled[]):
        set N += 1
    N
```
