# objective.GetProgress

> Summary: Returns a `message` describing progress, for example `"3 / 10"`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Progression`

## Declaration
```verse
# Returns a `message` describing progress, for example `"3 / 10"`.
GetProgress<native><native_callable><public>()<reads>:message
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Localize before and after advancing an overridden GetProgress twice` → `before="0 / 10" after2="2 / 10"`
