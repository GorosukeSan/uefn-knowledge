# touch_emitter_component

> Summary: Marks an entity as something that can be touched. Placement matters: collisions look upward through the scene graph from the colliding entity to find the nearest ancestor bearing a touch_emitter_component; a collision with no touch_emitter anywhere in the ancestry fires no event.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/Perception`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
# Marks an entity as something that can be touched. Placement matters: collisions look upward through the scene graph from the colliding entity to find the nearest ancestor bearing a touch_emitter_component; a collision with no touch_emitter anywhere in the ancestry fires no event.
touch_emitter_component<public> := class<final_super>(component):
    # The entity this emitter attributes perceptions to. Defaults to the emitter's own entity; override for dynamic attribution.
    GetRepresentedEntity<public>()<transacts>:entity_handle = external {}

    OnRemovingFromScene<override>():void = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetRepresentedEntity](GetRepresentedEntity.md) | The entity this emitter attributes perceptions to. Defaults to the emitter's own entity; override for dynamic attributio |
| [OnRemovingFromScene](OnRemovingFromScene.md) |  |

## Declaration
```verse
# /Verse.org/Perception
@available {MinUploadedAtFNVersion := 4300}
@experimental
# Marks an entity as something that can be touched. Placement matters: collisions look upward through the scene graph from the colliding
# entity to find the nearest ancestor bearing a touch_emitter_component; a collision with no touch_emitter anywhere in the ancestry fires no event.
touch_emitter_component<public> := class<final_super>(component):
    # The entity this emitter attributes perceptions to. Defaults to the emitter's own entity; override for dynamic attribution.
    GetRepresentedEntity<public>()<transacts>:entity = external {}
    OnRemovingFromScene<override>():void = external {}
```

## Functions
| Function | Content |
|---|---|
| [GetRepresentedEntity](GetRepresentedEntity.md) | Which entity the detection is treated as belonging to |

## Where it goes
- Even when a child mesh collided, the parent's emitter is used if the parent has one. One emitter can cover all descendant meshes.
- Although it is `class<final_super>`, you can create a subclass in Verse and return a different entity with `GetRepresentedEntity<override>` (Verified (v43.12, in the editor); build-verified). `touch_detector_component` can also be subclassed.

## Behavior in the editor (v43.12)
- It could be attached to the character's entity (`fort_character.GetEntity[]`) with `AddComponents`, and `IsInScene[]` succeeded. No touch event fired for that character.

## Related
- [touch_detector_component](../touch_detector_component/README.md) / [touch_detection_event](../touch_detection_event/README.md)
