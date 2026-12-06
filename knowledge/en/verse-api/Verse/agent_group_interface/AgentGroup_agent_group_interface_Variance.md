# agent_group_interface.AgentGroup_agent_group_interface_Variance

> Summary: agent_group_interface.AgentGroup_agent_group_interface_Variance
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/AgentGroup`

## Declaration
```verse
(/Verse.org/AgentGroup/agent_group_interface:)AgentGroup_agent_group_interface_Variance<private>():tuple(member_info, member_info, member_info, member_info) = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Notes
- Cannot be called from user code because of `<private>`.
