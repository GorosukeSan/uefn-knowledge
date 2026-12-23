# agent_group

> Summary: An agent group is defined as a set of agents that share a common ownership. This class stores agents and specific information about each member via the member_info type provided.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/AgentGroup`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
# An agent group is defined as a set of agents that share a common ownership. This class stores agents and specific information about each member via the member_info type provided.
agent_group<native><public>(member_info:subtype(member_info_interface)) := class<unique>(agent_group_interface(member_info)):
    @available {MinUploadedAtFNVersion := 4210}
    (/Verse.org/AgentGroup/agent_group:)AgentGroup_agent_group_Variance_Inherited<private>():tuple(member_info, member_info, member_info, member_info) = external {}

    (/Verse.org/AgentGroup/agent_group:)AgentGroup_agent_group_Variance<private>(:member_info, :member_info, :member_info, :member_info, :member_info):tuple(member_info, member_info, member_info, member_info) = external {}

    var (/Verse.org/AgentGroup/agent_group:)AgentGroup_agent_group_VarVariance<private>:?tuple(member_info) = external {}

    # Get the members of this agent group with their member info
    GetMemberMap<override><native_callable>()<reads>:[agent]member_info = external {}

    # Adds `Agent` to this agent group with `MemberInfo`, and signals `AddMemberEvent`. If `Agent` is already a member, replaces its member info with `MemberInfo` and signals `MemberInfoChangeEvent`. Returns `void` if the add or replacement is successful, or an error if it fails.
    AddMember<public>(Agent:agent, MemberInfo:member_info)<transacts>:result(void, add_member_error) = external {}

    # Attempt to remove the given agent from this agent group. This function returns a result that will either succeed or return an error.
    RemoveMember<public>(Agent:agent)<transacts>:result(void, remove_member_error) = external {}

    # Signalled whenever an agent successfully joins this agent group. Passes in the agent that joined along with their member_info.
    AddMemberEvent<override><native><final>:listenable(tuple(agent, member_info)) = external {}

    # Signalled whenever an agent successfully leaves this agent group. Passes in the agent that left along with their member_info.
    RemoveMemberEvent<override><native><final>:listenable(tuple(agent, member_info)) = external {}

    # Signalled whenever the MemberInfo class is re-instantiated for a given agent. Passes in the agent that was updated along with their new member_info.
    MemberInfoChangeEvent<override><native><final>:listenable(tuple(agent, member_info)) = external {}
```

- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `AgentGroup_agent_group_VarVariance` | `var (/Verse.org/AgentGroup/agent_group:)AgentGroup_agent_group_VarVariance<private>:?tuple(member_info) = external {}` |  |
| `AddMemberEvent` | `AddMemberEvent<override><native><final>:listenable(tuple(agent, member_info)) = external {}` | Signalled whenever an agent successfully joins this agent group. Passes in the agent that joined along with their member_info. |
| `RemoveMemberEvent` | `RemoveMemberEvent<override><native><final>:listenable(tuple(agent, member_info)) = external {}` | Signalled whenever an agent successfully leaves this agent group. Passes in the agent that left along with their member_info. |
| `MemberInfoChangeEvent` | `MemberInfoChangeEvent<override><native><final>:listenable(tuple(agent, member_info)) = external {}` | Signalled whenever the MemberInfo class is re-instantiated for a given agent. Passes in the agent that was updated along with their new member_info. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [AgentGroup_agent_group_Variance_Inherited](AgentGroup_agent_group_Variance_Inherited.md) |  |
| [AgentGroup_agent_group_Variance](AgentGroup_agent_group_Variance.md) |  |
| [GetMemberMap](GetMemberMap.md) | Get the members of this agent group with their member info |
| [AddMember](AddMember.md) | Adds `Agent` to this agent group with `MemberInfo`, and signals `AddMemberEvent`. If `Agent` is already a member, replac |
| [RemoveMember](RemoveMember.md) | Attempt to remove the given agent from this agent group. This function returns a result that will either succeed or retu |

## Example
```verse
using { /Verse.org/AgentGroup }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

score_info := class(member_info_interface):
    var Score:int = 0

# グループにプレイヤーを入れ、メンバー情報を書き換える
Join(G:agent_group(score_info), P:player):void =
    G.AddMember(P, score_info{Score := 0})
    if (I := G.GetMemberMap()[P]):
        set I.Score = 10
```
