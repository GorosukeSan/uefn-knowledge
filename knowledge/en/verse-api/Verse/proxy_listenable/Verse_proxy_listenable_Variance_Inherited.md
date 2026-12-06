# proxy_listenable.Verse_proxy_listenable_Variance_Inherited

> Summary: proxy_listenable.Verse_proxy_listenable_Variance_Inherited
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/Verse`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4210}
(/Verse.org/Verse/proxy_listenable:)Verse_proxy_listenable_Variance_Inherited<private>():tuple(payload, payload, payload) = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
- `@available {MinUploadedAtFNVersion := 4210}` (usable in projects uploaded with v42.10 or later)

## Notes
- Cannot be called from user code because of `<private>`.
