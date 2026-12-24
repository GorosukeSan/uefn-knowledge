# fort_health

> Summary: The pool that is the health of a Fortnite character.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/FortHealthPipeline`

## When to use it
Players have one from the start, so you rarely create it. Read it from the [health_component](../../UnrealEngine/health_component/README.md) with its own tag.

```verse
if:
    Health := Body.GetComponent[health_component]
    Pool := Health.GetHealthPool[fort_health_tag]
then:
    Print("Health: {Pool.CurrentValue} / {Pool.MaxValue}")
```

The order is overshield, shield, health, so this one is last (v44.00). The order can change, so use the tag rather than an index. If you only need to read health, `GetHealth()` of [healthful](../healthful/README.md) is shorter.

A known limitation is that it does not work on entities other than the NPC templates when you add it yourself (v44.00). For your own targets and enemies, use [health_pool_entry](../../UnrealEngine/health_pool_entry/README.md).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# The Fortnite Health health pool; identity is fixed to fort_health_tag.
fort_health<native><public> := class<concrete><final>(health_pool_entry):
    Tag<override>:health_pool_tag = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Tag` | `health_pool_tag` | Fixed to `fort_health_tag`. |
