# Simulation.GetSimulationElapsedTime

> Summary: Returns the seconds since the world began simulating. Subtract two calls to measure elapsed time.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Simulation`

## How to use it
Remember the time at the start and subtract at the end.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

lap_timer := class:
    var StartSeconds:float = 0.0

    Start():void =
        set StartSeconds = GetSimulationElapsedTime()

    GetLapSeconds()<transacts>:float =
        GetSimulationElapsedTime() - StartSeconds
```

Do the same for time remaining: compute the limit minus the elapsed time each time. That stays accurate, unlike subtracting one second at a time.

## Behavior and notes
It starts over for each new session, so do not save it for the next one. For dates, or the time since someone last played, use [GetSecondsSinceEpoch](../Verse/GetSecondsSinceEpoch.md).

## Declaration
```verse
# Get the seconds that have elapsed since the world began simulating
GetSimulationElapsedTime<native><public>()<transacts>:float
```

## Related
- [Sleep](Sleep.md)
