# voice_channel.Enable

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
- Partially verified (v44.00, in the editor): `Disable → Enable a registered voice_channel` → `add=ok afterDisable=off afterEnable=on remove=ok`

## Example
```verse
using { /Verse.org/Chat }
using { /Verse.org/AgentGroup }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

vinfo := class(has_voice_member_info):
    var CanBroadcast<override>:logic = true

# 無効なら有効にする
EnsureOn(C:voice_channel(vinfo)):void =
    if (not C.IsEnabled[]):
        C.Enable()
```
