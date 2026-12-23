# component.OnAddedToScene

> 要約: component がシーンに入ったときに呼ばれる（シーン内の entity に足したとき、または足してある entity がシーンに入ったとき）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Called when the component is added to the scene by parenting it under the simulation entity or another entity already in the scene.
# * Querying for components in the scene is valid after this phase completes.
OnAddedToScene<native><native_callable><protected>():void
```

## 性質（宣言から）
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）
- `<protected>`: 派生クラスの中からだけ呼べる
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `シーン外の entity に足す → その entity をシーンに入れる → 0.1 秒後` → `notInScene= afterEntityJoined=Added,Begin,Simulate`
- 確認済み（v44.00 実機、呼ばれた順の記録と、その中で読んだ IsInScene・IsSimulating の値）: `コールバックの中と外で component.IsInScene・entity.IsInScene・IsSimulating を記録する（入れる前 → 入れた後 → 外した後）` → `before=00 in=11 after=00 log=added:110,sim:111,end:111,removing:110 ticks=4 endTicks=4`

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

c := class<final_super>(component):
    OnAddedToScene<override>():void =
        (super:)OnAddedToScene()
        Print("in scene: {if (IsInScene[]) then "yes" else "no"}")
```
