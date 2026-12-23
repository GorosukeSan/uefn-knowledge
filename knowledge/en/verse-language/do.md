# do

> Summary: `do` starts the body of a `for`, either in the one-line form `for (...) do expr` or as `for:` plus `do:`. No other control expression takes it.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
for (X := 1..3) do X * 2          # one line
for:                              # separate clauses
    X := 1..3
    X <> 2
do:
    X
```

## Rules
- `for (X := 1..3) do X * 2` returns an array. `for (...) do:` is the same as `for (...):`.
- In the `for:` form write one generator or filter per line, then the body under `do:`.
- `if (cond) do`, `loop do:`, `block do:` and a standalone `do:` are V3100. `case (X) do:` is V3102.
- `do` cannot be used as a definition name.

## Samples
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

do_demo_device := class(creative_device):
    # Separate clauses when there are many conditions
    EvenDoubled()<transacts>:[]int =
        for:
            X := 1..10
            Mod[X, 2] = 0
        do:
            X * 2

    OnBegin<override>()<suspends>:void =
        Print("count={EvenDoubled().Length}")
```

## Common mistakes
- Adding `do` to `if` or `loop`.
- Forgetting `do:` in the `for:` form.
- Using it as for a `while` (there is no `while` as of v44.10).

## Related
[for](for.md) / [loop](loop.md) / [then_else](then_else.md) / [block](block.md)
