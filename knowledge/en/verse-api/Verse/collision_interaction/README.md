# collision_interaction

> Summary: Specifies how a collision volume pair should interact. See collision_profile.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Specifies how a collision volume pair should interact. See collision_profile.
collision_interaction<native><public> := enum:
```

## Values
```verse
Ignore  # The pair will not be detected by Overlap and Sweep queries. The pair will not collide in the physics simulation.
Overlap  # The pair will be detected by Overlap and Sweep queries. The pair will not collide in the physics simulation.
Block  # The pair will be detected by Overlap and Sweep queries. The pair will collide in the physics simulation.
```

## Behavior in the editor
- Partially verified (v44.00, in the editor): `The responses of StationaryBlockAll and DynamicIgnoreAll from both directions` → `stationaryBlockAll vs dynamic=B dynamicIgnoreAll vs stationary=I`
