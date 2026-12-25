# entity.AddComponents

> 要約: `component`を`entity`に付けます。シーンにいる`entity`なら、その場で動き出します。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

実行中に作った`entity`の中身を組み立てるときや、条件がそろったときだけ機能を足したいときに使います。`component`は、`Entity := 付ける相手`を書いて作ります。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 一定時間だけ効く強化。終わったら自分で外れる
power_up_component<public> := class<final_super>(component):
    Seconds<public>:float = 5.0

    OnSimulate<override>()<suspends>:void =
        Print("power up: start")
        Sleep(Seconds)
        Print("power up: end")
        RemoveFromEntity()

# 強化を配る側
power_up_giver_component<public> := class<final_super>(component):
    # もう付いていれば足さない。足せたら true
    Give<public>(Target:entity):logic =
        if (Target.GetComponent[power_up_component]):
            false
        else:
            Target.AddComponents(array{power_up_component{Entity := Target, Seconds := 8.0}})
            true
```

`Give`が先に`GetComponent[]`で調べているのは、同じ`component`を2つ付けても、2つ目は動かないためです。

## 動きと注意点
`OnAddedToScene`、`OnBeginSimulation`、`OnSimulate`の順に呼ばれます。v44.00では、`AddComponents`が返った時点で3つとも呼ばれていました。設定値は、付けたあとに書くのではなく、サンプルの`Seconds := 8.0`のように作るときに渡しておきます。

シーンに入っていない`entity`に付けた場合は、まだ何も呼ばれません。`AddEntities`でシーンに入ったときに、まとめて動き出します。中身を全部付けてから`AddEntities`すると、部品がそろった状態で始められます。

同じ基底の`component`は、1つの`entity`に1つまでです。守らなくてもエラーは出ません。v44.00で同じ型を2つ付けると、`GetComponents()`には2つ並びましたが、2つ目はシーンに入らず、`GetComponent[]`が返したのは1つ目でした。

作ったときと違う`entity`に付けることは、サポートされていません。v44.00ではログにエラーが出るだけで付いてしまいますが、今後のバージョンで禁止されると告知されています。付け先ごとに新しく作ってください。

相手が`player`や`agent`の場合は、エラーも出ずに無視されます（v44.10）。

## 宣言
```verse
# Adds the provided components to the entity.
# * A component should only be added to the entity it was constructed with. Adding it to a different entity is not supported and should not be relied upon.
# * If a component is not allowed to be added to this entity it is skipped.
# Note: When called during the AddedToScene or BeginSimulation phase, it will make sure the added component has achieved the corresponding phase.
# * Components are added following these rules:
# 1. All components are added to the entity child list.
# 2. All components have `OnAddedToScene` called (if this entity is in the scene).
# 3. All components have `OnBeginSimulation` called (if this entity is simulating).
AddComponents<native><final><public>(Components:[]component):void
```

## 関連
- [同じ基底のcomponentは1つだけ](../../../uefn/02_SceneGraphDesign/OneComponentPerBasePerEntity.md)
- [componentの寿命](../../../uefn/02_SceneGraphDesign/ComponentLifecycle.md)
