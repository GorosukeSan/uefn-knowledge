# vote_option_interface

> Summary: Represents an individual choice in a poll. For example, in a poll “What to have for lunch?” an option might be “Tacos” Tracks how many times each agent has voted for this option. An option is associated with only one group device (or “poll”) via an internal ID.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `CastVoteEvent` | `CastVoteEvent<public>:listenable(agent)` | Triggered when a vote is cast by ‘agent’ |
| `WinVoteEvent` | `WinVoteEvent<public>:listenable(?agent)` | Triggered if this option wins the vote. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [CastVote](CastVote.md) | Attempts to cast a vote for ‘Agent’ If the voting agent has votes remaining and the voting group has started a vote, the |
| [GetVoteCount](GetVoteCount.md) | Returns the total votes cast for this option. |
| [GetVoteGroup](GetVoteGroup.md) | Returns the group device this option corresponds to, if any. Fails if the option is not in a group, or there is no corre |
| [HasAgentVoted](HasAgentVoted.md) | Succeeds if `Agent` has voted for this option, fails if not. |
| [GetOptionDescription](GetOptionDescription.md) | The string to display to the user when choosing which option to select. |
