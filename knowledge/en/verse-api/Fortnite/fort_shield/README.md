# fort_shield

> Summary: The Fortnite Shield health pool; identity is fixed to fort_shield_tag.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/FortHealthPipeline`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# The Fortnite Shield health pool; identity is fixed to fort_shield_tag.
fort_shield<native><public> := class<concrete><final>(health_pool_entry):
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Tag` | `Tag<override>:health_pool_tag = external {}` |  |
