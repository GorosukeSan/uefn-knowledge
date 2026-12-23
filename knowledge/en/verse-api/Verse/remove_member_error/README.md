# remove_member_error

> Summary: Base class for all errors returned from agent_group.RemoveMember.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/AgentGroup`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
# Base class for all errors returned from agent_group.RemoveMember.
remove_member_error<native><public> := class<computes>:
```

- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Specification
- In the editor too, calling RemoveMember twice after AddMember succeeded both times (`first=ok second=ok size=0`).
