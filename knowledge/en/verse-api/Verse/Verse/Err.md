# Verse.Err

> Summary: Halts the Verse runtime with error `Message`.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## Declaration
```verse
# Halts the Verse runtime with error `Message`.
Err<native><public>(Message:string)<computes><predicts>:false
```

## Properties (from the declaration)
- `<computes>`: pure computation

## Behavior in the editor
- v44.00: neither `Print` on the line after `Err` nor `Print` inside the reserved defer appeared. `Print` after the last suspend (including lines before `Err`) had `(Rolling Back)` attached in the output (the running transaction is rolled back)
- v44.10: calling `Err` inside a spawned task also stopped the caller and another task spawned earlier from the same device, without running their defer. Loops in another component and another device kept running until the error window was closed

## Example
```verse
# Use as a marker for a branch that should be unreachable
Pick(Kind:int)<computes>:string =
    if (Kind = 0) then "zero"
    else if (Kind = 1) then "one"
    else Err("unknown kind")
```
