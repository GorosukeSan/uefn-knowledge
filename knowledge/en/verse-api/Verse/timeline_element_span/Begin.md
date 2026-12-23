# timeline_element_span.Begin

> Summary: Called when the timeline's update range, specified by `Range` first enters this element's spanReturns an optional interrupt reason that prematurely terminates the current update when set.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Timeline`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4410}
# Called when the timeline's update range, specified by `Range` first enters this element's spanReturns an optional interrupt reason that prematurely terminates the current update when set.
Begin<native><native_callable><public>():?timeline_update_interrupt
```

## Properties (from the declaration)
- Called from native code (many of these are meant to be overridden, for example event receivers)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
- `@available {MinUploadedAtFNVersion := 4410}` (usable in projects uploaded with v44.10 or later)

## Behavior in the editor
(Unverified)
