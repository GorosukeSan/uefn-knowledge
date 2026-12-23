# remove_channel_error

> Summary: Error returned when a channel cannot be removed via the `RemoveChatChannel` function.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Chat`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
# Error returned when a channel cannot be removed via the `RemoveChatChannel` function.
remove_channel_error<public> := class<computes>:
```

- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Specification
- In the editor, `RemoveChatChannel` of a registered `voice_channel` / `text_channel` is `remove=ok`.
