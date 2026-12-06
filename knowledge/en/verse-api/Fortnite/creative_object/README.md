# creative_object

> Summary: Base class for creative devices and props.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Base class for creative devices and props.
creative_object<native><public> := class<epic_internal>(creative_object_interface):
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
