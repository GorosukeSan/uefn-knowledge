# vote_group_device.GetTimeLimit

> Summary: The amount of time this poll is available before ending, in seconds. If set to zero, the poll will not be ended by a time limit.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# The amount of time this poll is available before ending, in seconds.
# If set to zero, the poll will not be ended by a time limit.
GetTimeLimit<final><public>():float = external {}
```

## Properties (from the declaration)
- `<final>`: cannot be overridden in a derived class
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `Group values → BeginVote → each option's GetVoteGroup, CastVote(P), HasAgentVoted, GetVoteCount, a second CastVote → EndVote, and the order of events` → `max=1 time=0.000000 options=1 q=[] optionGroup=some desc=[] | before voted=0 count=0 castBeforeBegin=0 | cast=1 voted=1 count=1 | castAgain=0 count=1 | ev=begin,cast,win,end`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

gettimelimit_example := class(creative_device):
    @editable
    Device:vote_group_device = vote_group_device{}

    OnBegin<override>()<suspends>:void =
        Print("投票の時間制限 {Device.GetTimeLimit()} 秒（0 は無制限）")
```
