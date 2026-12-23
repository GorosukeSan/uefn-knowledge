# chat_channel.Disable

> Summary: chat_channel.Disable
> Applies to: UEFN v44.10 | Module: `/Verse.org/Chat`

## Declaration
```verse
Disable<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `With a variable of type chat_channel, Disable → IsEnabled from the voice_channel side` → `afterDisable base=off asVoice=off`

## Specification
- No arguments.

## Example
```verse
using { /Verse.org/Chat }
using { /Verse.org/AgentGroup }
using { /Verse.org/Simulation }

Close(Channel:chat_channel(member_info_interface)):void =
    Channel.Disable()
```
