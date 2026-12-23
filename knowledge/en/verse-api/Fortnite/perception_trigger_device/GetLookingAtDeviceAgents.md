# perception_trigger_device.GetLookingAtDeviceAgents

> Summary: Returns an array of agents that are currently of the class defined by this device.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns an array of agents that are currently of the class defined by this device.
GetLookingAtDeviceAgents<public>()<reads>:[]agent = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getlookingatdeviceagents_example := class(creative_device):
    @editable
    Device:perception_trigger_device = perception_trigger_device{}

    OnBegin<override>()<suspends>:void =
        Viewers := Device.GetLookingAtDeviceAgents()
        Print("このデバイスを見ている人: {Viewers.Length}")
```
