# pulse_trigger_device.ResumePulse

> Summary: Resumes the damage pulse from the last position where it was stopped.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Resumes the damage pulse from the last position where it was stopped.
ResumePulse<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Begin → End → ResumePulse → End` → `no error`
