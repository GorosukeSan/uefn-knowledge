# persona_component.SetPersonality

> Summary: persona_component.SetPersonality
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/UnrealEngine.com/Conversations`

## Declaration
```verse
SetPersonality<native><public>(NewPersonality:message)<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetPersonality[text] / [empty], and Localize Personality` → `set=ok empty=ok field=[]`
- Verified (v44.00, in the editor; success of SetPersonality and Personality read back): `SetPersonality[text] → Localize Personality → SetPersonality[other text] → Localize → SetPersonality[empty] → Localize` → `default=[] | set1=ok [A cheerful shopkeeper.] | set2=ok [A grumpy guard.] | empty=ok []`

## Example
```verse
using { /UnrealEngine.com/Conversations }
using { /Verse.org/SceneGraph }
using { /Verse.org/Chat }
using { /Verse.org/Simulation }

Describe(Persona:persona_component)<transacts>:void =
    if (Persona.SetPersonality[PersonalityText]):
        Print("personality set")

PersonalityText<localizes>:message = "親切で、少し皮肉屋の門番"
```
