# has_objective_contributors
> Summary: An interface that lets an objective record who is advancing it.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Progression`

## When to use it
Implement this on your objective and put it in a `basic_quest`: people who join the quest are added automatically. Only players whose [quest_participant_info](../quest_participant_info/README.md) has `Contribute` as `true` are added.

Use it when the objective itself needs to check something about the participants, such as whether all of them are in a zone.

## How to use it
An objective that completes when every contributor has reported in.

(type-checked, v44.10)
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

roll_call_objective := class(objective, has_objective_contributors):
    var Reported:[agent]logic = map{}

    Report(Player:agent)<transacts>:void =
        if (set Reported[Player] = true) {}
        CheckDone()

    # Call this for someone who left the quest. It also drops their report
    Leave(Player:agent)<transacts>:void =
        RemoveContributor(Player)
        var Rest:[agent]logic = map{}
        for (Other -> HasReported : Reported, Other <> Player):
            if (set Rest[Other] = HasReported) {}
        set Reported = Rest
        CheckDone()

    CheckDone()<transacts>:void =
        Waiting := for (Contributor : Contributors, not Reported[Contributor]):
            Contributor

        if:
            State <> objective_state.Complete
            Contributors.Length > 0
            Waiting.Length = 0
        then:
            Complete(succeed_objective_reason{})
```

Call `Leave` when someone leaves the quest. According to the digest, `OnAbandon` of `basic_quest` also withdraws the contributor. Calling `RemoveContributor` for someone who has no entry does nothing (v44.00), so call it yourself as well.

## Behavior and notes
`Contributors` gets one entry per `AddContributor` call. Adding the same person twice gives two entries, and `RemoveContributor` removes one at a time (v44.00). Watch for duplicates when counting people.

## Declaration
```verse
# Implement on an objective type that tracks contributing agents.
has_objective_contributors<native><public> := interface:
    # Records `Agent` as a contributor.
    AddContributor<native_callable><public>(Agent:agent)<transacts>:void = external {}

    # Records that `Agent` no longer contributes.
    RemoveContributor<native_callable><public>(Agent:agent)<transacts>:void = external {}

    # Contributing agents, one record per `AddContributor` call.
    # Write them through `AddContributor` / `RemoveContributor`.
    var<protected> Contributors<native><public>:[]agent = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Contributors` | `[]agent` | The people advancing it. |

## Functions
| Function | Description |
| --- | --- |
| `AddContributor` | Adds a contributor. |
| `RemoveContributor` | Removes a contributor. |

## Related
- [objective](../objective/README.md)
- [quest_participant_info](../quest_participant_info/README.md)
- [basic_quest](../../UnrealEngine/basic_quest/README.md)
