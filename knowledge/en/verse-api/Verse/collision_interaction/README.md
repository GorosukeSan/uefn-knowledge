# collision_interaction

> Summary: Specifies how a collision volume pair should interact. See collision_profile.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Specifies how a collision volume pair should interact. See collision_profile.
collision_interaction<native><public> := enum:
    # The pair will not be detected by Overlap and Sweep queries. The pair will not collide in the physics simulation.
    Ignore
    # The pair will be detected by Overlap and Sweep queries. The pair will not collide in the physics simulation.
    Overlap
    # The pair will be detected by Overlap and Sweep queries. The pair will collide in the physics simulation.
    Block
```

## Behavior in the editor
- Partially verified (v44.00, in the editor): `The responses of StationaryBlockAll and DynamicIgnoreAll from both directions` → `stationaryBlockAll vs dynamic=B dynamicIgnoreAll vs stationary=I`

## Specification
- How it is used in queries (digest description of `FindSweepHits`): all `Overlap` up to the first `Block` are returned, in distance order, with `Block` last. In UEFN editor records, even with the `Ignore` profile 1 each of `FindOverlapHits` / `FindSweepHits` was returned, which does not match the description that `Ignore` is not detected.

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

Describe(I:collision_interaction):string =
    case (I):
        collision_interaction.Ignore => "ignore"
        collision_interaction.Overlap => "overlap"
        collision_interaction.Block => "block"
```
