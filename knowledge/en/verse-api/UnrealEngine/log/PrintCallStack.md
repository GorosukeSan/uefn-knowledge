# log.PrintCallStack

> Summary: Prints the current script call stack using the given log level.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/Diagnostics`

## Declaration
```verse
# Prints the current script call stack using the given log level.
PrintCallStack<native><public>(?Level:log_level = external {})<computes>:void
```

## Properties (from the declaration)
- `<computes>`: pure computation

## Behavior in the editor
- Partially verified (v43.12, in the editor): `log{Channel := ...}.PrintCallStack()` → one item starting with 'Truncated callstack follows:' (followed by lines of `LogVerse:`) appeared in the Verse output, with its log channel name, at Normal.

## Example
```verse
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /Verse.org/Simulation }

my_channel := class(log_channel){}

Run():void =
    Logger := log{Channel := my_channel}
    # 呼び出し元の流れをログに出す
    Logger.PrintCallStack(?Level := log_level.Verbose)
```
