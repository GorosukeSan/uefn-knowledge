# component.OnEndSimulation

> 要約: シミュレーションが終わるとき（entity がシーンから外れるときなど）に呼ばれる。OnRemovingFromScene の前。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Called when the component ends simulation within the scene.
# * Simulation ends on a component when the experience resets, the parent entity is removed from the scene.
# * Cached TickEvents cancelables should be canceled in `OnEndSimulation`.
# * `OnSimulate` task will be canceled before `OnEndSimulation` is called.
# * `OnEndSimulation` is only called on components that have already had `OnBeginSimulation` called.
OnEndSimulation<native><native_callable><protected>():void
```

## 性質（宣言から）
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）
- `<protected>`: 派生クラスの中からだけ呼べる
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `足して 0.1 秒後に entity を RemoveFromParent` → `log=Added,Begin,Simulate,End,Removing`
- 確認済み（v44.00 実機、呼ばれた順の記録と、その中で読んだ IsInScene・IsSimulating の値）: `コールバックの中と外で component.IsInScene・entity.IsInScene・IsSimulating を記録する（入れる前 → 入れた後 → 外した後）` → `before=00 in=11 after=00 log=added:110,sim:111,end:111,removing:110 ticks=4 endTicks=4`

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

c := class<final_super>(component):
    OnEndSimulation<override>():void =
        Print("end")
        (super:)OnEndSimulation()
```
