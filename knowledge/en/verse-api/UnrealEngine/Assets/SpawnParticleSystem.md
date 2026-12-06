# Assets.SpawnParticleSystem

> Summary: Assets.SpawnParticleSystem
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Assets`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
SpawnParticleSystem<native><public>(Asset:particle_system, Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, ?Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation = external {}, ?StartDelay:float = external {})<transacts>:cancelable

SpawnParticleSystem<native><public>(Asset:particle_system, Position:(/Verse.org/SpatialMath:)vector3, ?Rotation:(/Verse.org/SpatialMath:)rotation = external {}, ?StartDelay:float = external {})<transacts>:cancelable
```

- Overloads: 2

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
