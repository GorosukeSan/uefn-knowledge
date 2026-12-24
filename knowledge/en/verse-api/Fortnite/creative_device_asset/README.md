# creative_device_asset

> Summary: An internal type that represents a device asset. You do not use it in your own code.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Your code cannot create it (`<epic_internal>`), and no function takes one to spawn a device. [SpawnProp](../Devices/SpawnProp.md) only spawns props from a [creative_prop_asset](../creative_prop_asset/README.md). Place devices in the level and connect them with `@editable`.

## Declaration
```verse
@predicts_compatible
# Internal asset for representing creative devices.
creative_device_asset<native><public> := class<computes><final><epic_internal>:
```
