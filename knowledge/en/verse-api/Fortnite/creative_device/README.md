# creative_device

> Summary: Inherit from this to create a custom creative device. Inherited classes will appear in the UEFN content browser the next time Verse compiles. Instances of your derived `creative_device` can then be placed in the island by dragging them from the content browser into the scene.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
@predicts_compatible
# Inherit from this to create a custom creative device. Inherited classes will appear in the UEFN content browser the next time Verse compiles. Instances of your derived `creative_device` can then be placed in the island by dragging them from the content browser into the scene.
creative_device<native><public> := class<concrete>(creative_object_interface):
    # Override to add custom logic when the game experience begins.
    OnBegin<native_callable><public>()<suspends>:void = external {}

    # Override to add custom logic when the game experience ends. Any coroutines spawned inside `OnEnd` may never execute.
    OnEnd<native_callable><public>():void = external {}

    # Returns the transform of the `creative_device` with units in cm.
    GetTransform<override>()<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)transform = external {}

    # Teleports the `creative_device` to the specified `Position` and `Rotation`.
    TeleportTo<public>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts><decides>:void = external {}

    # Teleports the `creative_device` to the specified location defined by `Transform`, also applies rotation and scale accordingly.
    TeleportTo<public>(Transform:(/UnrealEngine.com/Temporary/SpatialMath:)transform)<transacts><decides>:void = external {}

    # Moves the `creative_device` to the specified `Position` and `Rotation` over the specified time, in seconds. If an animation is currently playing on the `creative_device` it will be stopped and put into the `AnimationNotSet` state.
    MoveTo<public>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, OverTime:float)<suspends>:move_to_result = external {}

    # Moves the `creative_device` to the specified `Transform` over the specified time, in seconds. If an animation is currently playing on the `creative_device` it will be stopped and put into the `AnimationNotSet` state.
    MoveTo<public>(Transform:(/UnrealEngine.com/Temporary/SpatialMath:)transform, OverTime:float)<suspends>:move_to_result = external {}

    # Gets the global transform of this device.
    GetGlobalTransform<override>()<transacts>:(/Verse.org/SpatialMath:)transform = external {}

    # Sets the global transform of this device.
    SetGlobalTransform<public>(NewGlobalTransform:(/Verse.org/SpatialMath:)transform)<transacts>:void = external {}

    @available {MinUploadedAtFNVersion := 4000}
    # Teleports the `creative_device` to the specified location defined by `Transform`, also applies rotation and scale accordingly.
    TeleportTo<public>(Transform:(/Verse.org/SpatialMath:)transform)<transacts><decides>:void = external {}

    @available {MinUploadedAtFNVersion := 4000}
    # Moves the `creative_device` to the specified `Transform` over the specified time, in seconds. If an animation is currently playing on the `creative_device` it will be stopped and put into the `AnimationNotSet` state.
    MoveTo<public>(Transform:(/Verse.org/SpatialMath:)transform, OverTime:float)<suspends>:move_to_result = external {}

    # Shows this device in the world.
    Show<native><public>()<transacts>:void

    # Hides this device in the world.
    Hide<native><public>()<transacts>:void

    @available {MinUploadedAtFNVersion := 4300}
    # Adds a `tag` instance to this device. Returns a `tag_key` that is uniquely associated with the added instance.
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
    # Succeeds if at least one tag of type `tag_type` is found on this device, fails otherwise.
    ContainsTag<override><native><final>(tag_type:castable_subtype(tag))<decides><reads>:void

    @available {MinUploadedAtFNVersion := 4300}
    # Fails if at least one type in `tag_types` cannot be found on this device, succeeds otherwise. Note that this means that if `tag_types` is empty this call succeeds.
    ContainsAllTags<override><native><final>(tag_types:[]castable_subtype(tag))<decides><reads>:void

    @available {MinUploadedAtFNVersion := 4300}
    # Succeeds if at least one of the types in `tag_types` is found on this device, fails otherwise. Note that this means that if `tag_types` is empty this call fails.
    ContainsAnyTag<override><native><final>(tag_types:[]castable_subtype(tag))<decides><reads>:void
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [OnBegin](OnBegin.md) | Override to add custom logic when the game experience begins. |
| [OnEnd](OnEnd.md) | Override to add custom logic when the game experience ends. Any coroutines spawned inside `OnEnd` may never execute. |
| [GetTransform](GetTransform.md) | Returns the transform of the `creative_device` with units in cm. |
| [TeleportTo](TeleportTo.md) | Teleports the `creative_device` to the specified `Position` and `Rotation`. |
| [MoveTo](MoveTo.md) | Moves the `creative_device` to the specified `Position` and `Rotation` over the specified time, in seconds. If an animat |
| [GetGlobalTransform](GetGlobalTransform.md) | Gets the global transform of this device. |
| [SetGlobalTransform](SetGlobalTransform.md) | Sets the global transform of this device. |
| [Show](Show.md) | Shows this device in the world. |
| [Hide](Hide.md) | Hides this device in the world. |
| [AddTag](AddTag.md) | Adds a `tag` instance to this device. Returns a `tag_key` that is uniquely associated with the added instance. |
| [RemoveTag](RemoveTag.md) | Removes the tag instance associated with the `tag_key`, succeeds if an instance was removed, fails otherwise. |
| [RemoveAllTags](RemoveAllTags.md) | Removes all tag instances of type `tag_type`, succeeds if at least one instance was removed, fails otherwise. |
| [RemoveAllTagsExcept](RemoveAllTagsExcept.md) | Removes all tag instances that are not of type `tag_type`, succeeds if at least one instance was removed, fails otherwis |
| [ContainsTag](ContainsTag.md) | Succeeds if at least one tag of type `tag_type` is found on this device, fails otherwise. |
| [ContainsAllTags](ContainsAllTags.md) | Fails if at least one type in `tag_types` cannot be found on this device, succeeds otherwise. Note that this means that |
| [ContainsAnyTag](ContainsAnyTag.md) | Succeeds if at least one of the types in `tag_types` is found on this device, fails otherwise. Note that this means that |
| [GetSimulationEntity](GetSimulationEntity.md) (extension) | Returns the simulation entity at the root of the experience this `creative_device` is operating within. * The simulation |
| [FindCreativeObjectsWithTag](FindCreativeObjectsWithTag.md) (extension) | Generates a `creative_object_interface` for every creative object that has any tag of type `tag_type`. Will not find any |

## Behavior in the editor
<!-- CHK:BEGIN -->
