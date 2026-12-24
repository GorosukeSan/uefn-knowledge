# touch_emitter_component

> Summary: Component that makes an entity the touched side for touch perception.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Perception`

## When to use it
Add it to an entity you want a [touch_detector_component](../touch_detector_component/README.md) to notice. It is for knowing that one thing touched another, and nothing more.

To be noticed from a distance, use `sight_emitter_component` or `hearing_emitter_component` instead. Sight works without a mesh, while touch needs colliding meshes on both sides.

## How to use it
Where you put it matters. When a collision happens, the search goes from the entity that was hit up through its parents, and the first emitter found is used. One emitter on a parent covers all the child meshes. If there is none anywhere, no event arrives.

```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Makes the entity it is attached to touchable
touchable_component<public> := class<final_super>(component):

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (not Entity.GetComponent[touch_emitter_component]):
            Emitter := touch_emitter_component{Entity := Entity}
            Entity.AddComponents(array{Emitter})
```
(type-checked, v44.10)

To report the owner instead of the part that was touched, override [GetRepresentedEntity](GetRepresentedEntity.md) in a subclass.

## Behavior and notes
As of v44.00, player and NPC characters cannot be detected by touch. You can add the component to a character's entity, but no event arrived on v43.12 either. To know when a person touches something, use a trigger device or an overlap query.

This component is experimental, so an island that uses it cannot be published.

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
| Function | Description |
| --- | --- |
| [GetRepresentedEntity](GetRepresentedEntity.md) | Returns the entity perceptions are attributed to. Can be overridden. |
| [OnRemovingFromScene](OnRemovingFromScene.md) | Called when the component leaves the scene. |

## Related
- [touch_detection_event](../touch_detection_event/README.md)
- [Perception API](../../../uefn/02_SceneGraphDesign/PerceptionApi.md)
