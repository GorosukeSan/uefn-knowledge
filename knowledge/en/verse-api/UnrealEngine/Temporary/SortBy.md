# Temporary.SortBy

> Summary: Stably sort `Array` using `Less` where `Less` succeeding indicates `Left` should precede `Right`
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary`

## Declaration
```verse
# Stably sort `Array` using `Less` where `Less` succeeding indicates `Left` should precede `Right`
SortBy<native><public>((Array:[]t, Less:type {_(:t, :t)<computes><decides>:void}) where t:type)<computes>:[]t
```

## Properties (from the declaration)
- `<computes>`: pure computation

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SortBy({3,1,2,1}, A < B)` → `[1,1,2,3]`

## Example
```verse
using { /UnrealEngine.com/Temporary }

Ascending(Values:[]int)<computes>:[]int =
    # 比較関数が「左が右より小さい」ときに成功する
    SortBy(Values, Less)

Less(A:int, B:int)<computes><decides>:void =
    A < B
```
