# easeable

> Summary: Interface used to trigger easing behaviors
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4100}
@experimental
# Interface used to trigger easing behaviors
easeable<public> := interface<epic_internal>(cancelable):
    # Trigger an ease-out.
    # Triggering an ease-out again when already easing-out, or when fully eased-out has no effect
    (/Verse.org/SceneGraph/easeable:)EaseOut<public>()<transacts>:void

    # Trigger an ease-out. If an easing_window is provided here, then it will override any previously provided window.
    # Triggering an ease-out again when already easing-out, or when fully eased-out has no effect
    (/Verse.org/SceneGraph/easeable:)EaseOut<public>(EaseOutWindow:easing_window)<transacts>:void
```

- `@available {MinUploadedAtFNVersion := 4100}` (usable in projects uploaded with v41.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Functions
| Function | Description (digest) |
| --- | --- |
| [EaseOut](EaseOut.md) | Trigger an ease-out. Triggering an ease-out again when already easing-out, or when fully eased-out has no effect |

## Notes
- Experimental (`@experimental`) feature. Cannot be used directly from user code because of `<epic_internal>`.

## Example
```verse
using { /Verse.org/SceneGraph }

Fade(R:play_skeletal_animation_result):void =
    R.Easeable.EaseOut()
```
