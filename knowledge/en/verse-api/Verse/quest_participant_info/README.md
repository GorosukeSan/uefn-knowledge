# quest_participant_info
> Summary: Three switches that describe how someone takes part: whether they advance the quest, observe it, and receive its rewards.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Progression`

## When to use it
For ordinary participation, `quest_participant_info{}` is enough. All three start as `true`.

Change them to add someone as a spectator, or to give latecomers no reward.

## How to use it
Adds a participant who receives no reward. The three values cannot be written at creation, so change them with the `Set` functions afterwards.

(type-checked, v44.10)
```verse
using { /Verse.org/Progression }

JoinWithoutReward(Quest:quest, Participant:quest_participant)<transacts>:void =
    Info := quest_participant_info{}
    Info.SetReceive(false)
    Joined := Quest.Join(Participant, Info)
    if (Joined.GetError[]):
        Print("Could not join")
```

## Behavior and notes
You can still change them after joining by calling the same functions on the `Info` of the `quest_membership` (v44.00).

Setting `Contribute` to `false` does not stop anyone from calling functions such as `SetProgress`. Check `Info.Contribute?` before you advance the quest for that person's action.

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
| Field | Type | Description |
| --- | --- | --- |
| `Contribute` | `logic` | Whether they may advance the quest. `true` at first. |
| `Observe` | `logic` | Whether they may observe the quest. `true` at first. |
| `Receive` | `logic` | Whether they may receive rewards. `true` at first. |

## Functions
| Function | Description |
| --- | --- |
| `SetContribute` | Changes `Contribute`. |
| `SetObserve` | Changes `Observe`. |
| `SetReceive` | Changes `Receive`. |

## Related
- [quest](../quest/README.md)
- [quest_membership](../quest_membership/README.md)
- [quest_participant](../quest_participant/README.md)
