# creative_object

> Summary: Base class for creative devices and props.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Base class for creative devices and props.
creative_object<native><public> := class<epic_internal>(creative_object_interface):
    # Returns the transform of the `creative_object` with units in cm. You must check `creative_object.IsValid` before calling this if there is a possibility the object has been disposed or destroyed by gameplay.
    # Otherwise a runtime error will result.
    GetTransform<override>()<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)transform = external {}

    # Teleports the `creative_object` to the specified `Position` and `Rotation`.
    TeleportTo<public>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts><decides>:void = external {}

    # Teleports the `creative_object` to the specified location defined by `Transform`, also applies rotation and scale accordingly.
    TeleportTo<public>(Transform:(/UnrealEngine.com/Temporary/SpatialMath:)transform)<transacts><decides>:void = external {}

    # Moves the `creative_object` to the specified `Position` and `Rotation` over the specified time, in seconds. If an animation is currently playing on the `creative_object` it will be stopped and put into the `AnimationNotSet` state.
    MoveTo<public>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, OverTime:float)<suspends>:move_to_result = external {}

    # Moves the `creative_object` to the specified `Transform` over the specified time, in seconds. If an animation is currently playing on the `creative_object` it will be stopped and put into the `AnimationNotSet` state.
    MoveTo<public>(Transform:(/UnrealEngine.com/Temporary/SpatialMath:)transform, OverTime:float)<suspends>:move_to_result = external {}

    # Gets the global transform of this object.
    GetGlobalTransform<override>()<transacts>:(/Verse.org/SpatialMath:)transform = external {}

    # Sets the global transform of this object.
    SetGlobalTransform<public>(NewGlobalTransform:(/Verse.org/SpatialMath:)transform)<transacts>:void = external {}

    @available {MinUploadedAtFNVersion := 4000}
    # Teleports the `creative_device` to the specified location defined by `Transform`, also applies rotation and scale accordingly.
    TeleportTo<public>(Transform:(/Verse.org/SpatialMath:)transform)<transacts><decides>:void = external {}

    @available {MinUploadedAtFNVersion := 4000}
    # Moves the `creative_device` to the specified `Transform` over the specified time, in seconds. If an animation is currently playing on the `creative_device` it will be stopped and put into the `AnimationNotSet` state.
    MoveTo<public>(Transform:(/Verse.org/SpatialMath:)transform, OverTime:float)<suspends>:move_to_result = external {}

    @available {MinUploadedAtFNVersion := 4300}
    # Adds a `tag` instance to this object. Returns a `tag_key` that is uniquely associated with the added instance.
    AddTag<override><native><final>(Tag:tag)<transacts>:tag_key

    @available {MinUploadedAtFNVersion := 4300}
    # Removes the tag instance associated with the `tag_key`, succeeds if an instance was removed, fails otherwise.
    RemoveTag<override><native><final>(Key:tag_key)<transacts><decides>:void

    @available {MinUploadedAtFNVersion := 4300}
    # Removes all tag instances of type `tag_type`, succeeds if at least one instance was removed, fails otherwise.
    RemoveAllTags<override><native><final>(tag_type:castable_subtype(tag))<transacts><decides>:void

    @available {MinUploadedAtFNVersion := 4300}
    # Removes all tag instances that are not of type `tag_type`, succeeds if at least one instance was removed, fails otherwise.
    RemoveAllTagsExcept<override><native><final>(tag_type:castable_subtype(tag))<transacts><decides>:void

    @available {MinUploadedAtFNVersion := 4300}
    # Removes all tag instances that are not of any of the types in `tag_types`, succeeds if at least one instance was removed, fails otherwise.
    RemoveAllTagsExcept<override><native><final>(tag_types:[]castable_subtype(tag))<transacts><decides>:void

    @available {MinUploadedAtFNVersion := 4300}
    # Succeeds if at least one tag of type `tag_type` is found on this object, fails otherwise.
    ContainsTag<override><native><final>(tag_type:castable_subtype(tag))<decides><reads>:void

    @available {MinUploadedAtFNVersion := 4300}
    # Fails if at least one type in `tag_types` cannot be found on this object, succeeds otherwise. Note that this means that if `tag_types` is empty this call succeeds.
    ContainsAllTags<override><native><final>(tag_types:[]castable_subtype(tag))<decides><reads>:void

    @available {MinUploadedAtFNVersion := 4300}
    # Succeeds if at least one of the types in `tag_types` is found on this object, fails otherwise. Note that this means that if `tag_types` is empty this call fails.
    ContainsAnyTag<override><native><final>(tag_types:[]castable_subtype(tag))<decides><reads>:void
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetTransform](GetTransform.md) | Returns the transform of the `creative_object` with units in cm. You must check `creative_object.IsValid` before calling |
| [TeleportTo](TeleportTo.md) | Teleports the `creative_object` to the specified `Position` and `Rotation`. |
| [MoveTo](MoveTo.md) | Moves the `creative_object` to the specified `Position` and `Rotation` over the specified time, in seconds. If an animat |
| [GetGlobalTransform](GetGlobalTransform.md) | Gets the global transform of this object. |
| [SetGlobalTransform](SetGlobalTransform.md) | Sets the global transform of this object. |
| [AddTag](AddTag.md) | Adds a `tag` instance to this object. Returns a `tag_key` that is uniquely associated with the added instance. |
| [RemoveTag](RemoveTag.md) | Removes the tag instance associated with the `tag_key`, succeeds if an instance was removed, fails otherwise. |
| [RemoveAllTags](RemoveAllTags.md) | Removes all tag instances of type `tag_type`, succeeds if at least one instance was removed, fails otherwise. |
| [RemoveAllTagsExcept](RemoveAllTagsExcept.md) | Removes all tag instances that are not of type `tag_type`, succeeds if at least one instance was removed, fails otherwis |
| [ContainsTag](ContainsTag.md) | Succeeds if at least one tag of type `tag_type` is found on this object, fails otherwise. |
| [ContainsAllTags](ContainsAllTags.md) | Fails if at least one type in `tag_types` cannot be found on this object, succeeds otherwise. Note that this means that |
| [ContainsAnyTag](ContainsAnyTag.md) | Succeeds if at least one of the types in `tag_types` is found on this object, fails otherwise. Note that this means that |
| [GetSimulationEntity](GetSimulationEntity.md) (extension) | Returns the simulation entity at the root of the experience this `creative_object` is operating within. * The simulation |

## Notes
- Because of `epic_internal`, user code cannot inherit from or create it.
