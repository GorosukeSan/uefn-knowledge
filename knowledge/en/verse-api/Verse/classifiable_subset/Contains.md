# classifiable_subset.Contains

> Summary: Succeeds if `element_type` is present in `InSet`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3800}
@experimental
# Succeeds if `element_type` is present in `InSet`.
(InSet:classifiable_subset(t) where t:castable_subtype(k), k:type).Contains<public>(element_type:castable_subtype(k))<decides><reads>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `@available {MinUploadedAtFNVersion := 3800}` (usable in projects uploaded with v38.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands
- Extension function: call `X.Contains(...)` on a value of `classifiable_subset`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Contains[a / c / parent / child / tag] on a classifiable_subset of {a, child}` → `a=t c=f parent=t child=t tag=t`

## Example
```verse
using { /Verse.org/Simulation }

item := class<castable>{}
sword := class(item){}

HasSword(Set:classifiable_subset(item))<reads><decides>:void =
    Set.Contains[sword]
```
