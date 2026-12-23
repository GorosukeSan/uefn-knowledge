# timer.GetSeconds

> Summary: Returns the current position of the timer. If the timer is stopped or has never played, the value is `StartSeconds`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Returns the current position of the timer.
# If the timer is stopped or has never played, the value is `StartSeconds`.
GetSeconds<override><final>()<reads>:float = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Overriding base functions
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Play with PlayRate 2 and StartSeconds 10 → right after and after 0.3 seconds` → `rate2 start10: atPlay=10.000000 after0.3s=10.600000`
- Partially verified (v44.00, in the editor): `0.3 seconds with PlayRate -1 and StartSeconds 1` → `rateMinus1 start1 after0.3s=0.699000`

## Example
```verse
using { /Verse.org/Simulation }
using { /Fortnite.com/Devices }

getseconds_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        T := timer{ReferenceClock := SecondsSinceEpochClock, EndSeconds := 5.0}
        T.Play()
        Sleep(1.0)
        Print("timer: {T.GetSeconds()}")
```
