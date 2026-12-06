# fort_down_but_not_out_component.IsEnabled

> Summary: fort_down_but_not_out_component.IsEnabled
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
IsEnabled<native><override>()<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_down_but_not_out_component: IsEnabled → Disable → IsEnabled → Enable → IsEnabled` → `default=t afterDisable=f afterEnable=t`
