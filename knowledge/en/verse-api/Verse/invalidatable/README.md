# invalidatable

> Summary: Implemented by classes whose instances can become invalid at runtime.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Verse`

## Declaration
```verse
# Implemented by classes whose instances can become invalid at runtime.
invalidatable<native><public> := interface(disposable):
    # Succeeds if this object is still valid.
    IsValid<public>()<transacts><decides>:void
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [IsValid](IsValid.md) | Succeeds if this object is still valid. |
