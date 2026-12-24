# vote_option_interface

> Summary: One option of a poll, as you get it when you take all options from a voting group. You can cast votes, count them and read the option's text.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
`GetVotingOptions` on a [vote_group_device](../vote_group_device/README.md) returns an array of this type. You can handle every option from a single group reference, without connecting each one through `@editable`, which suits voting screens and result displays.

If each option has its own button or its own result, connecting the [vote_option_device](../vote_option_device/README.md) directly through `@editable` is simpler. It has the same functions and events.

## How to use it
This example gathers the options every time a poll starts and shows "option text: votes" on a row of billboards. When you add an option, you only add a billboard.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

vote_board_device := class(creative_device):

    @editable
    VoteGroup:vote_group_device = vote_group_device{}

    # One per option
    @editable
    Boards:[]billboard_device = array{}

    LineText<localizes>(Name:message, Count:int):message = "{Name}: {Count}"

    var Options:[]vote_option_interface = array{}
    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        loop:
            VoteGroup.BeginVoteEvent.Await()
            StopListening()
            set Options = VoteGroup.GetVotingOptions()
            for (Option : Options):
                set Subscriptions += array{Option.CastVoteEvent.Subscribe(OnVoted)}
            ShowCounts()

    OnEnd<override>():void =
        StopListening()

    StopListening():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnVoted(Voter:agent):void =
        ShowCounts()

    ShowCounts():void =
        for (Index -> Option : Options, Board := Boards[Index]):
            Board.SetText(LineText(Option.GetOptionDescription(), Option.GetVoteCount()))
            Board.UpdateDisplay()
```

This device only displays. Call `BeginVote`, which starts the poll, and `CastVote`, which casts a vote, somewhere else. Call `BeginVote` after `OnBegin` of this device has run. If the poll starts earlier, `BeginVoteEvent` is missed and that poll is not shown.

The option text is what you entered in the Details panel of the `vote_option_device`. It was empty as placed (v44.00). Which billboard shows which option depends on the order of the array, so use the billboards only to show results and not as places to vote.

## Behavior and notes
- `CastVote` fails when voting has not started or the player has no votes left. In v44.00 it failed before `BeginVote` with the count still at 0, and succeeded afterwards with a count of 1.
- Even when the group allows more than one vote per player, a player can vote for the same option only once.
- You do not need to check first whether someone has voted, because `CastVote` tells you. `HasAgentVoted` tells you whether the player voted for this particular option, so use it to mark their choice.
- Writing `if (not Option.CastVote[Agent])` rolls the vote back. The right way is shown on [vote_option_device](../vote_option_device/README.md).
- `GetVoteCount`, `GetVoteGroup` and `GetOptionDescription` cannot be called in the condition of an `if` or `for`. Store the result first and then compare it.

## Declaration
```verse
# Represents an individual choice in a poll.
# For example, in a poll “What to have for lunch?” an option might be “Tacos”
# Tracks how many times each agent has voted for this option.
# An option is associated with only one group device (or “poll”) via an internal ID.
vote_option_interface<public> := interface:
    # Attempts to cast a vote for ‘Agent’
    #  If the voting agent has votes remaining and the voting group has started a vote, the vote will be cast successfully.
    #  Fails if Agent does not have votes remaining or voting group has not started.
    CastVote<public>(Agent:agent)<transacts><decides>:void

    # Returns the total votes cast for this option.
    GetVoteCount<public>():int

    # Returns the group device this option corresponds to, if any.
    #  Fails if the option is not in a group, or there is no corresponding group device with the same ID.
    GetVoteGroup<public>():?vote_group_device

    # Succeeds if `Agent` has voted for this option, fails if not.
    HasAgentVoted<public>(Agent:agent)<transacts><decides>:void

    # Triggered when a vote is cast by ‘agent’
    CastVoteEvent<public>:listenable(agent)

    # Triggered if this option wins the vote.
    WinVoteEvent<public>:listenable(?agent)

    # The string to display to the user when choosing which option to select.
    GetOptionDescription<public>():message
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `CastVoteEvent` | `listenable(agent)` | Arrives when a vote is cast for this option. Sends the voter. |
| `WinVoteEvent` | `listenable(?agent)` | Arrives when this option wins. The `agent` can be empty. |

## Functions
| Function | Description |
| --- | --- |
| `CastVote` | Casts a vote for a player. Fails if voting has not started or no votes are left. |
| `HasAgentVoted` | Succeeds if the player has voted for this option. |
| `GetVoteCount` | Returns the number of votes for this option. |
| `GetVoteGroup` | Returns the group this option belongs to as a `?vote_group_device`. Empty if no group has the same name. |
| `GetOptionDescription` | Returns the text to show for this option. |

## Related
- [vote_group_device](../vote_group_device/README.md)
- [vote_option_device](../vote_option_device/README.md)
- [Vote for a stage or rule](../../../uefn/06_Samples/VoteSelect.md)
