# trigger_base_device.Reset

> Summary: Starts counting the activations again, so a trigger that used up its limit can fire once more.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Resets the number of times this device has been activated. This will set `GetTriggerCountRemaining` back to `0`
(/Fortnite.com/Devices/trigger_base_device:)Reset<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
In v44.00, with a limit of 2, three triggers activated it twice and left `0` remaining. After `Reset()` the remaining count was 2 again and the next `Trigger()` activated it. The digest comment says it goes back to `0`, but here it was the same as the limit.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

reset_example := class(creative_device):
    @editable
    Device:trigger_device = trigger_device{}

    OnBegin<override>()<suspends>:void =
        # Start counting the activations again
        Device.Reset()
```
