# vote_option_device

> Summary: vote_option_device
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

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

## Behavior in the editor
<!-- CHK:BEGIN -->
