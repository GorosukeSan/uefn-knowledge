# fort_trace_weapon_component.OnRemovingFromScene

> 要約: シーンから取り除かれるときに呼ばれるオーバーライド。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Armory`

## 宣言
```verse
OnRemovingFromScene<native><override>():void
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `pistol_template{} をシーンに入れる → 外す → もう一度入れる: IsInScene・IsSimulating・IsHolstered` → `before=000 in=110 out=000 again=110 (inScene,simulating,holstered)`

## 例
```verse
using { /Fortnite.com/Armory }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# シーンから取り除かれるときに呼ばれるオーバーライド。
onremovingfromscene_example := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Comp := Entity.GetComponent[fort_trace_weapon_component]):
            Comp.OnRemovingFromScene()
```
