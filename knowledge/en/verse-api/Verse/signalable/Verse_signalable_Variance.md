# signalable.Verse_signalable_Variance

> Summary: signalable.Verse_signalable_Variance
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Verse`

## Declaration
```verse
(/Verse.org/Verse/signalable:)Verse_signalable_Variance<private>(:payload):tuple() = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Not tested in the editor (v44.00): an internal function of `<private>` (used to tell the compiler about type variance).

## Notes
- Cannot be called from user code because of `<private>`.
