# agent_group.GetMemberMap

> Summary: Get the members of this agent group with their member info
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/AgentGroup`

## Declaration
```verse
# Get the members of this agent group with their member info
GetMemberMap<override><native_callable>()<reads>:[agent]member_info = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Overriding base functions
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Empty → AddMember(Score=5) → RemoveMember` → `empty=0 afterAdd=1 score=5 afterRemove=0`
