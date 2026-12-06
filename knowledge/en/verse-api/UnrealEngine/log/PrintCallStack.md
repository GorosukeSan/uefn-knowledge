# log.PrintCallStack

> Summary: Prints the current script call stack using the given log level.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/Diagnostics`

## Declaration
```verse
# Prints the current script call stack using the given log level.
PrintCallStack<native><public>(?Level:log_level = external {})<computes>:void
```

## Properties (from the declaration)
- `<computes>`: pure computation

## Behavior in the editor
- Partially verified (v43.12, in the editor): `log{Channel := ...}.PrintCallStack()` → one item starting with 'Truncated callstack follows:' (followed by lines of `LogVerse:`) appeared in the Verse output, with its log channel name, at Normal.
