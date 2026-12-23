# vote_option_interface.HasAgentVoted

> Summary: Succeeds if `Agent` has voted for this option, fails if not.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Succeeds if `Agent` has voted for this option, fails if not.
HasAgentVoted<public>(Agent:agent)<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Verified (v44.00, in the editor; the values before and after voting, and the vote events): `Receive vote_option_device as vote_option_interface, CastVote[P], HasAgentVoted, GetVoteCount, GetVoteGroup, GetOptionDescription before and after BeginVote → EndVote` → `beforeBegin cast=0 count=0 | after has=0 cast=1 has=1 count=1 group=some desc=[] ev=cast`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

hasagentvoted_example := class(creative_device):
    @editable
    Option:vote_option_device = vote_option_device{}

    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Check(Option, Agent)

    Check(Choice:vote_option_interface, Agent:agent):void =
        if (Choice.HasAgentVoted[Agent]):
            Print("投票済み")
        else:
            Print("未投票")
```
