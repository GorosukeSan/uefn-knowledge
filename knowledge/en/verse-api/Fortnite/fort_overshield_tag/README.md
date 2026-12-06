# fort_overshield_tag

> Summary: Identity tag for the Fortnite Overshield health pool.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/FortHealthPipeline`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Identity tag for the Fortnite Overshield health pool.
fort_overshield_tag<native><public> := class<final>(health_pool_tag):
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)
