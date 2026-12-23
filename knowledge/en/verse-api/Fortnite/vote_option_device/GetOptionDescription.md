# vote_option_device.GetOptionDescription

> Summary: vote_option_device.GetOptionDescription
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
GetOptionDescription<override>():message = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `Group values → BeginVote → each option's GetVoteGroup, CastVote(P), HasAgentVoted, GetVoteCount, a second CastVote → EndVote, and the order of events` → `max=1 time=0.000000 options=1 q=[] optionGroup=some desc=[] | before voted=0 count=0 castBeforeBegin=0 | cast=1 voted=1 count=1 | castAgain=0 count=1 | ev=begin,cast,win,end`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getoptiondescription_example := class(creative_device):
    @editable
    Device:vote_option_device = vote_option_device{}

    OnBegin<override>()<suspends>:void =
        Print(Device.GetOptionDescription())
```
