# fort_overshield

> Summary: The overshield pool, outside even the shield. It is the first to go down when hit.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/FortHealthPipeline`

## When to use it
Get it from the [health_component](../../UnrealEngine/health_component/README.md) with `GetHealthPool[fort_overshield_tag]`. Players have it from the start, but its maximum is 0, so it does nothing as it is (v44.00).

`GetShield()` of [shieldable](../shieldable/README.md) is for the shield, so read `CurrentValue` of this pool to see the overshield.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# The Fortnite Overshield health pool; identity is fixed to fort_overshield_tag.
fort_overshield<native><public> := class<concrete><final>(health_pool_entry):
    Tag<override>:health_pool_tag = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Tag` | `health_pool_tag` | Fixed to `fort_overshield_tag`. |
