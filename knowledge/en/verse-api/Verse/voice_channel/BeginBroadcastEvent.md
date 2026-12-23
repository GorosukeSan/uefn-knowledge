# voice_channel.BeginBroadcastEvent

> Summary: Signalled when a member of this channel starts speaking on it. Returns a subscribable with a payload of the speaking `agent`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Chat`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4220}
# Signalled when a member of this channel starts speaking on it.
# Returns a subscribable with a payload of the speaking `agent`.
BeginBroadcastEvent<public>():listenable(agent) = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
- `@available {MinUploadedAtFNVersion := 4220}` (usable in projects uploaded with v42.20 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Register a player as a member → number of times heard in a 0.5-second subscription (no voice was spoken)` → `subscribed begin=0`

## Example
```verse
using { /Verse.org/Chat }
using { /Verse.org/AgentGroup }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

vinfo := class(has_voice_member_info):
    var CanBroadcast<override>:logic = true

OnBegin(A:agent):void =
    Print("speaking")

Watch(C:voice_channel(vinfo)):cancelable =
    C.BeginBroadcastEvent().Subscribe(OnBegin)
```
