# modifier.Evaluate

> Summary: modifier.Evaluate
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
Evaluate<native_callable><public>(InValue:t)<reads>:t
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Addition and multiplication implementing modifier(int)` → `add1(5)=6 mul2(5)=10`
