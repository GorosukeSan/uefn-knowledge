# party_member_info

> Summary: Per-member info for party members. Can be extended with additional fields in future versions.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Social`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4210}
# Per-member info for party members. Can be extended with additional fields in future versions.
party_member_info<native><public> := class<epic_internal>(member_info_interface):
```

- `@available {MinUploadedAtFNVersion := 4210}` (usable in projects uploaded with v42.10 or later)

## Notes
- Cannot be used directly from user code because of `<epic_internal>`.
