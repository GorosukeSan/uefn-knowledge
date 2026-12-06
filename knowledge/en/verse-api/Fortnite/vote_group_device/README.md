# vote_group_device

> Summary: Represents a poll. For example, in a poll “What to have for lunch?” the group represents the question and contains the possible answers. Owns the overall state of the poll and keeps track of available options. A group can have multiple options, connected via an internal ID.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Represents a poll.
# For example, in a poll “What to have for lunch?” the group represents the question and contains the possible answers.
# Owns the overall state of the poll and keeps track of available options.
# A group can have multiple options, connected via an internal ID.
vote_group_device<public> := class<concrete><final>(creative_device_base):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `BeginVoteEvent` | `BeginVoteEvent<final><public>:listenable(tuple()) = external {}` | Triggered when voting begins. |
| `EndVoteEvent` | `EndVoteEvent<final><public>:listenable(tuple()) = external {}` | Triggered when voting has completed. |
| `VoteTiedEvent` | `VoteTiedEvent<final><public>:listenable(tuple()) = external {}` | Triggered when voting ends and at least two options are tied for first place. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [BeginVote](BeginVote.md) | Allows votes to be cast for this group’s options, and starts a timer if applicable. |
| [EndVote](EndVote.md) | Prevents any more votes from being cast and picks a winner based on vote count. |
| [GetVotingOptions](GetVotingOptions.md) | Get the list of options currently in this voting group. |
| [GetTimeLimit](GetTimeLimit.md) | The amount of time this poll is available before ending, in seconds. If set to zero, the poll will not be ended by a tim |
| [GetPollQuestion](GetPollQuestion.md) | The display text for this poll. For example the string “What to have for lunch?” |
| [GetMaxVotesPerPlayer](GetMaxVotesPerPlayer.md) | The total number of times each player can vote in this poll. If zero or less, players cannot vote. |
