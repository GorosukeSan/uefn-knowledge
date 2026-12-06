# log.Print

> Summary: Print `Message` using the given log level.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/Diagnostics`

## Declaration
```verse
# Print `Message` using the given log level.
(/UnrealEngine.com/Temporary/Diagnostics/log:)Print<public>(Message:string, ?Level:log_level = external {})<computes>:void = external {}

# Print `Message` diagnostic using the given log level.
(/UnrealEngine.com/Temporary/Diagnostics/log:)Print<public>(Message:diagnostic, ?Level:log_level = external {})<computes>:void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- `<computes>`: pure computation

## Behavior in the editor
- Partially verified (v43.12, in the editor): the text of `log.Print` appeared in the session's Verse output (MCP `GetVerseOutput`), the same as `Print()`. The item's channel held the class name of the log channel (in the form `<module name>-<class name>`), and `?Level := log_level.Warning` had severity Warning (output from Print() has an empty channel).
- Partially verified (v44.00, in the editor): `log{Channel := ...}.Print (Normal / Warning) and PrintCallStack` → `printed (see VRLOG lines)`

## Notes
- When collecting logs via MCP, you can filter to only your own logs with the `GetVerseOutput` channel (so they can be told apart from Print()).
