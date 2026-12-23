# classifiable_subset.ContainsAny

> Summary: Succeeds if any of the `element_types` are present in `InSet`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3800}
@experimental
# Succeeds if any of the `element_types` are present in `InSet`.
(InSet:classifiable_subset(t) where t:castable_subtype(k), k:type).ContainsAny<public>(element_types:[]castable_subtype(k))<decides><reads>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `@available {MinUploadedAtFNVersion := 3800}` (usable in projects uploaded with v38.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands
- Extension function: call `X.ContainsAny(...)` on a value of `classifiable_subset`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `ContainsAny[a,b] / [b] / [] on a set of only a` → `ab=ok b=fail empty=fail`

## Example
```verse
using { /Verse.org/Simulation }

item := class<castable>{}
sword := class(item){}
shield := class(item){}

HasEither(Set:classifiable_subset(item))<reads><decides>:void =
    Set.ContainsAny[array{sword, shield}]
```
