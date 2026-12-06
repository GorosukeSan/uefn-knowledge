# persona_component.SetVoice

> Summary: persona_component.SetVoice
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Conversations`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
SetVoice<native><public>(NewVoice:voice_model)<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
