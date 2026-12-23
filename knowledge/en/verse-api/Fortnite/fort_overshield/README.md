# fort_overshield

> Summary: The Fortnite Overshield health pool; identity is fixed to fort_overshield_tag.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/FortHealthPipeline`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# The Fortnite Overshield health pool; identity is fixed to fort_overshield_tag.
fort_overshield<native><public> := class<concrete><final>(health_pool_entry):
    Tag<override>:health_pool_tag = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Tag` | `Tag<override>:health_pool_tag = external {}` |  |
