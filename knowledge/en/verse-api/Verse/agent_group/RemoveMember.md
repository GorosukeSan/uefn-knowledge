# agent_group.RemoveMember

> Summary: Attempt to remove the given agent from this agent group. This function returns a result that will either succeed or return an error.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/AgentGroup`

## Declaration
```verse
# Attempt to remove the given agent from this agent group. This function returns a result that will either succeed or return an error.
RemoveMember<public>(Agent:agent)<transacts>:result(void, remove_member_error) = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `RemoveMember twice after AddMember` → `first=ok second=ok size=0`

## Example
```verse
using { /Verse.org/AgentGroup }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

score_info := class(member_info_interface):
    var Score:int = 0

# いなくても成功するので、結果は見なくてよい
Leave(G:agent_group(score_info), A:agent):void =
    G.RemoveMember(A)
```
