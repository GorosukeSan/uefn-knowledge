# vote_option_device

> Summary: One option in a poll. It receives votes, counts them and tells you when it wins.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it together with a [vote_group_device](../vote_group_device/README.md). Place one per choice and give it the same name in *Voting Group* as the group. How to open and close a poll and handle ties is on the group's page.

## How to use it
`CastVote` can fail, so call it inside an `if` or `logic{}`. This example takes votes from a button in front of the option and shows the current count on a billboard.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

vote_booth_device := class(creative_device):

    @editable
    VoteButton:button_device = button_device{}

    @editable
    Option:vote_option_device = vote_option_device{}

    @editable
    Board:billboard_device = billboard_device{}

    CountText<localizes>(Count:int):message = "{Count} votes"

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            VoteButton.InteractedWithEvent.Subscribe(OnPressed)
            Option.CastVoteEvent.Subscribe(OnVoted)
        ShowCount()

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnPressed(Agent:agent):void =
        Accepted := logic{Option.CastVote[Agent]}
        if (not Accepted?):
            Print("The vote was not accepted")

    OnVoted(Voter:agent):void =
        ShowCount()

    ShowCount():void =
        Board.SetText(CountText(Option.GetVoteCount()))
        Board.UpdateDisplay()
```

Do not write `if (not Option.CastVote[Agent])`. Changes made inside `not` are rolled back even on success, so the vote would not remain. To act only on failure, store the result first and then check it, as in the example.

The billboard is updated from `CastVoteEvent`, not from the button handler, so it also changes when a vote comes from somewhere else, such as a UI.

`CastVote` fails when voting has not started or the player has no votes left. To show "you have already voted", check `HasAgentVoted` on failure. It tells you whether the player voted for this option.

`GetVoteGroup` returns an empty `option` when there is no group with the same name. If votes never go through, use it to check the connection.

## Declaration
```verse
vote_option_device<public> := class(vote_option_interface, creative_device_base):
    CastVote<override>(Agent:agent)<transacts><decides>:void = external {}

    GetVoteCount<override>():int = external {}

    GetVoteGroup<override>():?vote_group_device = external {}

    HasAgentVoted<override>(Agent:agent)<transacts><decides>:void = external {}

    CastVoteEvent<override>:listenable(agent) = external {}

    WinVoteEvent<override>:listenable(?agent) = external {}

    GetOptionDescription<override>():message = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `CastVoteEvent` | `listenable(agent)` | Arrives when a vote is cast for this option. Sends the voter. |
| `WinVoteEvent` | `listenable(?agent)` | Arrives when this option wins. Sends an `?agent`, which may be empty. |

## Functions
| Function | Description |
| --- | --- |
| `CastVote` | Casts a vote for a player. Fails if voting has not started or no votes are left. |
| `HasAgentVoted` | Succeeds if the player has voted for this option. |
| `GetVoteCount` | Returns the number of votes for this option. |
| `GetVoteGroup` | Returns the group this option belongs to, or empty if there is none. |
| `GetOptionDescription` | Returns the text to show for this option. |

## Related
- [vote_group_device, which opens and closes the poll](../vote_group_device/README.md)
- [vote_option_interface](../vote_option_interface/README.md)
