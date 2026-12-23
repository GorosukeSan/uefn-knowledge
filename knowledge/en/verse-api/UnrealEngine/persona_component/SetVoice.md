# persona_component.SetVoice

> Summary: persona_component.SetVoice
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Conversations`

## Declaration
```verse
SetVoice<native><public>(NewVoice:voice_model)<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Default Voice of persona_component → SetVoice[elmira_voice{}], SetVoice[terns_voice{}] → read back the Voice type (outside / inside the scene)` → `default=other offScene set=1 voice=elmira | inScene set=1 voice=terns`

## Example
```verse
using { /UnrealEngine.com/Conversations }
using { /Verse.org/SceneGraph }
using { /Verse.org/Chat }
using { /Verse.org/Simulation }

ChooseVoice(Persona:persona_component)<transacts>:void =
    if (Persona.SetVoice[elmira_voice{}]):
        Print("voice set")
```
