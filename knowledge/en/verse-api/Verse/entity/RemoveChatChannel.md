# entity.RemoveChatChannel

> Summary: Deregisters a `chat_channel` from the simulation this `entity` belongs to.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
# Deregisters a `chat_channel` from the simulation this `entity` belongs to.
(Entity:entity where MemberInfo:subtype(member_info_interface)).RemoveChatChannel<native><public>(Channel:chat_channel(MemberInfo)):result(void, remove_channel_error)
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)
- Extension function: call `X.RemoveChatChannel(...)` on a value of `entity`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `RemoveChatChannel on a channel that is not attached → AddChatChannel and then RemoveChatChannel` → `no channel on sim entity`
