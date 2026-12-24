# entity.RemoveFromParent

> 要約: `entity`を親から外して、シーンから取り除きます。取られたコインや壊れた壁など、消したい物があるときはこの関数を使います。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

破棄ではないので、参照を持っていれば`AddEntities`で同じ物を戻せます。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 橋の親 entity に付ける。Bridge はその子
drawbridge_component<public> := class<final_super>(component):
    @editable
    Bridge<public>:entity

    @editable
    HiddenSeconds:float = 3.0

    # 外している間も参照は持っているので、同じ物を戻せる
    OpenForAWhile<public>()<suspends>:void =
        Bridge.RemoveFromParent()
        defer:
            Entity.AddEntities(array{Bridge})
        Sleep(HiddenSeconds)
```

戻す処理を`defer`に入れているので、`Sleep`の途中でこの関数が打ち切られても、橋が消えたままになりません。

## 動きと注意点
外すと、自分と子孫の`OnSimulate`が中断され、`OnEndSimulation`、`OnRemovingFromScene`と続きます。戻したときは続きからではなく、`OnAddedToScene`から始まり直します。

自分の`OnSimulate`から`Entity.RemoveFromParent()`を呼ぶと、その`OnSimulate`も止まります。得点を入れる、音を鳴らすといった仕事は、外す前に済ませてください。

「消して、しばらくしたら自分で戻る」仕掛けにも向きません。戻す役の`OnSimulate`まで止まってしまうためです。その場合は外さずに、[mesh_component](../mesh_component/README.md)の`Visible`と`Queryable`を切ります。サンプルのように、別の`entity`から外して戻す作りなら大丈夫です。

親がいない`entity`に呼んでも何も起きないので、二重に呼ばれないように守る必要はありません。

## 宣言
```verse
# Removes this entity from its parent. This is used to remove entities from the scene.
# * Components on this entity and its children will run through `OnEndSimulation` -> `OnRemovingFromScene`.
# * Entity can be added back later by using `NewParent.AddEntities`.
RemoveFromParent<native><final><public>():void
```

## 関連
- [触れるとコインが増えて、少し後に復活する](../../../uefn/06_Samples/CoinPickup.md)
