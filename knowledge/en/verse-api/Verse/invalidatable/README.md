# invalidatable

> Summary: Implemented by classes whose instances can become invalid at runtime.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/Verse`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Implemented by classes whose instances can become invalid at runtime.
invalidatable<native><public> := interface(disposable):
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [IsValid](IsValid.md) | Succeeds if this object is still valid. |
