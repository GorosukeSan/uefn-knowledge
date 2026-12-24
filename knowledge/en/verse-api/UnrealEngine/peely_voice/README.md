# peely_voice

> Summary: Refined, medium and natural. It is reserved for Fortnite itself, so you cannot give it to characters in your island (v44.10).
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Conversations`

## What to use instead
Writing `peely_voice{}` gives error V3593. The closest you can use are `elmira_voice` and `guild_voice`, refined and medium, a little warmer.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Conversations }

UseSimilarVoice(Persona:persona_component)<transacts><decides>:void =
    Persona.SetVoice[elmira_voice{}]
```

The table on [voice_model](../voice_model/README.md) lists the others.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
# Refined, Med, Natural
peely_voice<public> := class<final><epic_internal>(voice_model):
```

## Related
- [voice_model](../voice_model/README.md)
- [persona_component](../persona_component/README.md)
