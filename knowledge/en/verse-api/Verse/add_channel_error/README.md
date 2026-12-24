# add_channel_error

> Summary: The error `AddChatChannel` returns when it could not register a chat channel.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Chat`

You get it in the `result` returned by `Entity.AddChatChannel(Channel)` for a [text_channel](../text_channel/README.md) or a [voice_channel](../voice_channel/README.md). If `GetSuccess[]` fails, the channel is not registered: do not store it as the active channel, and write a log line.

The error is empty and does not say why. There are two causes to check.

- The group already has more members than the limit when you register it (100 for text, 80 for voice)
- The same channel is already registered

One registration per channel is enough. You can add members to the `agent_group` afterwards. The [text_channel sample](../text_channel/README.md) shows everything from registration to cleanup.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
# Error returned when a channel cannot be added via the `AddChatChannel` function.
add_channel_error<public> := class<computes>:
```

- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Related
- [remove_channel_error](../remove_channel_error/README.md)
- [Chat channels](../../../uefn/04_Gameplay_Platform/ChatChannels.md)
