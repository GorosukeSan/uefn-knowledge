# Verse.Localize

> Summary: Makes a `string` by localizing `Message` based on the current `locale`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Makes a `string` by localizing `Message` based on the current `locale`.
Localize<native><public>(Message:message)<reads>:string
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Localize(Hello with <localizes>) and Localize(P23N(5))` → `plain=Hello withArg=n=5`
