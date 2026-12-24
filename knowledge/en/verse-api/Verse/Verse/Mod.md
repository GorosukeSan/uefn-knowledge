# Verse.Mod

> Summary: Returns the remainder of dividing two `int`s. The result is never negative, even for negative input.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## How to use it
It is handy for an index that wraps around, such as menu items or patrol points.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

menu_cursor := class:
    Items:[]string
    var Index:int = 0

    # Step is 1 for next, -1 for previous
    Move(Step:int):void =
        if (NewIndex := Mod[Index + Step, Items.Length]):
            set Index = NewIndex

    GetCurrent()<transacts><decides>:string =
        Items[Index]
```

Going back from the first item gives `-1`, but `Mod[-1, 5]` is `4`, so you can use it directly as an array index.

## Behavior and notes
- It fails when the divisor is 0. In the example, nothing happens when `Items` is empty.
- In C++ and C#, `%` gives a negative remainder for a negative number. Watch for this when porting code.
- There is no `float` version (v44.10). To keep an angle within one turn, compute it yourself, for example with `X - Y * Floor[X / Y]`.

## Declaration
```verse
@rtfm_always_open
# Returns the remainder of `X/Y` as defined by Euclidean division, i.e.:
# * `Mod[X,Y] = X - Quotient(X/Y)*Y`
# * `0 <= Mod[X,Y] < Abs(Y)`
# Fails if `Y=0`.
Mod<native><public>(X:int, Y:int)<computes><decides><predicts>:int
```

## Related
- [Floor](Floor.md)
