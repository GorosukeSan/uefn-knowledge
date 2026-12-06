# collision_channel_to_interaction

> Summary: An alias for the function type used to map a collision_channel to a collision_interaction used by  collision_profile.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# An alias for the function type used to map a collision_channel to a collision_interaction used by  collision_profile.
collision_channel_to_interaction<public> := type {_(:collision_channel)<computes>:collision_interaction}
```

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Extract GetChannelInteraction of StationaryOverlapAll into a variable and call it` → `overlapAll(stationary)=O overlapAll(dynamic)=O`
