# touch_emitter_component.GetRepresentedEntity (@experimental)

> Summary: touch_emitter_component.GetRepresentedEntity (@experimental)
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/Perception/touch_emitter_component（v43.10）`

## Declaration
```verse
# /Verse.org/Perception/touch_emitter_component（v43.10）
GetRepresentedEntity<public>()<transacts>:entity = external {}
```

## Arguments and return values
- No arguments. Return value: v43.10 is `entity` (`Entity` by default).

## Overriding (Verified (v43.12, in the editor))
```verse
represented_touch_emitter := class(touch_emitter_component):
    var Represented:?entity = false
    GetRepresentedEntity<override>()<transacts>:entity =
        if (E := Represented?) then E else Entity
```
- A use such as attaching an emitter to a vehicle part and treating the detection as belonging to the vehicle itself (or the driver). Whether it is reflected in detection at runtime is unverified (the touch event itself was not received).

## Example
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Owner(Emitter:touch_emitter_component)<transacts>:?entity =
    # 知覚の持ち主になるエンティティ
    Handle := Emitter.GetRepresentedEntity()
    if (E := Handle.GetEntity[]):
        option{E}
    else:
        false
```
