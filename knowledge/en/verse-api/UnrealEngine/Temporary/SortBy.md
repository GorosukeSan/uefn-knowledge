# Temporary.SortBy

> Summary: Stably sort `Array` using `Less` where `Less` succeeding indicates `Left` should precede `Right`
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary`

## Declaration
```verse
# Stably sort `Array` using `Less` where `Less` succeeding indicates `Left` should precede `Right`
SortBy<native><public>((Array:[]t, Less:type {_(:t, :t)<computes><decides>:void}) where t:type)<computes>:[]t
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<computes>`: pure computation

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SortBy({3,1,2,1}, A < B)` → `[1,1,2,3]`
