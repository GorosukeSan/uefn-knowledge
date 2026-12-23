# agent_group.AgentGroup_agent_group_Variance_Inherited

> Summary: agent_group.AgentGroup_agent_group_Variance_Inherited
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/AgentGroup`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4210}
(/Verse.org/AgentGroup/agent_group:)AgentGroup_agent_group_Variance_Inherited<private>():tuple(member_info, member_info, member_info, member_info) = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
- `@available {MinUploadedAtFNVersion := 4210}` (usable in projects uploaded with v42.10 or later)

## Behavior in the editor
- Not tested in the editor (v44.00): an internal function of `<private>` (used to tell the compiler about type variance).

## Notes
- Cannot be called from user code because of `<private>`.
