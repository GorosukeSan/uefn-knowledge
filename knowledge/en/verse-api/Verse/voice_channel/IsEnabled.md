# voice_channel.IsEnabled

> Summary: Returns if any user can communicate on the channel.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Chat`

## Declaration
```verse
# Returns if any user can communicate on the channel.
IsEnabled<override><native>()<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- v44.00: `Default → Disable → Enable on a voice_channel that is not registered` → `default=on afterDisable=off afterEnable=on`

## Example
```verse
using { /Verse.org/Chat }
using { /Verse.org/AgentGroup }
using { /Verse.org/Simulation }

Report(Channel:voice_channel(has_voice_member_info)):void =
    if (Channel.IsEnabled[]):
        Print("channel is open")
    else:
        Print("channel is closed")
```
