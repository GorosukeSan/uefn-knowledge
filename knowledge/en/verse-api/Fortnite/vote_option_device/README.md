# vote_option_device

> Summary: vote_option_device
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
vote_option_device<public> := class(vote_option_interface, creative_device_base):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `CastVoteEvent` | `CastVoteEvent<override>:listenable(agent) = external {}` |  |
| `WinVoteEvent` | `WinVoteEvent<override>:listenable(?agent) = external {}` |  |

## Functions
| Function | Description (digest) |
| --- | --- |
| [CastVote](CastVote.md) |  |
| [GetVoteCount](GetVoteCount.md) |  |
| [GetVoteGroup](GetVoteGroup.md) |  |
| [HasAgentVoted](HasAgentVoted.md) |  |
| [GetOptionDescription](GetOptionDescription.md) |  |
