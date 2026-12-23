# vote_option_interface.CastVote

> Summary: Attempts to cast a vote for ‘Agent’ If the voting agent has votes remaining and the voting group has started a vote, the vote will be cast successfully. Fails if Agent does not have votes remaining or voting group has not started.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Attempts to cast a vote for ‘Agent’
# If the voting agent has votes remaining and the voting group has started a vote, the vote will be cast successfully.
# Fails if Agent does not have votes remaining or voting group has not started.
CastVote<public>(Agent:agent)<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Verified (v44.00, in the editor; the change of vote count and HasAgentVoted, and the vote events): `Receive vote_option_device as vote_option_interface, CastVote[P], HasAgentVoted, GetVoteCount, GetVoteGroup, GetOptionDescription before and after BeginVote → EndVote` → `beforeBegin cast=0 count=0 | after has=0 cast=1 has=1 count=1 group=some desc=[] ev=cast`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

castvote_example := class(creative_device):
    @editable
    Option:vote_option_device = vote_option_device{}

    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Check(Option, Agent)

    Check(Choice:vote_option_interface, Agent:agent):void =
        if (Choice.CastVote[Agent]):
            Print("投票した")
        else:
            Print("投票できなかった")
```
