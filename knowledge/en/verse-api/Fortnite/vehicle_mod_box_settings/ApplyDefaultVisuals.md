# vehicle_mod_box_settings.ApplyDefaultVisuals

> Summary: Reset visual settings and make the associated mod box use its default non-customized visuals. * Fails if this is a custom list entry set to `Empty Slot`.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Reset visual settings and make the associated mod box use its default non-customized visuals.
# * Fails if this is a custom list entry set to `Empty Slot`.
ApplyDefaultVisuals<public>()<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Notes
- Fails if a custom list entry is set to `Empty Slot`.
