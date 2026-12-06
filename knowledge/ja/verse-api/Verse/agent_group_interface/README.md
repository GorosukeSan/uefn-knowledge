# agent_group_interface

> 要約: クラスがエージェントグループを提供することを示すインターフェース。メンバーの追加・削除のイベントなどを持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/AgentGroup`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
# Interface that defines a class as providing an agent group.
agent_group_interface<native><public>(member_info:subtype(member_info_interface)) := interface<unique>:
```

- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `AddMemberEvent` | `AddMemberEvent<public>:listenable(tuple(agent, member_info))` | Signalled whenever an agent successfully joins this agent group. Passes in the agent that joined along with their member_info. |
| `RemoveMemberEvent` | `RemoveMemberEvent<public>:listenable(tuple(agent, member_info))` | Signalled whenever an agent successfully leaves this agent group. Passes in the agent that left along with their member_info. |
| `MemberInfoChangeEvent` | `MemberInfoChangeEvent<public>:listenable(tuple(agent, member_info))` | Signalled whenever the MemberInfo class is re-instantiated for a given agent. Passes in the agent that was updated along with their new member_info. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [AgentGroup_agent_group_interface_Variance](AgentGroup_agent_group_interface_Variance.md) |  |
| [GetMemberMap](GetMemberMap.md) | Get the members of this agent group with their member info |
