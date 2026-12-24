# touch_emitter_component.GetRepresentedEntity

> Summary: Returns the entity this emitter attributes perceptions to. It defaults to the emitter's own entity and can be overridden in a subclass.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Perception`

## When to use it
You rarely call this yourself. It is the function to override in a subclass when you want to change what arrives in the event's `DetectedEntity`.

Override it when, for example, touching a part of a vehicle should count as touching the vehicle itself. The receiver only looks at `DetectedEntity`, so it no longer has to work out which part belongs to whom.

If the emitter's own entity is always the right answer, no override is needed.

## How to use it
It returns an `entity_handle`. You cannot return an entity directly, so wrap it with `MakeEntityHandle`.

```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# An emitter that attributes perceptions to the entity stored in Owner
owned_touch_emitter<public> := class(touch_emitter_component):

    var Owner:?entity = false

    GetRepresentedEntity<override>()<transacts>:entity_handle =
        if (Target := Owner?):
            MakeEntityHandle(Target)
        else:
            MakeEntityHandle(Entity)
```
(type-checked, v44.10)

To get the entity out of the returned value, use `GetEntity[]`, which can fail.

```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }

# Gets the owner of the perception as an entity. Fails if it is not accessible
PerceivedOwner(Emitter:touch_emitter_component)<transacts><decides>:entity =
    Emitter.GetRepresentedEntity().GetEntity[]
```
(type-checked, v44.10)

## Behavior and notes
On v44.00, calling it on an attached `touch_emitter_component` returned a handle to its own entity.

Up to v43.12 the return type was `entity`. Overrides from that time no longer match in v44.00 and give an error. Change the return type to `entity_handle` and wrap the returned value with `MakeEntityHandle`.

Both `MakeEntityHandle` and this component are experimental, so an island that uses them cannot be published.

## Declaration
```verse
# The entity this emitter attributes perceptions to. Defaults to the emitter's own entity; override for dynamic attribution.
GetRepresentedEntity<public>()<transacts>:entity_handle = external {}
```

## Related
- [MakeEntityHandle](../SceneGraph/MakeEntityHandle.md)
- [entity_handle](../entity_handle/README.md)
- [touch_detection_event](../touch_detection_event/README.md)
