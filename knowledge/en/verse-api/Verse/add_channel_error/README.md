# add_channel_error

> Summary: Error returned when a channel cannot be added via the `AddChatChannel` function.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Chat`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
# Error returned when a channel cannot be added via the `AddChatChannel` function.
add_channel_error<public> := class<computes>:
```

- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Specification
- `AddChatChannel` in the editor is `add=ok` for both voice_channel and text_channel.
