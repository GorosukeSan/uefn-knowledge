# text_channel.Enable

> Summary: Allows users to communicate on the channel.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Chat`

## Declaration
```verse
# Allows users to communicate on the channel.
Enable<override><native>():void
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Disable → Enable a registered text_channel` → `add=ok afterDisable=off afterEnable=on remove=ok`

## Example
```verse
using { /Verse.org/Chat }
using { /Verse.org/AgentGroup }
using { /Verse.org/Simulation }

Open(Channel:text_channel(has_text_member_info)):void =
    Channel.Enable()
```
