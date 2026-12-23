# agent_group.AddMember

> Summary: Adds `Agent` to this agent group with `MemberInfo`, and signals `AddMemberEvent`. If `Agent` is already a member, replaces its member info with `MemberInfo` and signals `MemberInfoChangeEvent`. Returns `void` if the add or replacement is successful, or an error if it fails.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/AgentGroup`

## Declaration
```verse
# Adds `Agent` to this agent group with `MemberInfo`, and signals `AddMemberEvent`. If `Agent` is already a member, replaces its member info with `MemberInfo` and signals `MemberInfoChangeEvent`. Returns `void` if the add or replacement is successful, or an error if it fails.
AddMember<public>(Agent:agent, MemberInfo:member_info)<transacts>:result(void, add_member_error) = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AddMember the same player twice → result, member count, and info` → `first=ok second=ok size=1 score=4`

## Specification
- AddMember of the same player twice succeeds both times, with 1 member and the later info remaining (`first=ok second=ok size=1 score=4`). The "fails if already present" in the summary above differs from actual behavior.

## Example
```verse
using { /Verse.org/AgentGroup }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

score_info := class(member_info_interface):
    var Score:int = 0

AddScored(G:agent_group(score_info), A:agent, Start:int):logic =
    Result := G.AddMember(A, score_info{Score := Start})
    if (Result.GetError[]):
        return false
    true
```
