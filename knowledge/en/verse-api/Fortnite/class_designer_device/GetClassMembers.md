# class_designer_device.GetClassMembers

> Summary: Returns an array of agents that are currently of *Class* defined by this device.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns an array of agents that are currently of *Class* defined by this device.
GetClassMembers<public>()<reads>:[]agent = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Number of GetClassMembers and IsOfClass(P)` → `members=1 isOfClass=1`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# このデバイスで定義された *Class* に現在属する `agent` の配列を返す。
getclassmembers_example := class(creative_device):
    @editable
    Target:class_designer_device = class_designer_device{}

    OnBegin<override>()<suspends>:void =
        Agents := Target.GetClassMembers()
        Print("GetClassMembers: {Agents.Length} 人")
```
