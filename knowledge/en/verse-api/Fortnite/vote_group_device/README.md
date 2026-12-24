# vote_group_device

> Summary: Runs one poll: it opens voting, closes it and picks the winning option.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it to let players vote on the next map or rule. This device is the question, and each answer is a [vote_option_device](../vote_option_device/README.md). Only options with the same name in *Voting Group* count for this group. The default name is the same on every device, so use different names if you place two or more polls.

It tallies the votes but has no buttons for voting. Prepare buttons or a UI yourself and call `CastVote` on the option when one is chosen. The [voting sample](../../../uefn/06_Samples/VoteSelect.md) writes the whole thing in Verse without these devices.

## How to use it
Start with `BeginVote` and close with `EndVote`. This example uses two buttons as ballot boxes and closes after 20 seconds.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

rule_vote_device := class(creative_device):

    @editable
    VoteGroup:vote_group_device = vote_group_device{}

    @editable
    NightButton:button_device = button_device{}

    # An option with the same Voting Group name as the group
    @editable
    NightOption:vote_option_device = vote_option_device{}

    @editable
    FogButton:button_device = button_device{}

    @editable
    FogOption:vote_option_device = vote_option_device{}

    @editable
    VoteSeconds:float = 20.0

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            NightButton.InteractedWithEvent.Subscribe(OnNightPressed)
            FogButton.InteractedWithEvent.Subscribe(OnFogPressed)
            NightOption.WinVoteEvent.Subscribe(OnNightWin)
            FogOption.WinVoteEvent.Subscribe(OnFogWin)
            VoteGroup.VoteTiedEvent.Subscribe(OnTied)
        VoteGroup.BeginVote()
        Sleep(VoteSeconds)
        VoteGroup.EndVote()

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnNightPressed(Agent:agent):void =
        Vote(Agent, NightOption)

    OnFogPressed(Agent:agent):void =
        Vote(Agent, FogOption)

    Vote(Agent:agent, Option:vote_option_device):void =
        if (Option.CastVote[Agent]):
            Print("Vote accepted")
        else:
            Print("Voting is closed or the player has no votes left")

    OnNightWin(MaybeAgent:?agent):void =
        Print("Night rules win")

    OnFogWin(MaybeAgent:?agent):void =
        Print("Fog rules win")

    # A tie falls back to the night rules
    OnTied():void =
        Print("Tied, so night rules are used")
```

The result arrives at `WinVoteEvent` of the winning option. When first place is tied, `VoteTiedEvent` of the group arrives instead. The game stalls if nothing happens after a tie, so always write what to do: vote again, or pick a default.

Call `BeginVote` after subscribing. If you start first, you miss the result of a poll that ends before you subscribe.

## Behavior and notes
- `CastVote` fails until `BeginVote` is called.
- `GetMaxVotesPerPlayer` returns how many times each player can vote. With 0 or less, nobody can vote. The default was 1 (v44.00).
- If `GetTimeLimit` is 0, time does not end the poll. The default was 0 (v44.00), so the poll does not end until you call `EndVote`.
- In a poll with a winner, the events arrived in the order `BeginVoteEvent`, `CastVoteEvent`, `WinVoteEvent`, `EndVoteEvent` (v44.00). By the time you receive `EndVoteEvent`, the winner has been announced.
- `GetPollQuestion` and `GetVotingOptions` return the question and the options, so a voting screen does not need the same text written again in Verse.

## Declaration
```verse
# Represents a poll.
# For example, in a poll “What to have for lunch?” the group represents the question and contains the possible answers.
# Owns the overall state of the poll and keeps track of available options.
# A group can have multiple options, connected via an internal ID.
vote_group_device<public> := class<concrete><final>(creative_device_base):
    # Allows votes to be cast for this group’s options, and starts a timer if applicable.
    BeginVote<final><public>():void = external {}

    # Prevents any more votes from being cast and picks a winner based on vote count.
    EndVote<final><public>():void = external {}

    # Triggered when voting begins.
    BeginVoteEvent<final><public>:listenable(tuple()) = external {}

    # Triggered when voting has completed.
    EndVoteEvent<final><public>:listenable(tuple()) = external {}

    # Triggered when voting ends and at least two options are tied for first place.
    VoteTiedEvent<final><public>:listenable(tuple()) = external {}

    # Get the list of options currently in this voting group.
    GetVotingOptions<final><public>():[]vote_option_interface = external {}

    # The amount of time this poll is available before ending, in seconds.
    #  If set to zero, the poll will not be ended by a time limit.
    GetTimeLimit<final><public>():float = external {}

    # The display text for this poll.
    #  For example the string “What to have for lunch?”
    GetPollQuestion<final><public>():message = external {}

    # The total number of times each player can vote in this poll.
    #  If zero or less, players cannot vote.
    GetMaxVotesPerPlayer<final><public>():int = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `BeginVoteEvent` | `listenable(tuple())` | Arrives when voting begins. |
| `EndVoteEvent` | `listenable(tuple())` | Arrives when voting has completed. |
| `VoteTiedEvent` | `listenable(tuple())` | Arrives when voting ends with at least two options tied for first place. |

## Functions
| Function | Description |
| --- | --- |
| `BeginVote` | Opens voting and starts the timer if there is one. |
| `EndVote` | Closes voting and picks a winner by vote count. |
| `GetVotingOptions` | Returns the options currently in the group. |
| `GetTimeLimit` | Returns the time limit in seconds. 0 means no time limit. |
| `GetPollQuestion` | Returns the text of the question. |
| `GetMaxVotesPerPlayer` | Returns how many times each player can vote. With 0 or less, players cannot vote. |

## Related
- [vote_option_device, an option in the poll](../vote_option_device/README.md)
- [Choose a stage or rule by vote](../../../uefn/06_Samples/VoteSelect.md)
