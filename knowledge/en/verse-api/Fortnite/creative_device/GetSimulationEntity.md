# creative_device.GetSimulationEntity

> Summary: Returns the simulation entity at the root of the experience this `creative_device` is operating within. * The simulation entity is the rootmost entity in an experience. * Fails if this `creative_device` is not operating in a context with a valid SimulationEntity.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the simulation entity at the root of the experience this `creative_device` is operating within.
# * The simulation entity is the rootmost entity in an experience.
# * Fails if this `creative_device` is not operating in a context with a valid SimulationEntity.
(CreativeDevice:creative_device).(/Fortnite.com/Devices:)GetSimulationEntity<native><public>()<transacts><decides>:entity
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.GetSimulationEntity(...)` on a value of `creative_device`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetSimulationEntity[] of the test device, and the value saved in OnBegin` → `ok hasParent=0 sameAsCached=1`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 体験のルートにある simulation entity を返す。取れないと失敗する。
getsimulationentity_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        if (Entity := Self.GetSimulationEntity[]):
            Print("simulation entity が取れた")
        else:
            Print("simulation entity が無い")
```
