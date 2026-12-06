# persona_component.SetPersonality

> Summary: persona_component.SetPersonality
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Conversations`

## Declaration
```verse
SetPersonality<native><public>(NewPersonality:message)<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetPersonality[text] / [empty], and Localize Personality` → `set=ok empty=ok field=[]`
