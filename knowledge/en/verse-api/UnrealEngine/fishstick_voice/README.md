# fishstick_voice

> Summary: Cinematic, Med, Natural
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Conversations`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
# Cinematic, Med, Natural
fishstick_voice<public> := class<final><epic_internal>(voice_model):
```

- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Notes
- Cannot be used from user code because of `<epic_internal>`.
