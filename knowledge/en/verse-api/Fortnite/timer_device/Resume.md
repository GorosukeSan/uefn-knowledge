# timer_device.Resume

> Summary: Resumes the timer for `Agent`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Resumes the timer for `Agent`.
Resume<public>(Agent:agent):void = external {}

# Resumes the timer.
Resume<public>():void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Start → Pause → Resume → after 0.5 seconds` → `atPause=9.699452 0.5sAfterResume=9.198540`
