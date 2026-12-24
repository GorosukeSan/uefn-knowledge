# Verse.GetSecondsSinceEpoch

> Summary: Returns the real-world time as seconds since January 1, 1970 (UTC).
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## How to use it
Use it when time away from the game counts, as with a daily bonus. Dividing by the length of a day gives a day number; if it differs from last time, the date has changed.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

SecondsPerDay:float = 86400.0
JapanOffsetSeconds:float = 32400.0

# Today's number in Japan time
GetTodayNumber()<transacts><decides>:int =
    Floor[(GetSecondsSinceEpoch() + JapanOffsetSeconds) / SecondsPerDay]

CanClaimDailyBonus(LastClaimedDay:int)<transacts><decides>:void =
    GetTodayNumber[] > LastClaimedDay
```

The 9 hours are added so that the day changes at midnight in Japan. Keep the last day number in your save data.

## Behavior and notes
- The value changes once per frame. Within one frame, calls before and after heavy work return the same number (v44.00), so you cannot use it to time code.
- For elapsed time within a match, [GetSimulationElapsedTime](../Simulation/GetSimulationElapsedTime.md) is enough.

## Declaration
```verse
# Returns the number of seconds since January 1, 1970 UTC, ignoring leap seconds. I.e, this function implements Unix time. This function always returns the same value within the same transaction.
GetSecondsSinceEpoch<native><public>()<reads>:float
```

## Related
- [Real-time schedule design](../../../uefn/02_SceneGraphDesign/RealTimeClockAndSchedule.md)
- [Reading, writing and changing the schema of save data](../../../uefn/01_VerseLanguage/SaveDataPatterns.md)
