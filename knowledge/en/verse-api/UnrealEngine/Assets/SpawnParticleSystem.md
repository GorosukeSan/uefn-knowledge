# Assets.SpawnParticleSystem

> Summary: Assets.SpawnParticleSystem
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Assets`

## Declaration
```verse
SpawnParticleSystem<native><public>(Asset:particle_system, Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, ?Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation = external {}, ?StartDelay:float = external {})<transacts>:cancelable

SpawnParticleSystem<native><public>(Asset:particle_system, Position:(/Verse.org/SpatialMath:)vector3, ?Rotation:(/Verse.org/SpatialMath:)rotation = external {}, ?StartDelay:float = external {})<transacts>:cancelable
```

- Overloads: 2

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `Play the weapon's MuzzleFlash (particle_system) in front of the player 20 times at 0.5 s intervals, then Cancel` → no error.

## Example
```verse
using { /UnrealEngine.com/Assets }
using { /Verse.org/Assets }
using { /Verse.org/SpatialMath }
using { /Verse.org/Simulation }

Burst(Effect:particle_system, Where:vector3)<transacts>:cancelable =
    # The returned cancelable can stop it midway
    SpawnParticleSystem(Effect, Where, ?StartDelay := 0.5)
```
