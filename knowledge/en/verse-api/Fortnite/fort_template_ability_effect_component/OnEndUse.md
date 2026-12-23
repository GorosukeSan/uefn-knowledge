# fort_template_ability_effect_component.OnEndUse

> Summary: fort_template_ability_effect_component.OnEndUse
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Abilities`

## Declaration
```verse
OnEndUse<override><native><final>(Reason:?cancel_reason)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions
- `<final>`: cannot be overridden in a derived class
