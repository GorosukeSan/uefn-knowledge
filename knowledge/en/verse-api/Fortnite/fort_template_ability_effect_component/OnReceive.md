# fort_template_ability_effect_component.OnReceive

> Summary: fort_template_ability_effect_component.OnReceive
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Abilities`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
OnReceive<override>(SceneEvent:scene_event):logic = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Attach a derived component to an ability with a 5 s span, then Use → SendDown → Cancel` → Use succeeds, ActiveEffects 1 → call order is OnReceive → CanCancel, Cancel succeeds, ActiveEffects 0
