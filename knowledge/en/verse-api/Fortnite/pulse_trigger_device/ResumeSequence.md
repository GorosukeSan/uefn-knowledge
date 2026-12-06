# pulse_trigger_device.ResumeSequence

> Summary: This function is deprecated. Use `ResumePulse` instead of this. Resumes the damage sequence from the last position where it was stopped.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
@deprecated {Message := "Use `ResumePulse` instead."}
# This function is deprecated. Use `ResumePulse` instead of this.
# Resumes the damage sequence from the last position where it was stopped.
ResumeSequence<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
- `@deprecated {Message := "Use `ResumePulse` instead."}`: deprecated

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Begin → End → ResumeSequence → End` → `no error`

## Notes
- Deprecated. Use `ResumePulse` instead.
