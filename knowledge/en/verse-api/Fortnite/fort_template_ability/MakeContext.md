# fort_template_ability.MakeContext

> Summary: fort_template_ability.MakeContext
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Abilities`

## Declaration
```verse
MakeContext<override>()<transacts>:ability_context = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- v44.00: `Use on a fort_template_ability with empty AbilityElements / one 0.5 s span, in a context from MakeContext` → empty: CanUse succeeds but Use is none (0 events too). With span: Use is some, ActiveEffects 1 → 0, BeginUseEvent 1, EndUseEvent 1
