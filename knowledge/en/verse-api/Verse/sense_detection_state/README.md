# sense_detection_state

> Summary: Detection lifecycle stage carried on every perception event.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/Perception`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
# Detection lifecycle stage carried on every perception event.
sense_detection_state<native><public> := enum<open>:
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Values
```verse
Active  # Continuous detection begins.
Inactive  # Continuous detection ends.
Instant  # A single fire-and-done detection with no begin/end pairing.
```

## Notes
- Experimental (`@experimental`) feature.
