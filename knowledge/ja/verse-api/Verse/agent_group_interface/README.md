# agent_group_interface

> 要約: [agent_group](../agent_group/README.md)を「見るだけ」にした形です。メンバーの一覧と出入りのイベントは使えますが、足す・外すはできません。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/AgentGroup`

## 使いどころ
自分で名簿を作るときは`agent_group`を使います。`agent_group_interface`は、それを受け取って読む側の引数や変数の型にします。受け取った側から`AddMember`を呼べないので、名簿を書き換える場所を1か所に保てます。

エンジンから受け取ることもあります。[Social](../../UnrealEngine/Social/README.md)の`GetLocalParty()`の戻り値と、チャットのチャンネルの`Group`がこの型です。

## 使い方
作っておいた名簿を渡すと、出入りを知らせるcomponentです。

（型チェック済み・v44.10）
```verse
using { /Verse.org/AgentGroup }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

squad_member<public> := class(member_info_interface):
    var Points<public>:int = 0

squad_announcer_component<public> := class<final_super>(component):
    var Subscriptions<private>:[]cancelable = array{}

    # 見る相手を決める。もう一度呼ぶと、前の集まりからは外れる
    Watch<public>(Squad:agent_group_interface(squad_member)):void =
        StopWatching()
        Print("今の人数: {Squad.GetMemberMap().Length}")
        set Subscriptions = array:
            Squad.AddMemberEvent.Subscribe(OnJoined)
            Squad.RemoveMemberEvent.Subscribe(OnLeft)

    StopWatching<public>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnEndSimulation<override>():void =
        StopWatching()
        (super:)OnEndSimulation()

    OnJoined(Member:agent, Info:squad_member):void =
        Print("仲間が増えた")

    OnLeft(Member:agent, Info:squad_member):void =
        Print("抜けた人の点: {Info.Points}")

# いちばん点の高い人。だれもいなければ失敗する
FindTopMember<public>(Squad:agent_group_interface(squad_member))<transacts><decides>:agent =
    var Top:?agent = false
    var TopPoints:int = 0
    for (Member -> Info : Squad.GetMemberMap()):
        if (not Top? or Info.Points > TopPoints):
            set Top = option{Member}
            set TopPoints = Info.Points
    Top?
```

名簿を持っている側が、`Announcer.Watch(MySquad)`のように`agent_group`をそのまま渡します。`Watch`を呼ぶ前からいる人の分は`AddMemberEvent`が届かないので、はじめに`GetMemberMap()`で読んでいます。

抜けた人の情報は`RemoveMemberEvent`に付いてきます。名簿を引き直さなくても、最後の点を読めます。

## 動きと注意点
`GetMemberMap()`が返すのは、呼んだときの一覧です。変数に取っておいても、あとの出入りは反映されません。使うたびに呼び直します。

ただし、値の`member_info`はクラスなので、名簿と同じ物を指しています。`<public>`な変数があれば、読む側からも`set Info.Points = 0`のように書き換えられます。書き換えさせたくない変数は`var<private>`などで守ります。

`MemberInfoChangeEvent`が届くのは、`AddMember`で情報ごと置き換えたときです。中の変数を書き換えただけでは届きません。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
# Interface that defines a class as providing an agent group.
agent_group_interface<native><public>(member_info:subtype(member_info_interface)) := interface<unique>:
    (/Verse.org/AgentGroup/agent_group_interface:)AgentGroup_agent_group_interface_Variance<private>():tuple(member_info, member_info, member_info, member_info) = external {}

    # Get the members of this agent group with their member info
    GetMemberMap<native_callable><public>()<reads>:[agent]member_info

    # Signalled whenever an agent successfully joins this agent group. Passes in the agent that joined along with their member_info.
    AddMemberEvent<public>:listenable(tuple(agent, member_info))

    # Signalled whenever an agent successfully leaves this agent group. Passes in the agent that left along with their member_info.
    RemoveMemberEvent<public>:listenable(tuple(agent, member_info))

    # Signalled whenever the MemberInfo class is re-instantiated for a given agent. Passes in the agent that was updated along with their new member_info.
    MemberInfoChangeEvent<public>:listenable(tuple(agent, member_info))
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
| `GetMemberMap` | 今のメンバーと情報を、`[agent]member_info`のmapで返す。人数は`.Length`、いるかどうかは`[Agent]`で調べる。 |

## 関連
- [agent_group](../agent_group/README.md)
- [member_info_interface](../member_info_interface/README.md)
