# entity.SetOrigin

> Summary: Replaces the parent with something else as the base for the position. Use it to make an entity follow another one without parenting it.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

Parenting ties together both position and lifetime: when the parent leaves the scene, so does the child. `SetOrigin` ties only the position. It suits something that moves with a pedestal but must not disappear with it.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# Goes on a marker entity. It floats above the current target
target_marker_component<public> := class<final_super>(component):
    @editable
    HeightCentimeters:float = 120.0

    Follow<public>(Target:entity):void =
        Entity.SetOrigin(Target)
        # From here on, local means relative to Target
        Offset := transform{Translation := vector3{Up := HeightCentimeters}}
        Entity.SetLocalTransform(Offset)

    # Stop following and stay in place
    Release<public>():void =
        Entity.ResetOrigin()

    IsFollowing<public>()<transacts><decides>:void =
        Entity.GetOrigin[]
```

You can pass an `entity` directly (since v44.00). After the change, `SetLocalTransform` is an offset from that entity.

## Behavior and notes
`ResetOrigin()` keeps the world position, rotation and scale, and only the local values change to ones relative to the parent. In v44.10 this was the same with a parent away from the origin, rotated 90 degrees and scaled to 2. If the parent is moving at that moment, remember `GetGlobalTransform()` before the call and write it back afterwards to be safe.

`GetOrigin[]` fails when no origin is set and after `ResetOrigin()`. As `IsFollowing` in the sample shows, you can use it to check whether the entity is following something.

The digest comment says the call fails if the origins form a loop (A follows B and B follows A). The declaration has no `<decides>`, however, so the caller cannot detect that failure. Decide on one direction in advance so that a loop never forms.

## Declaration
```verse
# Sets the origin of this entity, in the case the entity does not have a transform_component it will create one and set its origin. This method fails if it recognized dependency recursion.
(InEntity:entity).SetOrigin<native><public>(NewOrigin:origin)<transacts>:void
```
