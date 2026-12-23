# proxy_listenable.Verse_proxy_listenable_Variance

> Summary: proxy_listenable.Verse_proxy_listenable_Variance
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## Declaration
```verse
(/Verse.org/Verse/proxy_listenable:)Verse_proxy_listenable_Variance<private>():tuple(payload, payload) = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- An internal function of `<private>` (used to tell the compiler about type variance).

## Notes
- Cannot be called from user code because of `<private>`.
