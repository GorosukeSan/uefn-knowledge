# easeable.EaseOut

> Summary: Trigger an ease-out. Triggering an ease-out again when already easing-out, or when fully eased-out has no effect
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Trigger an ease-out.
# Triggering an ease-out again when already easing-out, or when fully eased-out has no effect
(/Verse.org/SceneGraph/easeable:)EaseOut<public>()<transacts>:void

# Trigger an ease-out. If an easing_window is provided here, then it will override any previously provided window.
# Triggering an ease-out again when already easing-out, or when fully eased-out has no effect
(/Verse.org/SceneGraph/easeable:)EaseOut<public>(EaseOutWindow:easing_window)<transacts>:void
```

- Overloads: 2

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Example
```verse
using { /Verse.org/SceneGraph }

FadeOut(R:play_skeletal_animation_result):void =
    R.Easeable.EaseOut(easing_window{Duration := 0.5})
```
