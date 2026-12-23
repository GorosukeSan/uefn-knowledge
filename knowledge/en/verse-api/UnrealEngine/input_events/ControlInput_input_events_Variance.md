# input_events.ControlInput_input_events_Variance

> Summary: input_events.ControlInput_input_events_Variance
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/ControlInput`

## Declaration
```verse
(/UnrealEngine.com/ControlInput/input_events:)ControlInput_input_events_Variance<private>():tuple(t, t, t, t) = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Not tested in the editor (v44.00): an internal function of `<private>` (used to tell the compiler about type variance).

## Notes
- Cannot be called from user code because of `<private>`.
