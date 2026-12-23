# agent_group.AgentGroup_agent_group_Variance

> Summary: agent_group.AgentGroup_agent_group_Variance
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/AgentGroup`

## Declaration
```verse
(/Verse.org/AgentGroup/agent_group:)AgentGroup_agent_group_Variance<private>(:member_info, :member_info, :member_info, :member_info, :member_info):tuple(member_info, member_info, member_info, member_info) = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Not tested in the editor (v44.00): an internal function of `<private>` (used to tell the compiler about type variance).

## Notes
- Cannot be called from user code because of `<private>`.
