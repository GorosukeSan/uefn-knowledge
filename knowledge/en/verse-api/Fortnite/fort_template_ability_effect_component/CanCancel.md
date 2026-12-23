# fort_template_ability_effect_component.CanCancel

> Summary: fort_template_ability_effect_component.CanCancel
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Abilities`

## Declaration
```verse
CanCancel<override>(Reason:cancel_reason)<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Effect replaced with a derived template component: Use → SendDown(scene_event) → Cancel → were CanCancel and OnReceive called?` → `used=0 active=0 cancel=0 active=0 log=[]`
- Verified (v44.00, in the editor; records from the overridden functions, and ActiveEffects going 1 → 0): `Attach a derived component to an ability with a 5 s span, then Use → SendDown → Cancel` → Use succeeds, ActiveEffects 1 → call order is OnReceive → CanCancel, Cancel succeeds, ActiveEffects 0
