# clock

> Summary: A clock is an object that represents a current time.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# A clock is an object that represents a current time.
clock<native><public> := interface<computes><epic_internal>:
    @available {MinUploadedAtFNVersion := 4300}
    # Get the current time from this clock
    GetSeconds<public>()<reads>:float
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetSeconds](GetSeconds.md) | Get the current time from this clock |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Timer B with timer A as its ReferenceClock → does B stop when A is Paused` → `B(ref A) after0.3s=0.301000 afterApaused0.3s=0.301000`

## Notes
- If you Pause the source of a timer set to ReferenceClock, the timers that follow it also stop (the seconds do not increase while the source is stopped).
