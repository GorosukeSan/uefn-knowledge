# enableable
> Summary: The interface shared by everything that can be turned on and off. It lets you stop and start different kinds of things together.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## How to use it
This stops everything players can use, including your own gimmicks, during a cutscene.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

stage_pauser := class:
    # What was stopped. Things already off are left out
    var Paused:[]enableable = array{}

    Pause(Targets:[]enableable):void =
        for (Target : Targets, Target.IsEnabled[]):
            # Calling this twice keeps what was stopped before
            set Paused += array{Target}
            Target.Disable()

    Resume():void =
        for (Target : Paused):
            Target.Enable()
        set Paused = array{}
```

Implement the interface on your own components as well, and they fit into the same array as the standard ones. No separate code per kind.

## Behavior and notes
Among standard types, components such as `interactable_component`, [text_channel](../text_channel/README.md), [map_layer](../../Fortnite/map_layer/README.md) and some devices implement it. Not every device does: if adding one to the array is a type error, call its own `Disable()` separately.

Calling `Disable` again on something already disabled is harmless (v44.00). To avoid waking up things that were off from the start, remember only the ones for which `IsEnabled[]` succeeded before stopping them.

## Declaration
```verse
# Implemented by classes whose instances can be enabled and disabled.
enableable<native><public> := interface<public>:
    # Enable this object.
    Enable<public>():void

    # Disable this object.
    Disable<public>():void

    # Succeeds if the object is enabled, fails if it’s disabled.
    IsEnabled<public>()<transacts><decides>:void
```

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Turns it on. |
| `Disable` | Turns it off. |
| `IsEnabled` | Succeeds if it is on. |
