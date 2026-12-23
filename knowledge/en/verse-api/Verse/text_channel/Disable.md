# text_channel.Disable

> Summary: Disables users from communicating on the channel.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Chat`

## Declaration
```verse
# Disables users from communicating on the channel.
Disable<override><native>():void
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Disable a text_channel registered with AddChatChannel (then Enable and unregister)` → `add=ok default=on afterDisable=off listed=1 remove=ok`

## Example
```verse
using { /Verse.org/Chat }
using { /Verse.org/AgentGroup }
using { /Verse.org/Simulation }

Close(Channel:text_channel(has_text_member_info)):void =
    Channel.Disable()
```
