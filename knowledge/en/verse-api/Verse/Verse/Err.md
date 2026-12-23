# Verse.Err

> Summary: Halts the Verse runtime with error `Message`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Halts the Verse runtime with error `Message`.
Err<native><public>(Message:string)<computes><predicts>:false
```

## Properties (from the declaration)
- `<computes>`: pure computation

## Behavior in the editor
- Partially verified (UEFN, in the editor (VerseVM, v44.00)): neither `Print` on the line after `Err` nor `Print` inside the reserved defer appeared. `Print` after the last suspend (including lines before `Err`) had `(Rolling Back)` attached in the output (the running transaction is rolled back)

## Example
```verse
# 到達しないはずの枝の印として使う
Pick(Kind:int)<computes>:string =
    if (Kind = 0) then "zero"
    else if (Kind = 1) then "one"
    else Err("unknown kind")
```
