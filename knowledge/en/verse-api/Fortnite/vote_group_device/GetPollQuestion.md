# vote_group_device.GetPollQuestion

> Summary: The display text for this poll. For example the string “What to have for lunch?”
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# The display text for this poll.
# For example the string “What to have for lunch?”
GetPollQuestion<final><public>():message = external {}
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

getpollquestion_example := class(creative_device):
    @editable
    Device:vote_group_device = vote_group_device{}

    OnBegin<override>()<suspends>:void =
        Question := Device.GetPollQuestion()
        Print(Question)
```
