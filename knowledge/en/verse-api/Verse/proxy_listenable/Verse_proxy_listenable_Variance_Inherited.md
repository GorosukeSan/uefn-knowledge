# proxy_listenable.Verse_proxy_listenable_Variance_Inherited

> Summary: proxy_listenable.Verse_proxy_listenable_Variance_Inherited
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Verse`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4210}
(/Verse.org/Verse/proxy_listenable:)Verse_proxy_listenable_Variance_Inherited<private>():tuple(payload, payload, payload) = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
- `@available {MinUploadedAtFNVersion := 4210}` (usable in projects uploaded with v42.10 or later)

## Behavior in the editor
- Not tested in the editor (v44.00): an internal function of `<private>` (used to tell the compiler about type variance).

## Specification
- The declaration is `(…/proxy_listenable:)Verse_proxy_listenable_Variance_Inherited<private>():tuple(payload, payload, payload) = external {}` with `@available {MinUploadedAtFNVersion := 4210}`. It is used 3 times, one more `payload` than `Verse_proxy_listenable_Variance`. It is a covariant shape with empty arguments where `payload` appears only in the return. Not verified in the UEFN editor.

## Notes
- Cannot be called from user code because of `<private>`.
