# chat_channel.Enable

> Summary: chat_channel.Enable
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Chat`

## Declaration
```verse
Enable<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Disable on the voice_channel side → Enable with a variable of type chat_channel` → `afterEnable base=on asVoice=on`

## Example
```verse
using { /Verse.org/Chat }
using { /Verse.org/AgentGroup }
using { /Verse.org/Simulation }

Open(Channel:chat_channel(member_info_interface)):void =
    Channel.Enable()
```
