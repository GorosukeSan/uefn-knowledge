# voice_channel.EndBroadcastEvent

> Summary: Signalled when a member of this channel stops speaking on it. Returns a subscribable with a payload of the `agent` that stopped speaking.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Chat`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4220}
# Signalled when a member of this channel stops speaking on it.
# Returns a subscribable with a payload of the `agent` that stopped speaking.
EndBroadcastEvent<public>():listenable(agent) = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
- `@available {MinUploadedAtFNVersion := 4220}` (usable in projects uploaded with v42.20 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Register a player as a member → number of times heard in a 0.5-second subscription (no voice was spoken)` → `subscribed end=0`

## Example
```verse
using { /Verse.org/Chat }
using { /Verse.org/AgentGroup }
using { /Verse.org/Simulation }

Watch(Channel:voice_channel(has_voice_member_info)):cancelable =
    # 話し終えたエージェントを受け取る
    Channel.EndBroadcastEvent().Subscribe(OnStopped)

OnStopped(Member:agent):void =
    Print("stopped speaking")
```
