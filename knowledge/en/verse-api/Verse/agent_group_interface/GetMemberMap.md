# agent_group_interface.GetMemberMap

> Summary: Get the members of this agent group with their member info
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/AgentGroup`

## Declaration
```verse
# Get the members of this agent group with their member info
GetMemberMap<native_callable><public>()<reads>:[agent]member_info
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Hold an agent_group as the agent_group_interface type and GetMemberMap after AddMember (also the number of events)` → `viaInterface size=1 score=7 afterRemove=0 addEv=1 removeEv=1`

## Specification
- The return value is a map keyed by `agent`. Convert back to a player with `player[A]`.

## Example
```verse
using { /Verse.org/AgentGroup }
using { /Verse.org/Simulation }

score_info := class(member_info_interface):
    var Score:int = 0

TotalScore(Group:agent_group_interface(score_info))<transacts>:int =
    var Sum:int = 0
    # メンバーごとの情報を読む
    for (Member->Info : Group.GetMemberMap()):
        set Sum += Info.Score
    Sum
```
