# creative_device_base

> Summary: The common parent of built-in devices, such as buttons and triggers, and the [creative_device](../creative_device/README.md) you write yourself.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
You can neither create nor inherit from it (`<epic_internal>`). To write your own device, inherit from `creative_device`.

The one function of its own is the tag search `FindCreativeObjectsWithTag`. Every device has it, so inside a `creative_device` you can search from `Self`. Call it on another device when a class that is not a device does the search.

```verse
# Search from a class that holds a device
for (Object : OwnerDevice.FindCreativeObjectsWithTag(event_gate_tag), Gate := barrier_device[Object]):
    Gate.Disable()
```

It finds nothing when called on a device that was only constructed in code, such as `button_device{}`. Call it on one placed in the level. See [creative_device.FindCreativeObjectsWithTag](../creative_device/FindCreativeObjectsWithTag.md) for details.

The version that takes a tag value (`event_gate_tag{}`) is deprecated. Pass the type instead.

## Declaration
```verse
# Base class for creative_device.
creative_device_base<native><public> := class<abstract><epic_internal>(creative_object):

# Generates a `creative_object_interface` for every creative object that has any tag of type `tag_type`. Will not find anything if called on a default constructed object.
(InCreativeDevice:creative_device_base).FindCreativeObjectsWithTag<public>(tag_type:castable_subtype(tag))<transacts>:generator(creative_object_interface) = external {}

@deprecated {Message := "Use the overload that takes a tag type instead of a tag instance."}
# DEPRECATED - use corresponding extension methods that takes a tag type instead of a tag instance.
# Generates a `creative_object_interface` for every creative object that has been marked with the specified `Tag`. Will not find anything if called on a default constructed object.
(InCreativeDevice:creative_device_base).FindCreativeObjectsWithTag<public>(Tag:tag)<transacts>:generator(creative_object_interface) = external {}
```
