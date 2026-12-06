# conditional_button_device.HasAllItems

> Summary: Returns if the `Agent` has all of the items required to interact with this Device.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns if the `Agent` has all of the items required to interact with this Device.
HasAllItems<public>(Agent:agent)<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `HasAllItems[P] (no items given)` → `hasAll=false`
