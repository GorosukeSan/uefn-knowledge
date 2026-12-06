# Verse.MakeProxyListenable

> Summary: Construct a new proxy listenable object by wrapping another listenable.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Construct a new proxy listenable object by wrapping another listenable.
MakeProxyListenable<native><public>(L:listenable(payload) where payload:type)<reads><converges>:proxy_listenable(payload)
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `<converges>`: A pure computation that always terminates
- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `MakeProxyListenable on event(int) and Subscribe → Signal twice on the original event` → `count=2 sum=7`
