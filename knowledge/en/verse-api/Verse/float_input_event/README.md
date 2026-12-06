# float_input_event

> Summary: An input_event produced by a float-valued input_action, such as an analog trigger.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/Input`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
# An input_event produced by a float-valued input_action, such as an analog trigger.
float_input_event<native><public> := class<epic_internal>(input_event(float)):
```

- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Behavior in the editor
(Unverified)
