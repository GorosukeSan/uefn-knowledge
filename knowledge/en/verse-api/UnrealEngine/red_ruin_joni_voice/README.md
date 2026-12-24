# red_ruin_joni_voice

> Summary: Tough, high and natural. It is reserved for Fortnite itself, so you cannot give it to characters in your island (v44.10).
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Conversations`

## What to use instead
Writing `red_ruin_joni_voice{}` gives error V3593. The closest you can use is `halley_voice`, tough and natural, at a medium pitch.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Conversations }

UseSimilarVoice(Persona:persona_component)<transacts><decides>:void =
    Persona.SetVoice[halley_voice{}]
```

The table on [voice_model](../voice_model/README.md) lists the others.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
# Tough, High, Natural
red_ruin_joni_voice<public> := class<final><epic_internal>(voice_model):
```

## Related
- [voice_model](../voice_model/README.md)
- [persona_component](../persona_component/README.md)
