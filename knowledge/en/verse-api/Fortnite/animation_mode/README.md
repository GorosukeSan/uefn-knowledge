# animation_mode

> Summary: Animation play modes.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices/CreativeAnimation`

## Declaration
```verse
# Animation play modes.
animation_mode<native><public> := enum:
    # Stop after playing the animation once.
    OneShot
    # Reverse direction after reaching the final `keyframe_delta`, then play the animation in reverse.
    PingPong
    # Play the animation in a loop. This requires the animation ends exactly where it began.
    Loop
```
