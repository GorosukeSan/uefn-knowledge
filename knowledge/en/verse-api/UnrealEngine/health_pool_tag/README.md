# health_pool_tag

> Summary: Pool identity: define one subclass per pool type and set an instance as the pool's Tag. Conditional matching and result entries reference pools by it.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/HealthPipeline`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Pool identity: define one subclass per pool type and set an instance as the pool's Tag.
# Conditional matching and result entries reference pools by it.
health_pool_tag<native><public> := class(tag):
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Notes
- Experimental (`@experimental`) feature.
