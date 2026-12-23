# voice_channel.Disable

> Summary: Disables users from communicating on the channel.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Chat`

## Declaration
```verse
# Disables users from communicating on the channel.
Disable<override><native>():void
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Disable a voice_channel registered with AddChatChannel (then Enable and unregister)` → `add=ok default=on afterDisable=off listed=2 remove=ok`

## Example
```verse
using { /Verse.org/Chat }
using { /Verse.org/AgentGroup }
using { /Verse.org/Simulation }

Close(Channel:voice_channel(has_voice_member_info)):void =
    Channel.Disable()
```
