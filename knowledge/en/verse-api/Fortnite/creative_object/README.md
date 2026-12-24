# creative_object

> Summary: The common parent of devices and props. Reading the position, moving and tagging work the same way on both.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
You cannot create this type directly (`<epic_internal>`). If you only handle devices or only props, use those types. This one is for function parameters that should accept both.

| Type | What it is |
| --- | --- |
| [creative_object_interface](../creative_object_interface/README.md) | Something with a position and tags. Tag searches return it |
| `creative_object` | Can also be moved. The common parent of devices and props |
| [creative_prop](../creative_prop/README.md) | An object placed in the level. Can also be hidden, recolored and removed |
| [creative_device](../creative_device/README.md) | A device you write in Verse |

## How to use it
Pressing the button raises a door prop, together with the button device attached to it, by 3 meters.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

lift_door_device := class(creative_device):

    @editable
    DoorProp:creative_prop = creative_prop{}

    @editable
    DoorButton:button_device = button_device{}

    @editable
    RiseSeconds:float = 2.0

    OnBegin<override>()<suspends>:void =
        DoorButton.InteractedWithEvent.Await()
        DoorButton.Disable()
        sync:
            Raise(DoorProp)
            Raise(DoorButton)

    # Accepts both props and devices
    Raise(Target:creative_object)<suspends>:void =
        Start := Target.GetGlobalTransform()
        Destination := transform:
            Translation := Start.Translation + vector3{Forward := 0.0, Left := 0.0, Up := 300.0}
            Rotation := Start.Rotation
            Scale := Start.Scale
        Target.MoveTo(Destination, RiseSeconds)
```

`Raise` takes a `creative_object`, so it accepts both the prop and the device. The `sync` moves them at the same time and continues when both have arrived.

### Choosing how to move
| Function | Motion | On failure |
| --- | --- | --- |
| `MoveTo` | Takes the given seconds and waits until arrival | Returned as a [move_to_result](../move_to_result/README.md) |
| `TeleportTo[]` | Instant | The `[]` call fails |
| `SetGlobalTransform` | Instant | Returns no result |

[creative_device.MoveTo](../creative_device/MoveTo.md) explains how to use the result. On a prop with physics enabled, `TeleportTo[]` can succeed without moving it, while `SetGlobalTransform` works ([controlling physics props](../../../uefn/04_Gameplay_Platform/PhysicsPropControl.md)).

### Adding and removing tags
You can tag objects from code even after they are placed in the level. The `tag_key` returned by `AddTag` is the key for removing that one tag.

```verse
# Mark a searched chest and remove the mark later
Key := Chest.AddTag(searched_tag{})
if (Chest.ContainsTag[searched_tag]):
    ShowSearchedMark(Chest)
if (Chest.RemoveTag[Key]) {}
```

An object can have several tags of the same type. `RemoveTag[Key]` removes just one, so use `RemoveAllTags[searched_tag]` to remove the whole type. See [tag](../../Verse/tag/README.md) and [has_tags](../../Verse/has_tags/README.md) for making and searching tags.

## Behavior and notes
- `GetTransform` and `GetGlobalTransform` return the same place in different types: X, Y and Z of `/UnrealEngine.com/Temporary/SpatialMath`, and Forward, Left and Up of `/Verse.org/SpatialMath`. Use the second in new code so that it mixes with entity positions.
- Calling `GetTransform` on an object that may have been removed causes a runtime error. Check `IsValid[]` first.
- `MoveTo` stops an animation that is playing.
- `ContainsAllTags` succeeds with an empty array. `ContainsAnyTag` fails with one.
- `GetSimulationEntity[]` returns the topmost entity of the island, the starting point for finding Scene Graph entities from a device. It fails when there is none.
- The tag functions need a project uploaded on v43.00 or later. `TeleportTo` and `MoveTo` with a `/Verse.org/SpatialMath` `transform` need v40.00 or later.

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

# Returns the simulation entity at the root of the experience this `creative_object` is operating within.
# * The simulation entity is the rootmost entity in an experience.
# * Fails if this `creative_object` is not operating in a context with a valid SimulationEntity.
(CreativeObject:creative_object).(/Fortnite.com/Devices:)GetSimulationEntity<native><public>()<transacts><decides>:entity
```

## Functions
| Function | Description |
| --- | --- |
| `GetTransform` | Returns the current transform in the X/Y/Z type. |
| `TeleportTo` | Moves it instantly. Fails if it cannot. |
| `MoveTo` | Moves it over the given seconds and waits until it arrives. |
| `GetGlobalTransform` | Returns the current transform in the Forward/Left/Up type. |
| `SetGlobalTransform` | Changes the transform instantly. |
| `AddTag` | Adds a tag and returns a `tag_key` for removing it. |
| `RemoveTag` | Removes the tag of the `tag_key`. Fails if it is gone. |
| `RemoveAllTags` | Removes every tag of the type. Fails if there was none. |
| `RemoveAllTagsExcept` | Removes every tag except the given types. Fails if nothing was removed. |
| `ContainsTag` | Succeeds if it has a tag of the type. |
| `ContainsAllTags` | Succeeds if it has every one of the types. |
| `ContainsAnyTag` | Succeeds if it has at least one of the types. |
| `GetSimulationEntity` (extension) | Returns the topmost entity of the island. Fails if there is none. |
