# fort_template_ability.MakeAbility

> Summary: fort_template_ability.MakeAbility
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Abilities`

## Declaration
```verse
MakeAbility<override>()<transacts>:fort_template_ability_effect = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- v44.00: `fort_template_ability with empty AbilityElements: type of the AbilityComponent of MakeAbility → Use → ActiveEffects → after 0.5 seconds → Cancel` → `component=template used=none active=0->0 log=[] cancel=none active=0 log=[]`
- v44.00: `Use on a fort_template_ability with empty AbilityElements / one 0.5 s span, in a context from MakeContext` → empty: CanUse succeeds but Use is none (0 events too). With span: Use is some, ActiveEffects 1 → 0, BeginUseEvent 1, EndUseEvent 1
