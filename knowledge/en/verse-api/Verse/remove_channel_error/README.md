# remove_channel_error

> Summary: The error `RemoveChatChannel` returns when it could not take back the registration of a chat channel.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Chat`

You get it in the `result` returned by `Entity.RemoveChatChannel(Channel)`, which you call when closing a room. If `GetError[]` succeeds, the registration may still be there, so write a log line. The error is empty and does not say why.

To avoid it, keep only channels whose `AddChatChannel` succeeded in a variable, and remove that one during cleanup. You then never call it for a channel that failed to register or was already removed. The [text_channel sample](../text_channel/README.md) is written this way.

Removing the registration leaves the members in the `agent_group`. If you build a new channel with the same group, the previous members are in it from the start, so remove them first.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
# Error returned when a channel cannot be removed via the `RemoveChatChannel` function.
remove_channel_error<public> := class<computes>:
```

- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Related
- [add_channel_error](../add_channel_error/README.md)
- [Chat channels](../../../uefn/04_Gameplay_Platform/ChatChannels.md)
