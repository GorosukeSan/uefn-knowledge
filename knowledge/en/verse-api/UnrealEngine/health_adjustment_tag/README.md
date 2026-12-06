# health_adjustment_tag

> Summary: Base tag type categorizing health adjustments.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/HealthPipeline`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Base tag type categorizing health adjustments.
health_adjustment_tag<native><public> := class<epic_internal>(tag):
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Notes
- Experimental (`@experimental`) feature. Cannot be used directly from user code because of `<epic_internal>`.
