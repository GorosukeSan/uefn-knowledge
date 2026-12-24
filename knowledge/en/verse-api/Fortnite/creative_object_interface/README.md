# creative_object_interface

> Summary: The interface for things that have a position and tags. Searching devices and props by tag returns this type.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
What `FindCreativeObjectsWithTag` finds may be a device or a prop, so it comes back as this type. As is, you can read its position and check its tags. For anything specific to a type, such as pressing or hiding, convert it with `type_name[Object]`.

```verse
# Open only the tagged barriers
for (Object : FindCreativeObjectsWithTag(event_gate_tag), Gate := barrier_device[Object]):
    Gate.Disable()
```

Objects that cannot be converted are skipped by the `for`, so tagged props do no harm. See [creative_device.FindCreativeObjectsWithTag](../creative_device/FindCreativeObjectsWithTag.md) for searching and [creative_object](../creative_object/README.md) for how the types relate.

You cannot add it to your own class (`<epic_internal>`).

## Behavior and notes
- `ContainsTag` and the like come from [has_tags](../../Verse/has_tags/README.md) and need a project uploaded on v43.00 or later.
- `GetTags`, which returned a view of the tags, is deprecated. Use the `has_tags` functions.

## Declaration
```verse
creative_object_interface<native><public> := interface<epic_internal>(positional, @available {MinUploadedAtFNVersion := 4300} has_tags):

@deprecated {Message := "Use the `has_tags` interface on the creative object instead of `GetTags`."}
# Returns a queryable `tag_view` which can be used to query the tags on `CreativeObject`.
(CreativeObject:creative_object_interface).GetTags<native><public>()<transacts>:tag_view
```
