# agent_group_interface

> Summary: Interface that defines a class as providing an agent group.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/AgentGroup`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
# Interface that defines a class as providing an agent group.
agent_group_interface<native><public>(member_info:subtype(member_info_interface)) := interface<unique>:
```

- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `AddMemberEvent` | `AddMemberEvent<public>:listenable(tuple(agent, member_info))` | Signalled whenever an agent successfully joins this agent group. Passes in the agent that joined along with their member_info. |
| `RemoveMemberEvent` | `RemoveMemberEvent<public>:listenable(tuple(agent, member_info))` | Signalled whenever an agent successfully leaves this agent group. Passes in the agent that left along with their member_info. |
| `MemberInfoChangeEvent` | `MemberInfoChangeEvent<public>:listenable(tuple(agent, member_info))` | Signalled whenever the MemberInfo class is re-instantiated for a given agent. Passes in the agent that was updated along with their new member_info. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [AgentGroup_agent_group_interface_Variance](AgentGroup_agent_group_interface_Variance.md) |  |
| [GetMemberMap](GetMemberMap.md) | Get the members of this agent group with their member info |
