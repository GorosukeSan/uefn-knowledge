# creative_device

> Summary: Inherit from this to create a custom creative device. Inherited classes will appear in the UEFN content browser the next time Verse compiles. Instances of your derived `creative_device` can then be placed in the island by dragging them from the content browser into the scene.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Inherit from this to create a custom creative device. Inherited classes will appear in the UEFN content browser the next time Verse compiles. Instances of your derived `creative_device` can then be placed in the island by dragging them from the content browser into the scene.
creative_device<native><public> := class<concrete>(creative_object_interface):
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
