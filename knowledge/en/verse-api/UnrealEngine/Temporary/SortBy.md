# Temporary.SortBy

> Summary: Stably sort `Array` using `Less` where `Less` succeeding indicates `Left` should precede `Right`
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary`

## Declaration
```verse
# Stably sort `Array` using `Less` where `Less` succeeding indicates `Left` should precede `Right`
SortBy<native><public>((Array:[]t, Less:type {_(:t, :t)<computes><decides>:void}) where t:type)<computes>:[]t
```

## Properties (from the declaration)
- `<computes>`: pure computation

## Behavior in the editor
- v44.00: `SortBy({3,1,2,1}, A < B)` → `[1,1,2,3]`

## Example
```verse
using { /UnrealEngine.com/Temporary }

Ascending(Values:[]int)<computes>:[]int =
    # Succeeds when the comparison function says left is less than right
    SortBy(Values, Less)

Less(A:int, B:int)<computes><decides>:void =
    A < B
```
