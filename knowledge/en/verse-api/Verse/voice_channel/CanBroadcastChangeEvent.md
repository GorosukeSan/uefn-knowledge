# voice_channel.CanBroadcastChangeEvent

> Summary: Signalled when a member's `CanBroadcast` changes while they hold one of the channel's slots. Returns a subscribable with a payload of the member and their new `CanBroadcast` value.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Chat`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4220}
# Signalled when a member's `CanBroadcast` changes while they hold one of the channel's slots.
# Returns a subscribable with a payload of the member and their new `CanBroadcast` value.
CanBroadcastChangeEvent<public>():listenable(tuple(agent, logic)) = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
- `@available {MinUploadedAtFNVersion := 4220}` (usable in projects uploaded with v42.20 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `After registering, set CanBroadcast of the member info to false / re-add with the default info → event counts and values` → `afterSetVar=1(false) afterReAdd=1(false)`

## Example
```verse
using { /Verse.org/Chat }
using { /Verse.org/AgentGroup }
using { /Verse.org/Simulation }

Watch(Channel:voice_channel(has_voice_member_info)):cancelable =
    Channel.CanBroadcastChangeEvent().Subscribe(OnChanged)

OnChanged(Change:tuple(agent, logic)):void =
    Member := Change(0)
    if (Change(1)?):
        Print("can broadcast")
    else:
        Print("muted")
```
