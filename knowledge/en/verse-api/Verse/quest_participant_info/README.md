# quest_participant_info

> Summary: Describes how a participant relates to a quest.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/Progression`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Describes how a participant relates to a quest.
quest_participant_info<native><public> := class<castable>(member_info_interface):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Contribute` | `var<private> Contribute<native><public>:logic = external {}` | Whether this participant may make progress on the quest; `true` by default. Write it with `SetContribute`. |
| `Observe` | `var<private> Observe<native><public>:logic = external {}` | Whether this participant may observe quest state; `true` by default. Write it with `SetObserve`. |
| `Receive` | `var<private> Receive<native><public>:logic = external {}` | Whether this participant may receive rewards; `true` by default. Write it with `SetReceive`. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [SetContribute](SetContribute.md) | Sets `Contribute`, enrolling or withdrawing this participant's contribution on the quest that holds this info. |
| [SetObserve](SetObserve.md) | Sets `Observe`, enrolling or withdrawing this participant as an observer of the quest that holds this info. |
| [SetReceive](SetReceive.md) | Sets `Receive`, enrolling or withdrawing this participant as a reward recipient of the quest that holds this info. |
