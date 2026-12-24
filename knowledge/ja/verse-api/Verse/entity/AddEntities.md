# entity.AddEntities

> 要約: 渡した`entity`を子にします。自分がシーンにいれば、子もシーンに入って動き出します。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

実行中に作った物を出すときと、今ある物を別の親へ移すときに使います。移すときに、先に`RemoveFromParent`を呼ぶ必要はありません。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# 棚の entity に付ける。拾った物を棚に移して並べる
shelf_component<public> := class<final_super>(component):
    @editable
    SpacingCentimeters:float = 40.0

    # 置けたら true
    Store<public>(Item:entity):logic =
        SlotIndex := Entity.GetEntities().Length
        # 前の親からは自動で外れる
        Entity.AddEntities(array{Item})
        if (Item.GetParent[] = Entity):
            Offset := transform{Translation := vector3{Left := SlotIndex * SpacingCentimeters}}
            Item.SetLocalTransform(Offset)
            true
        else:
            false
```

## 動きと注意点
どの`entity`の子にするかは、寿命で決めます。親がシーンから外れると子も外れるので、まとめて消したい物は1つの親の下に置き、持ち主より長く残したい物は根（`GetSimulationEntity[]`）の下に置きます。

ほかの親がいる子を渡すと、前の親から外れて付け替わり、孫も一緒に動きます。このとき、移った側の`component`は一度終わってから始まり直します（v44.10）。`OnBeginSimulation`でサブスクライブや生成をしているなら、`OnEndSimulation`で片付けておかないと、移すたびに増えます。

付かない場合でも、エラーは出ません。自分自身を渡したときと、子に自分の親を渡したときは、親子関係が元のまま残りました（v44.00）。`player`や`agent`の子にしようとしたときも無視されます（v44.10）。確かめたいときは、サンプルのように`Item.GetParent[] = Entity`を見ます。人に付けるなら、キャラクターの`entity`に足してください（[PlayerEntity](../../../uefn/02_SceneGraphDesign/PlayerEntity.md)）。

だれか1人にだけ見せたい物は、`AddEntities`より先に[SetPresentableToPlayers](SetPresentableToPlayers.md)を呼びます。

## 宣言
```verse
# Adds the provided entities as children of this entity.
# * If child entity already has a parent, removes the entity from its current parent and adds it to the new one.
# * Added child entities will move through their lifetime methods until they match the state of the new parent.
AddEntities<native><final><public>(NewChildEntities:[]entity):void
```
