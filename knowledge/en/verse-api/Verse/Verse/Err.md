# Verse.Err

> Summary: Stops Verse with a message. It is a last resort for something that should never happen.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## How to use it
It never returns, so you can write it where any type is expected. That lets it fill a branch that has no sensible value.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

# A 3-lane course. Any other number is a bug in the caller
GetLaneOffset(Lane:int)<computes>:float =
    case (Lane):
        0 => -300.0
        1 => 0.0
        2 => 300.0
        _ => Err("Lane must be 0, 1 or 2")
```

Do not use it for things that happen in normal play, such as not having enough coins. Return those to the caller with `<decides>` or a [result](../result/README.md).

## Behavior and notes
- The next line does not run, and neither does cleanup written in `defer` (v44.00).
- More than the calling function stops. When called inside a spawned task, it also stopped the caller and other tasks spawned from the same device. Code in other `component`s and devices kept running (v44.10).
- Changes made earlier in the same frame are rolled back. A `Print` just before it is marked `(Rolling Back)` (v44.00).

## Declaration
```verse
# Halts the Verse runtime with error `Message`.
Err<native><public>(Message:string)<computes><predicts>:false
```

## Related
- [result](../result/README.md)
- [Runtime symptoms and their causes](../../../uefn/01_VerseLanguage/RuntimeSymptoms.md)
