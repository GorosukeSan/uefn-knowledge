# easeable

> Summary: Interface used to trigger easing behaviors
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4100}
@experimental
# Interface used to trigger easing behaviors
easeable<public> := interface<epic_internal>(cancelable):
```

- `@available {MinUploadedAtFNVersion := 4100}` (usable in projects uploaded with v41.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Functions
| Function | Description (digest) |
| --- | --- |
| [EaseOut](EaseOut.md) | Trigger an ease-out. Triggering an ease-out again when already easing-out, or when fully eased-out has no effect |

## Notes
- Experimental (`@experimental`) feature. Cannot be used directly from user code because of `<epic_internal>`.
