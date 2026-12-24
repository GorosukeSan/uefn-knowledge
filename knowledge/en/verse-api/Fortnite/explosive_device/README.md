# explosive_device

> Summary: Explodes and damages everything around it when it is destroyed or triggered from code.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for barrels that blow up when shot, or bombs on a timer. If you want continuous damage in an area without an explosion, use [damage_volume_device](../damage_volume_device/README.md).

## How to use it
Pressing the detonator sets off the bomb three seconds later. After ten more seconds it is restored and can be used again.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

timed_bomb_device := class(creative_device):

    @editable
    Detonator:button_device = button_device{}

    @editable
    Bomb:explosive_device = explosive_device{}

    @editable
    FuseSeconds:float = 3.0

    @editable
    RestoreSeconds:float = 10.0

    OnBegin<override>()<suspends>:void =
        loop:
            Agent := Detonator.InteractedWithEvent.Await()
            Sleep(FuseSeconds)
            Bomb.Explode(Agent)
            Sleep(RestoreSeconds)
            # Without Reset it will not explode again
            Bomb.Reset()
```

By default the bomb has 1 health and goes off when shot. If only the button should set it off, turn off *Can be Damaged* in the Details panel.

`Explode` always takes the agent who caused the explosion. The same agent arrives in `ExplodedEvent`, so you can score by who set it off.

To use the device again, call `Reset`. In v44.00, calling `Explode` a second time without `Reset` did nothing, and it exploded again after `Reset`.

Pressing the button again during the countdown does not start a second one. The `Await` loop only starts waiting for the next press after the bomb has been restored.

## Declaration
```verse
# Hazard which deals damage in a radius around it when destroyed or triggered.
explosive_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when this device explodes.
    # Sends the `agent` that caused the explosion.
    ExplodedEvent<public>:listenable(agent) = external {}

    # Shows this device in the world.
    Show<public>():void = external {}

    # Hides this device from the world.
    Hide<public>():void = external {}

    # Resets this device.
    (/Fortnite.com/Devices/explosive_device:)Reset<public>():void = external {}

    # Triggers this device to explode. Passes `Agent` as the instigator of the resulting `ExplodedEvent`.
    Explode<public>(Agent:agent):void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `ExplodedEvent` | `listenable(agent)` | Signaled when this device explodes. Sends the `agent` that caused the explosion. |

## Functions
| Function | Description |
| --- | --- |
| `Show` | Shows this device in the world. |
| `Hide` | Hides this device from the world. |
| `Reset` | Resets this device so that it can explode again. |
| `Explode` | Triggers this device to explode. `Agent` is the instigator sent by `ExplodedEvent`. |
