# array

> Summary: `[]t` is a value-type array. `A[I]` fails when out of range, `+` concatenates and `set A[I] = V` updates an element (needs a failure context). Changes made after copying or passing an array do not affect the copy.
> Applies to: UEFN v44.00 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
A := array{10, 20, 30}
Empty:[]int = array{}
G := array{array{1, 2}, array{3}}     # arrays of arrays; rows may differ in length
```

## Rules
- Index with square brackets. `A(0)` is V3511, a float index is V3509.
- `A[I]` succeeds only for `0 <= I < A.Length`. Out-of-range or negative indices fail; there is no runtime error. `set A[5] = 9` out of range also fails and does not grow the array.
- `set A[I] = V` outside a failure context is V3512. A failable expression cannot be the right-hand side (V3502); bind it first.
- `set A.Length = 3` is V3509.
- `+` concatenates and `set A += array{X}` appends.
- `=` compares length, order and values.
- Value semantics: after `B := A`, updating `A[0]` leaves `B` unchanged. Class elements still share the referenced object.
- `set A[0].X = 3` compiles when the element is a `struct<computes>` (and `A` is a `var`). Without `<computes>` it is V3509, so replace the whole element. A class element needs a `var` field `X`.
- `[]int` can be assigned to `[]comparable`.
- If the same condition fails later, the element updates are rolled back.
- `for (I -> X : A)` gives index and element. Growing `A` while iterating does not change the number of iterations.
- `[]int` cannot be a map key (as of v44.10; string is the exception).
- Element updates and appends are roughly independent of array size; assigning a whole array copies it (`Partially verified`).
- `string` is an array, so the same rules apply ([string](string.md)).

Use the standard extension methods for removal, insertion and search ([array API](../verse-api/Verse/array/README.md)).

## Observed behaviour
- `Verified` (v44.00): updates after `B := A` do not reach `B`; appending during a `for` keeps the initial iteration count.
- `Verified` (v44.00): out-of-range reads and writes fail and the length does not change.

## Samples
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

array_demo_device := class(creative_device):
    # Fails if either index is out of range; nothing is kept
    Swapped(Values:[]int, I:int, J:int)<transacts><decides>:[]int =
        var Result:[]int = Values
        X := Result[I]
        Y := Result[J]
        set Result[I] = Y
        set Result[J] = X
        Result

    OnBegin<override>()<suspends>:void =
        if (New := Swapped[array{1, 2, 3}, 0, 2], First := New[0]):
            Print("first={First}")
```

## Common mistakes
- Treating out-of-range access as an exception; handle it with `if` or `or`.
- Iterating `0..A.Length` (`..` includes the end, so one too many).
- Indexing with parentheses as with tuples.

## Related
[for](for.md) / [string](string.md) / [tuple](tuple.md) / [map](map.md) / [failure](failure.md) / [array API](../verse-api/Verse/array/README.md)
