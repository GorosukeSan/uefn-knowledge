# fort_overshield_tag

> Summary: Identity tag for the Fortnite Overshield health pool.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/FortHealthPipeline`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Identity tag for the Fortnite Overshield health pool.
fort_overshield_tag<native><public> := class<final>(health_pool_tag):
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)
