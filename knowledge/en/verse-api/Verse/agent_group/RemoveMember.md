# agent_group.RemoveMember

> Summary: Attempt to remove the given agent from this agent group. This function returns a result that will either succeed or return an error.
> Applies to: UEFN v44.10 | Module: `/Verse.org/AgentGroup`

## Declaration
```verse
# Attempt to remove the given agent from this agent group. This function returns a result that will either succeed or return an error.
RemoveMember<public>(Agent:agent)<transacts>:result(void, remove_member_error) = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `RemoveMember twice after AddMember` → `first=ok second=ok size=0`

## Example
```verse
using { /Verse.org/AgentGroup }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

score_info := class(member_info_interface):
    var Score:int = 0

# Succeeds even if the member is absent, so the result can be ignored
Leave(G:agent_group(score_info), A:agent):void =
    G.RemoveMember(A)
```
