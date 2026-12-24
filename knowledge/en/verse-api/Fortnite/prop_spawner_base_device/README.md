# prop_spawner_base_device

> Summary: The parent of devices that spawn a set object and can remove everything they spawned.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
You cannot create this type directly (`<epic_internal>`); [physics_boulder_device](../physics_boulder_device/README.md) and [physics_tree_device](../physics_tree_device/README.md) inherit it. To spawn any prop anywhere, use [SpawnProp](../Devices/SpawnProp.md).

## How to use it
With this parent as the parameter type, one function handles both boulders and trees. This example clears and replaces every trap with a button.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

trap_reset_device := class(creative_device):

    @editable
    ResetButton:button_device = button_device{}

    @editable
    Boulders:[]physics_boulder_device = array{}

    @editable
    Trees:[]physics_tree_device = array{}

    OnBegin<override>()<suspends>:void =
        loop:
            ResetButton.InteractedWithEvent.Await()
            for (Boulder : Boulders):
                Replace(Boulder)
            for (Tree : Trees):
                Replace(Tree)

    # Accepts both boulders and trees
    Replace(Spawner:prop_spawner_base_device):void =
        Spawner.DestroyAllSpawnedObjects()
        Spawner.SpawnObject()
```

`DestroyAllSpawnedObjects` removes only what that device spawned. Objects from other devices, or placed in the level, stay.

With [physics_boulder_device](../physics_boulder_device/README.md), it removes only boulders that are already rolling. The one on the base stays, and the `SpawnObject` that follows replaces it.

## Declaration
```verse
# Base class for devices that spawn a prop object.
prop_spawner_base_device<public> := class<abstract><epic_internal>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Spawns the prop associated with this device.
    SpawnObject<public>():void = external {}

    # Destroys all props spawned from this device.
    DestroyAllSpawnedObjects<public>():void = external {}
```

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables this device. |
| `Disable` | Disables this device. |
| `SpawnObject` | Spawns the prop associated with this device. |
| `DestroyAllSpawnedObjects` | Destroys all props spawned from this device. |
