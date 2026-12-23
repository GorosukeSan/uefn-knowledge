# keyframed_movement_component.HasValidAnimation

> Summary: Is there a valid set of playable keyframes?
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph/KeyframedMovement`

## Declaration
```verse
# Is there a valid set of playable keyframes?
HasValidAnimation<native><public>()<decides><reads>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Before setting → set one → set again with an empty array` → `noKeyframes=invalid afterSet=valid afterEmptySet=valid`

## Specification
- Calling `SetKeyframes` with an empty array does not clear `Keyframes` (after `StopInternal(false)` it returns with `RelativeKeyframes.IsEmpty()`; `Reset` is after that). If there was an earlier valid sequence it stays successful (UEFN editor record: `afterEmptySet=valid`).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SceneGraph/KeyframedMovement }
using { /Verse.org/SpatialMath }

# 設定済みのときだけ再生する
PlayIfReady(Mover:keyframed_movement_component):void =
    if (Mover.HasValidAnimation[]):
        Mover.Play()
```
