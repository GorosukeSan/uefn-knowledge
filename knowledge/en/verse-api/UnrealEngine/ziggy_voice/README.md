# ziggy_voice

> Summary: Cinematic, high and natural. It is reserved for Fortnite itself, so you cannot give it to characters in your island (v44.10).
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Conversations`

## What to use instead
Writing `ziggy_voice{}` gives error V3593. The closest you can use is `brute_gunner_voice`, cinematic and natural, at a medium pitch.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Conversations }

UseSimilarVoice(Persona:persona_component)<transacts><decides>:void =
    Persona.SetVoice[brute_gunner_voice{}]
```

The table on [voice_model](../voice_model/README.md) lists the others.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
# Cinematic, High, Natural
ziggy_voice<public> := class<final><epic_internal>(voice_model):
```

## Related
- [voice_model](../voice_model/README.md)
- [persona_component](../persona_component/README.md)
