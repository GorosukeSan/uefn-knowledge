# log.PrintCallStack

> Summary: Prints the current script call stack using the given log level.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/Diagnostics`

## Declaration
```verse
# Prints the current script call stack using the given log level.
PrintCallStack<native><public>(?Level:log_level = external {})<computes>:void
```

## Properties (from the declaration)
- `<computes>`: pure computation

## Behavior in the editor
- v43.12: `log{Channel := ...}.PrintCallStack()` → one item starting with 'Truncated callstack follows:' (followed by lines of `LogVerse:`) appeared in the Verse output, with its log channel name, at Normal.

## Example
```verse
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /Verse.org/Simulation }

my_channel := class(log_channel){}

Run():void =
    Logger := log{Channel := my_channel}
    # Print the chain of callers to the log
    Logger.PrintCallStack(?Level := log_level.Verbose)
```
