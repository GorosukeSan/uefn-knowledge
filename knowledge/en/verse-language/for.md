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
for (I := 1..3, J := 1..I):        # later ranges can use earlier names
for (Limit?, I := 1..3):           # condition first
```

## Rules
### Result
- The result is always an array. Iterating a map does not give a map (returning it as `[string]int` is V3510).
- Skipping every element does not make the `for` fail; the result is an empty array.

### Ranges
- `0..3` has 4 elements, `5..5` one. `3..0` is empty; there is no descending iteration.
- The bounds are evaluated once at the start.
- `for (I : 0..3)`, float ranges, and storing a range outside `for` are V3552.
- Ranges can be written only in `for` and [first](#only-the-first-match-first). The iteration forms of `sync` / `rush` / `race` are V3552.

### In the parentheses (failure context)
| Clause | Result |
|---|---|
| `X : Values` | Elements of an array, map, string or [generator](generator.md) |
| `I -> X : Values` / `K -> V : Table` | Also takes the index or key |
| `I := 0..3` / `I:int = 0..3` | Range |
| `X > 1` / `Y := Table[X]` | Skips the element on failure |
| `Y := X * 2` / `var T:int = X * 2` | Definition; need not be failable |
| Only `X := array{1, 2}` | V3524; use `:` for arrays |
| `X : Point` (tuple) / `X : MaybeInt` (option) | V3524 |
| `I -> X := 1..3` | V3546; ranges have no index |
| `_ : Values` | V3514; give it a name |
| Defining a name that exists outside or in the same parentheses | V3532 |
| `X : A, X > 0; X < 9` | V3547; do not mix `,` and `;` |

- Clauses are evaluated left to right. A condition before the generator is checked before iterating; if it fails the result is empty.
- Filter a `logic` with `Flag?`. `for (X : Values, Flag)` compiles but skips nothing even when `Flag` is `false`.
- A failing element is skipped and its `set` operations are rolled back.
- Bound names are usable in later conditions and the body (V3506 after the `for`).
- `<suspends>` functions cannot be called (V3512). A `set` requires the function to have the `<transacts>` effect; a function with no specifier has it by default, and a `<computes>` or `<reads>` function gives V3512.
- A `for (cond)` without a generator is allowed: one element on success, none on failure.

### Body
- In an ordinary function it is not a failure context (`B[X]` is V3512).
- When the `for` itself is in a failure context (a `<decides>` function, an `if` condition, `option{}`), the body may fail. That does not skip the element: the whole `for` fails and `set`s from earlier elements are rolled back.
- `<suspends>` calls are allowed. Elements run one after another; `spawn` in the body to run them concurrently.
- `break` is not allowed (V3581; inside a `loop` it leaves that loop).
- `return` leaves the function, but is V3534 when the array of the `for` is itself the function's return value (fine in a void function).
- On one line write `for (X : A) do X * 2` or `for (X : A) { X * 2 }`. `for (X : A): X * 2` is V3514.

```verse
# Skips indices that do not resolve
PickAny(Values:[]int, Indices:[]int)<transacts>:[]int =
    for (I : Indices, X := Values[I]) { X }

# Fails as a whole if any index does not resolve
PickAll(Values:[]int, Indices:[]int)<transacts><decides>:[]int =
    for (I : Indices) { Values[I] }
```

### Only the first match: `first`
- `first` takes the same parentheses as `for` and returns the body value of the first element whose conditions all succeed.
- It fails when nothing matches, so it belongs in a failure context (V3512 elsewhere).
- A failure in the body fails the whole `first` without trying the next element. Put conditions in the parentheses.

```verse
FirstOver(Values:[]int, Limit:int)<transacts><decides>:int =
    first (X : Values, X > Limit):
        X
```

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
