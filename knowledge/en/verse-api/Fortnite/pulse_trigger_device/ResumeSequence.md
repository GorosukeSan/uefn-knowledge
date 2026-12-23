# pulse_trigger_device.ResumeSequence

> Summary: This function is deprecated. Use `ResumePulse` instead of this. Resumes the damage sequence from the last position where it was stopped.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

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
<!-- CHK:BEGIN -->

## Notes
- Deprecated. Use `ResumePulse` instead.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

resumesequence_example := class(creative_device):
    @editable
    Device:pulse_trigger_device = pulse_trigger_device{}

    OnBegin<override>()<suspends>:void =
        # 非推奨の ResumeSequence の代わりに ResumePulse を使う。
        Device.ResumePulse()
```
