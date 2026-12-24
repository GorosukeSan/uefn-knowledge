# npc_behavior

> 要約: NPCの動きをVerseで書くための基底クラスです。NPCが1体出るたびに`OnBegin`が呼ばれるので、そこに見回りや接客などの行動を書きます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/AI`

## 使いどころ
NPCスポナーから出るNPCに、自分で決めた動きをさせたいときに継承します。クラスを作ったら、次のどちらかで指定します。

- NPCキャラクター定義のアセット。その定義から出るNPCは、全部この動きになる
- `npc_spawner_device`の設定。そのスポナーから出たNPCだけが、この動きになる

デバイスとは違い、レベルへ直接は置きません。`OnBegin`は、NPCが1体出るたびに、その1体のために呼ばれます。

## 使い方
目印の付いた持ち場を順番に回って、着いた所で少し立ち止まるNPCです。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/AI }
using { /Fortnite.com/Devices }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Simulation/Tags }
using { /Verse.org/SpatialMath }

# 持ち場に置いた物に付ける目印
post_tag<public> := class(tag){}

post_guard_behavior := class(npc_behavior):

    # 持ち場で立ち止まる秒数
    StaySeconds:float = 3.0

    OnBegin<override>()<suspends>:void =
        Posts := for (Found : Self.FindCreativeObjectsWithTag(post_tag), Post := creative_object[Found]):
            Post.GetGlobalTransform().Translation
        if (Actions := GetEntity[].GetComponent[npc_actions_component], Posts.Length > 0):
            Patrol(Actions, Posts)

    Patrol(Actions:npc_actions_component, Posts:[]vector3)<suspends>:void =
        loop:
            for (Post : Posts):
                Actions.NavigateTo(MakeNavigationTarget(Post), ?ReachRadius := 100.0)
                # 着けなかったときも待つので、空回りしない
                Actions.Idle(?Duration := StaySeconds)
```

`post_tag`は、持ち場に置いた小道具などにVerseタグとして付けておきます。レベルに置いた物を`@editable`で1つずつ選ばなくても、目印を付けるだけで行き先に加わります。

歩かせるのは、NPCの`entity`に付いている`npc_actions_component`です。`GetEntity[]`から取り出して使います。

## 動きと注意点
- `GetAgent[]`と`GetEntity[]`は失敗することがあるので、`if`の条件で呼びます。位置を調べるなら、`GetAgent[].GetFortCharacter[]`からキャラクターへ進みます。
- `OnEnd`は、NPCがいなくなるときに呼ばれます。`<suspends>`ではないので、待つ処理は書けません。出した物を消すような、すぐ終わる片付けに使います。
- `FindCreativeObjectsWithTag`は、NPCが動いている間だけ使えます。始まる前に呼んでも、何も見つかりません。渡すのは目印の型（`post_tag`）で、`post_tag{}`を渡す形は非推奨です。
- 動きの要らないNPCにも、`OnBegin`で`Sleep(Inf)`するだけのクラスを指定しておいてください。何も指定しないと、外のコードからNPCの`entity`のcomponentを取り出せません（[NPCスポナーの使い方](../../../uefn/04_Gameplay_Platform/NpcSpawnerDevices.md)）。

## 宣言
```verse
# Inherit from this to create a custom NPC behavior.
# The npc_behavior can be defined for a character in a CharacterDefinition asset, or in a npc_spawner_device.
npc_behavior<native><public> := class<abstract>:
    # This function is called when the NPC is added to the simulation.
    OnBegin<native_callable><public>()<suspends>:void = external {}

    # This function is called when the NPC is removed from the simulation.
    OnEnd<native_callable><public>():void = external {}

    # Returns the agent associated with this behavior.
    GetAgent<native><public>()<transacts><decides>:agent

    # Returns the entity associated with this behavior.
    GetEntity<native><public>()<transacts><decides>:entity
```

拡張関数:

```verse
# Generates a `creative_object_interface` for every creative object that has any tag of type `tag_type`. Will not find anything if called on an `npc_behavior` that is not simulating.
(InNPCBehavior:npc_behavior).FindCreativeObjectsWithTag<native><public>(tag_type:castable_subtype(tag))<transacts>:generator(creative_object_interface)

@available {MinUploadedAtFNVersion := 3300}
@deprecated {Message := "Use the overload that takes a tag type instead of a tag instance."}
# DEPRECATED - use corresponding extension methods that takes a tag type instead of a tag instance.
# Generates a `creative_object_interface` for every creative object that has been marked with the specified `Tag`. Will not find anything if called on an `npc_behavior` that is not simulating.
(InNPCBehavior:npc_behavior).FindCreativeObjectsWithTag<native><public>(Tag:tag)<transacts>:generator(creative_object_interface)
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `OnBegin` | NPCが出たときに1回呼ばれる。待つ処理を書ける。 |
| `OnEnd` | NPCがいなくなるときに呼ばれる。 |
| `GetAgent` | このNPCの`agent`を返す。取れなければ失敗する。 |
| `GetEntity` | このNPCの`entity`を返す。取れなければ失敗する。 |
| `FindCreativeObjectsWithTag` | 目印の付いたデバイスや小道具を順に返す。 |

## 関連
- [learn: NPCの動き](https://learn.gorosuke.net/npc/basic/behavior/)
- [tag](../../Verse/tag/README.md)
