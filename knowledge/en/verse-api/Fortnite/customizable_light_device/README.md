# customizable_light_device

> Summary: Turns a placed light on and off, or dims it, in response to what happens in the game.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it to show a state with light, such as an alarm, a blackout or a correct answer. From Verse you can only switch it and change the brightness in fixed steps. To drive the color or intensity value directly, use the Scene Graph `light_component`, as in the [blinking light](../../../uefn/06_Samples/BlinkingLight.md) sample.

## How to use it
This example blinks the light a few times when a trigger fires, then restores it.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

alarm_light_device := class(creative_device):

    @editable
    Alarm:trigger_device = trigger_device{}

    @editable
    Light:customizable_light_device = customizable_light_device{}

    @editable
    BlinkCount:int = 6

    @editable
    BlinkSeconds:float = 0.3

    OnBegin<override>()<suspends>:void =
        loop:
            Alarm.TriggeredEvent.Await()
            for (Index := 1..BlinkCount):
                Light.Toggle()
                Sleep(BlinkSeconds)
            Light.Reset()
```

The final `Reset` returns the light to its initial state, so it ends the same way whether the number of blinks is odd or even.

While blinking, the code is not waiting for the trigger, so firing it again does not start a second blink on top of the first.

To fade a light in steps, call `DimLight` several times with a pause in between. Each call changes the brightness by *Dimming Amount* set in the editor, and `UndimLight` brightens it by the same amount. The default is a large 70%, so lower it if you want several steps.

## Declaration
```verse
# Used to create a light which can have its color and brightness manipulated in response to in-game events.
customizable_light_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Resets the light to its initial state.
    (/Fortnite.com/Devices/customizable_light_device:)Reset<public>():void = external {}

    # Turns on the light.
    TurnOn<public>():void = external {}

    # Turns off the light.
    TurnOff<public>():void = external {}

    # Toggles between `TurnOn` and `TurnOff`.
    Toggle<public>():void = external {}

    # Dims the light by *Dimming Amount*.
    DimLight<public>():void = external {}

    # Brightens the light by *Dimming Amount*.
    UndimLight<public>():void = external {}
```

## Functions
| Function | Description |
| --- | --- |
| `TurnOn` | Turns the light on. |
| `TurnOff` | Turns the light off. |
| `Toggle` | Switches between on and off. |
| `DimLight` | Dims the light by *Dimming Amount*. |
| `UndimLight` | Brightens the light by *Dimming Amount*. |
| `Reset` | Returns the light to its initial state. |
| `Enable` | Enables the device. |
| `Disable` | Disables the device. |

## Related
- [Switch a blinking light to a danger signal](../../../uefn/06_Samples/BlinkingLight.md)
- [Lighting notes](../../../uefn/03_UI_Presentation/LightingAndNonLumen.md)
