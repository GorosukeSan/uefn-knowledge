# agent_group
> 要約: 人の集まりと、1人ずつの情報をまとめて持つクラスです。チャットや地図で「誰に」を決めるときに渡します。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/AgentGroup`

## 使いどころ
[text_channel](../text_channel/README.md)・[voice_channel](../voice_channel/README.md)・[map_layer](../../Fortnite/map_layer/README.md)は、対象の人をこの型で受け取ります。後からメンバーを足すだけで、チャンネルや地図の対象も変わります。

自分のパーティーやギルドの管理にも使えます。出入りのイベントが付いているのが、`[agent]int`のような普通のmapとの違いです。島のチーム分けには使いません。そちらは`fort_team_collection`です。

## 使い方
（型チェック済み・v44.10）
```verse
using { /Verse.org/AgentGroup }
using { /Verse.org/Simulation }

party_member := class(member_info_interface):
    var Points:int = 0

party := class:
    Members:agent_group(party_member) = agent_group(party_member){}

    Join(Agent:agent):void =
        # もういる人を足し直すと、点が0に戻ってしまう
        if (not Members.GetMemberMap()[Agent]):
            Members.AddMember(Agent, party_member{})

    AddPoints(Agent:agent, Amount:int):void =
        if (Info := Members.GetMemberMap()[Agent]):
            set Info.Points += Amount

    GetTotal()<transacts>:int =
        var Total:int = 0
        for (Agent -> Info : Members.GetMemberMap()):
            set Total += Info.Points
        Total
```

1人ずつの情報は、`member_info_interface`を継承した自作のクラスに書きます。情報が要らなければ、中身は空で構いません。

## 動きと注意点
### 足す、外すは何度呼んでもよい
すでにいる人を`AddMember`すると、情報だけが新しい物に置き換わります。2回呼んでも人数は増えません。`RemoveMember`は、いない人に呼んでも成功します（v44.00）。

「初めて入った人だけ」に何かしたいときは、結果ではなく`AddMemberEvent`で受け取ります。入れ替えのときに届くのは`MemberInfoChangeEvent`の方です。

### 情報の中身だけを変えたとき
`set Info.Points += 1`のように、情報の中の変数を変えても`MemberInfoChangeEvent`は届きません。これが届くのは、`AddMember`で情報ごと置き換えたときです。画面を更新する合図にしたいなら、置き換えるか、自分のイベントを用意します。

## 宣言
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

- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `AddMemberEvent` | `listenable(tuple(agent, member_info))` | 入ったときに、その人と情報が届く。 |
| `RemoveMemberEvent` | `listenable(tuple(agent, member_info))` | 抜けたときに、その人と情報が届く。 |
| `MemberInfoChangeEvent` | `listenable(tuple(agent, member_info))` | 情報が置き換わったときに、その人と新しい情報が届く。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `AddMember` | 入れる。いれば情報を置き換える。 |
| `RemoveMember` | 外す。 |
| `GetMemberMap` | メンバーと情報を、`[agent]member_info`のmapで返す。 |
| `AgentGroup_agent_group_Variance`、`AgentGroup_agent_group_Variance_Inherited` | エンジンの内部用。呼べない。 |
