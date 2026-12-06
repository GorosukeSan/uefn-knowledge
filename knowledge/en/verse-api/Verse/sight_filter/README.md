# sight_filter

> Summary: Predicate invoked per sight_detection_event. The event is delivered to the subscriber only when the filter succeeds.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/Perception`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Predicate invoked per sight_detection_event. The event is delivered to the subscriber only when the filter succeeds.
sight_filter<public> := type {_(:sight_detection_event)<decides><reads>:void}
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Notes
- Experimental (`@experimental`) feature.
