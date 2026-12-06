# keyframed_movement_component.SetKeyframes

> Summary: Stop any ongoing animation, sets the animation path and rebases it relative to the actor's current transform. Does not start playing until you call Play().
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph/KeyframedMovement`

## Declaration
```verse
# Stop any ongoing animation, sets the animation path and rebases it relative to the actor's current transform. Does not start playing until you call Play().
SetKeyframes<native><public>(RelativeKeyframes:[]keyframed_movement_delta, PlaybackMode:keyframed_movement_playback_mode):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `HasValidAnimation, Duration, and IsPlaying before and after SetKeyframes` → `beforeSet=invalid afterSet=valid duration=0.500000 playing=false`
- Partially verified (v44.00, in the editor): `Up+100 / 0.3 seconds with pingpong → position after 0.45 seconds` → `pingpong@0.45s up=44.178037 playing=true`
