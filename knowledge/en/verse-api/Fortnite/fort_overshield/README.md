# fort_overshield

> Summary: The Fortnite Overshield health pool; identity is fixed to fort_overshield_tag.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/FortHealthPipeline`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# The Fortnite Overshield health pool; identity is fixed to fort_overshield_tag.
fort_overshield<native><public> := class<concrete><final>(health_pool_entry):
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Tag` | `Tag<override>:health_pool_tag = external {}` |  |
