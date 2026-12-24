# diagnostic

> Summary: Text meant only for logs. [ToDiagnostic](../Verse/ToDiagnostic.md) makes one from any value, but your code cannot read what is inside.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## How to use it
Use it to log values of types without a `ToString`, such as your own classes, while investigating. Join it with a `string` using `+` to add a label. The result is a `diagnostic` too, so pass it straight to `Print`.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

door_state := enum:
    Closed
    Open

DumpDoor(State:door_state, Users:[]agent):void =
    Print("door: " + ToDiagnostic(State) + " users: " + ToDiagnostic(Users.Length))
```

The format may change without warning, so do not base logic on the text or show it in UI.

## Declaration
```verse
@predicts_compatible
# An opaque diagnostic message that only shows up in diagnostic logs. The format of the diagnostic may change at any time without warning and may not be inspected by Verse code.
diagnostic<native><public> := class<computes><epic_internal>:
```
