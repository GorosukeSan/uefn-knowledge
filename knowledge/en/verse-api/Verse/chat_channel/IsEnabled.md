# chat_channel.IsEnabled

> Summary: chat_channel.IsEnabled
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Chat`

## Declaration
```verse
IsEnabled<override>()<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Put a voice_channel in a variable of type chat_channel: default → Disable → Enable` → `default=on afterDisable=off afterEnable=on`

## Example
```verse
using { /Verse.org/Chat }
using { /Verse.org/AgentGroup }
using { /Verse.org/Simulation }

Report(Channel:chat_channel(member_info_interface)):void =
    if (Channel.IsEnabled[]):
        Print("channel is open")
    else:
        Print("channel is closed")
```
