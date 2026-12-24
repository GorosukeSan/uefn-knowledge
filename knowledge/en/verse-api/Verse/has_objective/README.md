# has_objective
> Summary: An interface meaning "holds one objective inside". `basic_quest` implements it.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Progression`

## When to use it
Use it to read the inner objective's progress whatever the quest type. With a `has_objective` parameter you can pass any subclass of `basic_quest`.

## How to use it
(type-checked, v44.10)
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

PrintProgress(Holder:has_objective):void =
    Text := Localize(Holder.Objective.GetProgress())
    Print("Progress: {Text}")
```

## Behavior and notes
`Objective` cannot be written from outside. Call `SetObjective` to swap the goal midway.

In `basic_quest`, swapping carries the contributors over to the new objective. If the quest is running, the new objective starts too, and passing an already completed objective completes the quest.

## Declaration
```verse
# Implemented by types that hold an `objective`.
has_objective<native><public> := interface:
    # Replaces the objective.
    SetObjective<native_callable><public>(InObjective:objective)<transacts>:void = external {}

    # The objective this type holds.
    # Write it with `SetObjective`.
    var<protected> Objective<native><public>:objective
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Objective` | `objective` | The objective it holds. |

## Functions
| Function | Description |
| --- | --- |
| `SetObjective` | Replaces the objective. |

## Related
- [objective](../objective/README.md)
- [has_objective_contributors](../has_objective_contributors/README.md)
- [basic_quest](../../UnrealEngine/basic_quest/README.md)
