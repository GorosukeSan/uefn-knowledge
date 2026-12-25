# for

> Summary: `for` iterates an array, map, string or `..` range and returns an array of the body values. Elements that fail a condition or failable expression in the parentheses are skipped.
> Applies to: UEFN v44.10

## Syntax
```verse
for (X : Values):                  # elements
for (I -> X : Values):             # index and element
for (K -> V : Table):              # map key and value
for (I := 0..3):                   # range (both ends included)
for (X : Values, X > 1, Y := Table[X]):   # filter and bind
for (X : A, Y : B):                # nested (left is outer)
```

## Rules
### Result
- The result is always an array. Iterating a map does not give a map (returning it as `[string]int` is V3510).
- It never fails, so it can be written directly inside a `<decides>` function.

### Ranges
- `0..3` has 4 elements, `5..5` one. `3..0` is empty; there is no descending iteration.
- The bounds are evaluated once at the start.
- `for (I : 0..3)`, float ranges, and storing a range outside `for` are V3552.
- Ranges exist only in `for`. The iteration forms of `sync` / `rush` / `race` are V3552.

### In the parentheses (failure context)
- A failing element is skipped and its `set` operations are rolled back.
- Bound names are usable in later conditions and the body (V3506 after the `for`).
- `<suspends>` functions cannot be called (V3512). A `set` requires the function to have the `<transacts>` effect; a function with no specifier has it by default.
- A `for (cond)` without a generator is allowed: one element on success, none on failure.

### Body
- It is not a failure context (`B[X]` is V3512). `<suspends>` calls are allowed.
- `break` is not allowed (V3581; inside a `loop` it leaves that loop). `return` leaves the function.
- Options cannot be iterated (V3524).

### Order
- Maps iterate in insertion order.
- Changing the array or map in the body does not change what is being iterated.
- Strings iterate by UTF-8 byte (`char`).

## Observed behaviour
- v44.10: order of two ranges, maps in insertion order, `set` of filtered-out elements rolled back, modifying the array does not change the count.

## Samples
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

for_demo_device := class(creative_device):
    # Doubles only the positive elements
    DoublePositive(Values:[]int)<transacts>:[]int =
        for (X : Values, X > 0):
            X * 2

    # Collects only the indices that resolve
    Pick(Values:[]int, Indices:[]int)<transacts>:[]int =
        for (I : Indices, X := Values[I]):
            X

    OnBegin<override>()<suspends>:void =
        Doubled := DoublePositive(array{-1, 2, 3})
        Picked := Pick(Doubled, array{1, 5})
        for (I -> X : Picked):
            Print("{I}: {X}")
```

## Common mistakes
- Trying to skip elements in the body; put the condition in the parentheses.
- Iterating `0..A.Length` (one too many).
- Expecting a map from `for`.

## Related
[loop](loop.md) / [array](array.md) / [map](map.md) / [generator](generator.md) / [do](do.md) / [if](if.md) / [failure](failure.md)
