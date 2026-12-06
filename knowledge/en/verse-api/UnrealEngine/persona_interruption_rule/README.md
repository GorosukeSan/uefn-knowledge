# persona_interruption_rule

> Summary: Defines the way the persona will handle attempts to prompt it while it is processing.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Conversations`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
# Defines the way the persona will handle attempts to prompt it while it is processing.
persona_interruption_rule<native><public> := enum<open>:
```

- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Values
```verse
IgnoreUntilFinished  # Cannot be interrupted, will ignore any input until the finished.
InterruptOnPromptStart  # Will be interrupted immediately when spoken to.
InterruptOnResponseStart  # Will interrupt when the response for the interrupting prompt is ready.
```
