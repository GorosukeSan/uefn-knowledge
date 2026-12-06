# animation_mode

> Summary: Animation play modes.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices/CreativeAnimation`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Animation play modes.
animation_mode<native><public> := enum:
```

## Values
```verse
OneShot  # Stop after playing the animation once.
PingPong  # Reverse direction after reaching the final `keyframe_delta`, then play the animation in reverse.
Loop  # Play the animation in a loop. This requires the animation ends exactly where it began.
```
