# quest_error
> Summary: The base class for errors that refuse joining or leaving a quest.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Progression`

## When to use it
Return it from `CanJoin` and `CanAbandon` on a [quest](../quest/README.md). Refusing a start or completion uses a different type, [objective_error](../objective_error/README.md).

## How to use it
A quest nobody can leave while it is running.

(type-checked, v44.10)
```verse
using { /Verse.org/Progression }

in_progress_error := class(quest_error){}

locked_in_quest := class(quest):
    InProgress:in_progress_error = in_progress_error{}

    CanAbandon<override>(Participant:quest_participant, Info:quest_participant_info)<reads>:result(void, []quest_error) =
        if (State = objective_state.Active):
            MakeError(array{InProgress})
        else:
            MakeSuccess()
```

## Behavior and notes
The errors you return come back from `Join` or `Abandon`. Cast them, as in `in_progress_error[Error]`, to tell the reasons apart.

Joining twice, joining a completed quest, and leaving a quest you are not in return engine errors without any override (v44.00).

## Declaration
```verse
# Returned when a quest membership call cannot be honored.
quest_error<native><public> := class<abstract><computes><castable>:
```

## Related
- [quest](../quest/README.md)
- [objective_error](../objective_error/README.md)
