# mancake_voice

> Summary: Tough, low and gravelly. It is reserved for Fortnite itself, so you cannot give it to characters in your island (v44.10).
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Conversations`

## What to use instead
Writing `mancake_voice{}` gives error V3593. The closest you can use is `aura_voice`, tough and low, but natural.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Conversations }

UseSimilarVoice(Persona:persona_component)<transacts><decides>:void =
    Persona.SetVoice[aura_voice{}]
```

The table on [voice_model](../voice_model/README.md) lists the others.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
# Tough, Low, Gravelly
mancake_voice<public> := class<final><epic_internal>(voice_model):
```

## Related
- [voice_model](../voice_model/README.md)
- [persona_component](../persona_component/README.md)
