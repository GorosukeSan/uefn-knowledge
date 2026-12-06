# healing_event

> Summary: A health adjustment delivered as healing; cast to distinguish in OnReceive.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/HealthPipeline`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# A health adjustment delivered as healing; cast to distinguish in OnReceive.
healing_event<native><public> := class(health_adjustment_event):
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Notes
- Experimental (`@experimental`) feature.
