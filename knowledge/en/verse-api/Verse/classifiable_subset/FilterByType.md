# classifiable_subset.FilterByType

> Summary: Returns a new set that contains all the elements in `InSet` that are of type `element_type`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3800}
@experimental
# Returns a new set that contains all the elements in `InSet` that are of type `element_type`.
(InSet:classifiable_subset(t) where t:castable_subtype(k), k:type).FilterByType<native><public>(element_type:castable_subtype(k))<transacts>:classifiable_subset(t)
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `@available {MinUploadedAtFNVersion := 3800}` (usable in projects uploaded with v38.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands
- Extension function: call `X.FilterByType(...)` on a value of `classifiable_subset`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `FilterByType(b) on a set of a and b` → `a=fail b=ok`

## Example
```verse
using { /Verse.org/Simulation }

item := class<castable>{}
sword := class(item){}

OnlySwords(Set:classifiable_subset(item))<transacts>:classifiable_subset(item) =
    Set.FilterByType(sword)
```
