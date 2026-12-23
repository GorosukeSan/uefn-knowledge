# vote_option_interface.GetVoteCount

> Summary: Returns the total votes cast for this option.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the total votes cast for this option.
GetVoteCount<public>():int
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Verified (v44.00, in the editor; the counts before and after voting, and the vote events): `Receive vote_option_device as vote_option_interface, CastVote[P], HasAgentVoted, GetVoteCount, GetVoteGroup, GetOptionDescription before and after BeginVote → EndVote` → `beforeBegin cast=0 count=0 | after has=0 cast=1 has=1 count=1 group=some desc=[] ev=cast`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getvotecount_example := class(creative_device):
    @editable
    Option:vote_option_device = vote_option_device{}

    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Check(Option, Agent)

    Check(Choice:vote_option_interface, Agent:agent):void =
        Print("得票数 {Choice.GetVoteCount()}")
```
