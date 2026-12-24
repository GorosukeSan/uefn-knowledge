# brite_bomber_voice

> Summary: Comic, high and warm. It is reserved for Fortnite itself, so you cannot give it to characters in your island (v44.10).
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Conversations`

## What to use instead
Writing `brite_bomber_voice{}` gives error V3593. The closest you can use are `orin_voice` and `chase_voice`, also comic and high.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Conversations }

UseSimilarVoice(Persona:persona_component)<transacts><decides>:void =
    Persona.SetVoice[orin_voice{}]
```

The table on [voice_model](../voice_model/README.md) lists the others.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
# Comic, High, Warm
brite_bomber_voice<public> := class<final><epic_internal>(voice_model):
```

## Related
- [voice_model](../voice_model/README.md)
- [persona_component](../persona_component/README.md)
