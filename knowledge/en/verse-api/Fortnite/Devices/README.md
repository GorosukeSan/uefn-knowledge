# Devices (module-level functions and values)

> Summary: The functions and values in `/Fortnite.com/Devices` that belong to no device: spawning props and searching by tag.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
| What you want | Use |
| --- | --- |
| Spawn a prop from code | [SpawnProp](SpawnProp.md) |
| Give a prop asset field an initial value | `DefaultCreativePropAsset` ([creative_prop_asset](../creative_prop_asset/README.md)) |
| Find tagged devices and props from a Scene Graph component | [FindCreativeObjectsWithTag](FindCreativeObjectsWithTag.md) |
| Find them from inside a device you wrote | [creative_device.FindCreativeObjectsWithTag](../creative_device/FindCreativeObjectsWithTag.md) |

## Behavior and notes
`GetCreativeObjectsWithTag` and `GetCreativeObjectsWithTags` are deprecated. Use `FindCreativeObjectsWithTag` in new code.

The second one could combine required and excluded tags. To replace it, filter the results with `ContainsTag`.

```verse
# Only gates that may open and are not locked
for (Object : FindCreativeObjectsWithTag(gate_tag), not Object.ContainsTag[locked_tag]):
    OpenGate(Object)
```

## Declaration
```verse
@deprecated {Message := "Use `FindCreativeObjectsWithTag` instead."}
# DEPRECATED - use `FindCreativeObjectsWithTag` instead.
# Returns an array containing all creative objects which have been marked with the specified `Tag`.
GetCreativeObjectsWithTag<native><public>(Tag:tag)<transacts>:[]creative_object_interface

@deprecated {Message := "Use `FindCreativeObjectsWithTag` instead."}
# DEPRECATED - use `FindCreativeObjectsWithTag` instead.
# Returns an array containing creative objects which have tag(s) matching the specified `SearchCriteria`.
GetCreativeObjectsWithTags<native><public>(SearchCriteria:tag_search_criteria)<transacts>:[]creative_object_interface
```
