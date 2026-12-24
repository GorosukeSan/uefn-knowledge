# editable_curve

> Summary: A number that changes over time, drawn as a graph in the editor. Tune things like spawn intervals or the height of a bounce without writing a formula.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/Curves`

## How to use it
Make it `@editable`, then pass a time to `Evaluate` to get the value at that point. This changes the interval between enemies as the game goes on.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /UnrealEngine.com/Temporary/Curves }
using { /Verse.org/Simulation }

wave_device := class(creative_device):
    # Across: progress of the game (0 to 1). Up: seconds until the next enemy
    @editable
    IntervalCurve:editable_curve = editable_curve{}

    @editable
    GameSeconds:float = 180.0

    @editable
    Spawner:npc_spawner_device = npc_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Start := GetSimulationElapsedTime()
        loop:
            Elapsed := GetSimulationElapsedTime() - Start
            if (Elapsed >= GameSeconds):
                break
            Interval := IntervalCurve.Evaluate(Elapsed / GameSeconds)
            # Keeps the loop from spinning if the curve is left empty
            Sleep(Max(Interval, 0.5))
            Spawner.Spawn()
```

Using 0 to 1 for the horizontal axis instead of seconds means you can change the length of the game without redrawing the graph.

The code waits before it spawns because `Spawn` may do nothing right after the game starts. Nothing appears while the spawner is at its limit either, so raise the limit on the [npc_spawner_device](../../Fortnite/npc_spawner_device/README.md) first.

## Behavior and notes
With an empty graph, it returns `0.0` for any time (v44.00). When you divide by it or pass it to `Sleep`, set a lower limit as above.

## Declaration
```verse
editable_curve<native><public> := class<final><concrete>:
    # Evaluates this float curve at the specified time and returns the result as a float
    Evaluate<native><public>(Time:float):float
```

## Functions
| Function | Description |
| --- | --- |
| `Evaluate` | Returns the value at the given time |

## Related
- [Move doors and platforms smoothly](../../../uefn/06_Samples/TweenMove.md)
