# creative_device_base.FindCreativeObjectsWithTag

> Summary: Generates a `creative_object_interface` for every creative object that has any tag of type `tag_type`. Will not find anything if called on a default constructed object.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Generates a `creative_object_interface` for every creative object that has any tag of type `tag_type`. Will not find anything if called on a default constructed object.
(InCreativeDevice:creative_device_base).FindCreativeObjectsWithTag<public>(tag_type:castable_subtype(tag))<transacts>:generator(creative_object_interface) = external {}

@deprecated {Message := "Use the overload that takes a tag type instead of a tag instance."}
# DEPRECATED - use corresponding extension methods that takes a tag type instead of a tag instance.
# Generates a `creative_object_interface` for every creative object that has been marked with the specified `Tag`. Will not find anything if called on a default constructed object.
(InCreativeDevice:creative_device_base).FindCreativeObjectsWithTag<public>(Tag:tag)<transacts>:generator(creative_object_interface) = external {}
```

- Overloads: 2

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.FindCreativeObjectsWithTag(...)` on a value of `creative_device_base`
- `@deprecated {Message := "Use the overload that takes a tag type instead of a tag instance."}`: deprecated

## Notes
- The overload that takes a tag instance is deprecated
