# creative_device.GetSimulationEntity

> Summary: Returns the simulation entity at the root of the experience this `creative_device` is operating within. * The simulation entity is the rootmost entity in an experience. * Fails if this `creative_device` is not operating in a context with a valid SimulationEntity.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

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
