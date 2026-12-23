# quest_participant_info

> Summary: Describes how a participant relates to a quest.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Progression`

## Declaration
```verse
# Describes how a participant relates to a quest.
quest_participant_info<native><public> := class<castable>(member_info_interface):
    # Sets `Contribute`, enrolling or withdrawing this participant's contribution on the quest that holds this info.
    SetContribute<final><native><public>(InContribute:logic)<transacts>:void

    # Sets `Observe`, enrolling or withdrawing this participant as an observer of the quest that holds this info.
    SetObserve<final><native><public>(InObserve:logic)<transacts>:void

    # Sets `Receive`, enrolling or withdrawing this participant as a reward recipient of the quest that holds this info.
    SetReceive<final><public>(InReceive:logic)<transacts>:void = external {}

    # Whether this participant may make progress on the quest; `true` by default.
    # Write it with `SetContribute`.
    var<private> Contribute<native><public>:logic = external {}

    # Whether this participant may observe quest state; `true` by default.
    # Write it with `SetObserve`.
    var<private> Observe<native><public>:logic = external {}

    # Whether this participant may receive rewards; `true` by default.
    # Write it with `SetReceive`.
    var<private> Receive<native><public>:logic = external {}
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

## Specification (declarations)
- Editor record: the default of `quest_participant_info{}` is `c=1o=1r=1` (Contribute, Observe and Receive are all true).
- Editor record: doing `SetContribute(false)` on `Info` of a joined membership makes both `Info` of the membership and `Info` of the membership looked up from the collection `c=0` (`member`, `inColl`).
