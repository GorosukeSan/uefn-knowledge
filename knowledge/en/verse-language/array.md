# array

> Summary: `[]t` is a value-type array. `A[I]` fails when out of range, `+` concatenates and `set A[I] = V` updates an element (needs a failure context). Changes made after copying or passing an array do not affect the copy.
> Applies to: UEFN v44.00

## Syntax
```verse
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
- Widening the element type is allowed (`[]int` to `[]any`); the reverse, and `[]int` to `[]float`, are not.
- If the same condition fails later, the element updates are rolled back.
- `for (I -> X : A)` gives index and element. Growing `A` while iterating does not change the number of iterations.
- `[]int` cannot be a map key (as of v44.10; string is the exception).
- Measured in a Verse runtime outside UEFN, the cost of element updates and appends was roughly independent of array size. Assigning a whole array copies it.
- `string` is an array, so the same rules apply ([string](string.md)).

### What compiles
`A` is a `var A:[]int`.

| Code | Result |
|---|---|
| `set A[0] += 5` | Compiles (in a failure context) |
| `set A[0] = A[1]` | V3502. Bind `X := A[1]` first, then `set A[0] = X` |
| `set A += array{4}`, `set A += (4, 5)` | Compile |
| `set A += 4` | V3509. Wrap it: `array{4}` |
| `set A += B` (`B` is `[]any`) | V3509 |
| `set A = false`, `A:[]int = false` | Compile. The array is empty |
| `A:[]int = map{}` | V3509 |
| `array{1} + array{"a"}` | Compiles. The result is `[]comparable`, so it does not fit `[]int` |
| `A.Length()` | V3509 (`Length` is not a function) |

A function `F` with a single `[]int` parameter can be called as `F(1, 2, 3)`. `F(1)` is not a tuple and is V3509; write `F(array{1})`.

### Functions for finding, removing and replacing
Results for `L := array{10, 20, 30, 20}`:

| Code | Result | Fails when |
|---|---|---|
| `L.Find[20]` | `1` (first matching index) | The value is missing |
| `L.Last[]` / `L.Last[1]` | `20` / `30` (last / one before the last) | Empty array, out of range |
| `L.Slice[1, 3]` | `20, 30` (the end index is excluded) | Out of range |
| `L.Insert[1, array{99}]` | `10, 99, 20, 30, 20` | Out of range |
| `L.RemoveElement[0]` | `20, 30, 20` (by index) | Out of range |
| `L.RemoveFirstElement[20]` | `10, 30, 20` (by value, one) | The value is missing |
| `L.RemoveAllElements(20)` | `10, 30` | Never |
| `L.Remove[1, 3]` | `10, 20` (by range) | Out of range |
| `L.ReplaceElement[0, 5]` | `5, 20, 30, 20` | Out of range |
| `L.ReplaceFirstElement[20, 7]` | `10, 7, 30, 20` | The value is missing |
| `L.ReplaceAllElements(20, 7)` | `10, 7, 30, 7` | Never |
| `L.ReplaceAll(array{20, 30}, array{9})` | `10, 9, 20` (replaces a run of elements) | Never |

- None of them change the original array. Assign the result back: `if (New := L.RemoveElement[0]) { set L = New }`.
- Call the ones that never fail with parentheses. The wrong brackets, as in `L.RemoveAllElements[20]` or `L.Last()`, are V3511.
- Functions that search by value (`Find`, `RemoveFirstElement` and so on) do not accept arrays of an ordinary class without `<unique>` (V3509).
- There is no `Add`, `First` or `Contains`. Use `set L += array{X}`, `L[0]` and `L.Find[X]`.
- Usage examples: [array API](../verse-api/Verse/array/README.md).

## Observed behaviour
- v44.00: updates after `B := A` do not reach `B`; appending during a `for` keeps the initial iteration count.
- v44.00: out-of-range reads and writes fail and the length does not change.

## Samples
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

array_demo_device := class(creative_device):
    # Fails if either index is out of range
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
- Iterating `0..A.Length` (`..` includes the end, so one too many). Write `0..A.Length - 1`; on an empty array it runs zero times and does not fail.
- Indexing with parentheses as with tuples.

## Related
[for](for.md) / [string](string.md) / [tuple](tuple.md) / [map](map.md) / [failure](failure.md) / [array API](../verse-api/Verse/array/README.md)
