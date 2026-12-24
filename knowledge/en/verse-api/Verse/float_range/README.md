# float_range

> Summary: A struct that holds a minimum and a maximum as a pair.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## How to use it
It keeps a span such as "spawn every 2 to 5 seconds" together instead of in two variables. It has no functions to test or clamp a value (v44.10), so pass the two numbers to [Clamp](../Verse/Clamp.md) and similar functions.

(type-checked, v44.10)
```verse
using { /Verse.org/Random }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

wave_spawner_component<public> := class<final_super>(component):
    Interval:float_range = float_range{Minimum := 2.0, Maximum := 5.0}

    OnSimulate<override>()<suspends>:void =
        loop:
            Sleep(GetRandomFloat(Interval.Minimum, Interval.Maximum))
            Print("spawn")
```

It is `@experimental`, so you cannot use it in a published island. There, a struct of your own with the same two fields does the job.

## Behavior and notes
Swapping the minimum and maximum is not an error; the values are stored as given (v44.00). `Clamp` copes with the swapped order, but a comparison you write yourself becomes a range nothing falls into. Both default to `0.0`.

## Declaration
```verse
@experimental
# A range with a minimum and maximum value. For a value to fall inside of this range, the min value must be less than or equal to the max value.
float_range<native><public> := struct<concrete>:
    Minimum<native><public>:float = external {}

    @editable
    Maximum<native><public>:float = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Minimum` | `float` | The lower end |
| `Maximum` | `float` | The upper end |
