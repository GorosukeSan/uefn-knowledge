# agent_group

> 要約: 共通の所有元を持つエージェントの集合を表すクラス。`agent_group_interface` を継承し、メンバーとその情報を保持する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/AgentGroup`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
# An agent group is defined as a set of agents that share a common ownership. This class stores agents and specific information about each member via the member_info type provided.
agent_group<native><public>(member_info:subtype(member_info_interface)) := class<unique>(agent_group_interface(member_info)):
```

- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `AgentGroup_agent_group_VarVariance` | `var (/Verse.org/AgentGroup/agent_group:)AgentGroup_agent_group_VarVariance<private>:?tuple(member_info) = external {}` |  |
| `AddMemberEvent` | `AddMemberEvent<override><native><final>:listenable(tuple(agent, member_info)) = external {}` | Signalled whenever an agent successfully joins this agent group. Passes in the agent that joined along with their member_info. |
| `RemoveMemberEvent` | `RemoveMemberEvent<override><native><final>:listenable(tuple(agent, member_info)) = external {}` | Signalled whenever an agent successfully leaves this agent group. Passes in the agent that left along with their member_info. |
| `MemberInfoChangeEvent` | `MemberInfoChangeEvent<override><native><final>:listenable(tuple(agent, member_info)) = external {}` | Signalled whenever the MemberInfo class is re-instantiated for a given agent. Passes in the agent that was updated along with their new member_info. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [AgentGroup_agent_group_Variance_Inherited](AgentGroup_agent_group_Variance_Inherited.md) |  |
| [AgentGroup_agent_group_Variance](AgentGroup_agent_group_Variance.md) |  |
| [GetMemberMap](GetMemberMap.md) | Get the members of this agent group with their member info |
| [AddMember](AddMember.md) | Adds `Agent` to this agent group with `MemberInfo`, and signals `AddMemberEvent`. If `Agent` is already a member, replac |
| [RemoveMember](RemoveMember.md) | Attempt to remove the given agent from this agent group. This function returns a result that will either succeed or retu |
