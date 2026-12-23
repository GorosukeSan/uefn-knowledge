# Verse.MakeProxyListenable

> Summary: Construct a new proxy listenable object by wrapping another listenable.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/Verse`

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
- Verified (v44.00, in the editor; the same value as subscribing to the original event arrives, and it stopped on Cancel): `Wait on event(int) with 2 Awaits and 1 Subscribe, and count Signals, subscription Cancel and receptions through proxy_listenable` → `log=a1,b1,sub1,sub2 proxy=sub1,sub2,sub3`

## Specification
- `@predicts_compatible`.

## Example
```verse
using { /Verse.org/Concurrency }
Expose(E:event(int))<reads>:listenable(int) = MakeProxyListenable(E)
```
