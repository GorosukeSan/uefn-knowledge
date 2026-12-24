# fort_shield

> Summary: The pool that is the shield of a Fortnite character. It goes down before health.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/FortHealthPipeline`

## When to use it
Get it from the [health_component](../../UnrealEngine/health_component/README.md) with `GetHealthPool[fort_shield_tag]`. For a player who had just joined, the current value was 0 and the maximum 100 (v44.00).

To reduce damage to the shield only, add to this pool's `DamageModifiers`. To read or set the value, `GetShield()` and `SetShield()` of [shieldable](../shieldable/README.md) are enough.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# The Fortnite Shield health pool; identity is fixed to fort_shield_tag.
fort_shield<native><public> := class<concrete><final>(health_pool_entry):
    Tag<override>:health_pool_tag = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Tag` | `health_pool_tag` | Fixed to `fort_shield_tag`. |
