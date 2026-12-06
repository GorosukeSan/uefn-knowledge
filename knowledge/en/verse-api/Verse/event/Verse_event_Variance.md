# event.Verse_event_Variance

> Summary: event.Verse_event_Variance
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/Verse`

## Declaration
```verse
(/Verse.org/Verse/event:)Verse_event_Variance<private>(:t):tuple(t, t) = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Notes
- Cannot be called from user code because of `<private>`.
