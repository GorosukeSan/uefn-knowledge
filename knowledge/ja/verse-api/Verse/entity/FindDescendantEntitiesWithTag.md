# entity.FindDescendantEntitiesWithTag

> 要約: 自分と子孫の中から、指定したtagの付いた`entity`を集めます。`@editable`で1つずつ参照をつながなくても、印を付けた物をまとめて扱えます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Simulation/Tags }
using { /Verse.org/SceneGraph }

trap_tag<public> := class(tag){}
# trap_tag でも見つかる
spike_trap_tag<public> := class(trap_tag){}

# 罠をまとめる親に付ける。ラウンドの終わりに ClearTraps を呼ぶ
trap_group_component<public> := class<final_super>(component):
    # 戻り値は片付けた数
    ClearTraps<public>():int =
        # 自分にも tag が付いていたら、自分は残す
        Traps := for (Trap : Entity.FindDescendantEntitiesWithTag(trap_tag), Trap <> Entity):
            Trap
        for (Trap : Traps):
            Trap.RemoveFromParent()
        Traps.Length
```

本体で親子関係を変えるときは、サンプルのように先に配列へ受けます。そうすれば、探している途中で階層が変わりません。

## 動きと注意点
探し始めた`entity`自身も、tagが付いていれば結果に入ります。例外はシーンのルートから探したときで、digestにはルートそのものは入らないと書かれています。

派生したtagも見つかります。`trap_tag`から`spike_trap_tag`を派生させれば、「罠を全部」も「トゲだけ」も同じ関数で探せます。途中の`entity`にtagが無くても、その下まで探します。

作ってtagを付けただけの`entity`は出てきません。`AddEntities`でシーンに入れた時点から見つかるようになります。`player`に付けたtagも、ルートからの検索では見つかりません（v44.10）。

順番は決まっていないので、近い順や番号順に使うなら、集めてから並べ替えます。

## 宣言
```verse
# Finds all descendant entities including `InEntity` that has any tags of type `tag_type`.
# When querying from the simulation entity, the simulation entity itself is not included in the results.
# The order of the returned entities is unspecified and subject to change.
(InEntity:entity).FindDescendantEntitiesWithTag<native><public>(tag_type:castable_subtype(tag))<transacts>:generator(entity)
```
