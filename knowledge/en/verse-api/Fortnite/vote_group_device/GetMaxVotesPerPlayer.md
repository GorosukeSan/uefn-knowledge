# vote_group_device.GetMaxVotesPerPlayer

> Summary: The total number of times each player can vote in this poll. If zero or less, players cannot vote.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# The total number of times each player can vote in this poll.
# If zero or less, players cannot vote.
GetMaxVotesPerPlayer<final><public>():int = external {}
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

getmaxvotesperplayer_example := class(creative_device):
    @editable
    Device:vote_group_device = vote_group_device{}

    OnBegin<override>()<suspends>:void =
        Print("1 人あたりの投票数 {Device.GetMaxVotesPerPlayer()}")
```
