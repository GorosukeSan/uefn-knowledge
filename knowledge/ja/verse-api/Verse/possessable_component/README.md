# possessable_component

> 要約: キャラクターのentityに最初から付いている部品です。`Agent`を読むと、そのキャラクターを動かしている`agent`が分かります。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
当たり判定や範囲の出入りで受け取るのは、キャラクターの`entity`です。「だれが触れたか」を知りたいとき、つまり`entity`から`agent`や`player`へ戻るときに、この部品を通ります。

自分で付ける物ではなく、`Entity.GetComponent[possessable_component]`で取り出して読みます。

## 使い方
範囲のメッシュに人が入ったら、だれが入ったかを調べるcomponentです。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 範囲のメッシュと同じentityに付ける
entrance_check_component<public> := class<final_super>(component):

    var Subscription<private>:?cancelable = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Mesh := Entity.GetComponent[mesh_component]):
            set Subscription = option{Mesh.EntityEnteredEvent.Subscribe(OnEntered)}

    OnEndSimulation<override>():void =
        if (Active := Subscription?):
            Active.Cancel()
        (super:)OnEndSimulation()

    OnEntered(Other:entity):void =
        if (Agent := Other.GetComponent[possessable_component].Agent?):
            if (player[Agent]):
                Print("プレイヤーが入った")
            else:
                Print("NPCが入った")
```

3つの段階で絞り込んでいます。部品が無ければ人やNPCではない物、`Agent?`が空ならだれも動かしていない状態、`player[Agent]`が失敗すればNPCです。

逆に`player`から`entity`へ進むときは、`Player.GetFortCharacter[].GetEntity[]`と書きます。

## 動きと注意点
- `player`の`entity`とキャラクターの`entity`は別の物で、親子でもありません。キャラクターから親をたどっても`player`には着かないので、この部品を使ってください（[プレイヤーのentity](../../../uefn/02_SceneGraphDesign/PlayerEntity.md)）。
- キャラクターに付けた子の`entity`から調べたいときは、`FindAncestorComponents(possessable_component)`で上へ探します。
- `Agent`は読むだけです。Verseから書き換えて、別の人に動かさせることはできません。

## 宣言
```verse
# Marks an entity that can be possessed by an agent.
possessable_component<native><public> := class<final_super><epic_internal>(component):
    # Which agent is this entity currently possessed by.
    var<private> Agent<native><final><public>:?agent = external {}

    OnEndSimulation<override>():void = external {}
```

## 関連
- [範囲の出入りを調べる](../../../uefn/02_SceneGraphDesign/VolumeZoneDesign.md)
