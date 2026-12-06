# fort_down_but_not_out_component.Disable

> Summary: fort_down_but_not_out_component.Disable
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
Disable<native><override>():void
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_down_but_not_out_component: IsEnabled → Disable → IsEnabled → Enable → IsEnabled` → `default=t afterDisable=f afterEnable=t`
