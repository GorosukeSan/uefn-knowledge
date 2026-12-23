# vote_option_device.GetVoteCount

> Summary: vote_option_device.GetVoteCount
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
GetVoteCount<override>():int = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->
- Verified (v44.00, in the editor; CastVote success, HasAgentVoted, GetVoteCount and CastVoteEvent agree (with a limit of 1 the second fails)): `Group values → BeginVote → each option's GetVoteGroup, CastVote(P), HasAgentVoted, GetVoteCount, a second CastVote → EndVote, and the order of events` → `max=1 time=0.000000 options=1 q=[] optionGroup=some desc=[] | before voted=0 count=0 castBeforeBegin=0 | cast=1 voted=1 count=1 | castAgain=0 count=1 | ev=begin,cast,win,end`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getvotecount_example := class(creative_device):
    @editable
    Device:vote_option_device = vote_option_device{}

    OnBegin<override>()<suspends>:void =
        Print("得票数 {Device.GetVoteCount()} 票")
```
