# fort_trace_weapon_component.SetEjectionPortOffset

> 要約: 排莢口の位置オフセットを`transform`で設定する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Armory`

## 宣言
```verse
SetEjectionPortOffset<native><public>(Val:(/Verse.org/SpatialMath:)transform):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetEjectionPortOffset(Forward 10 の transform) → EjectionPortOffset.Translation を読み返す → 戻す（シーンの外 / 中）` → `offScene: default=(L=-20.290310,U=9.467816,F=0.000000) set=(L=0.000000,U=0.000000,F=10.000000) inScene: default=(L=-20.290310,U=9.467816,F=0.000000) set=(L=0.000000,U=0.000000,F=10.000000) `

## 例
```verse
using { /Fortnite.com/Armory }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /Verse.org/SceneGraph }

# 排莢口の位置オフセットを`transform`で設定する。
setejectionportoffset_example := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Comp := Entity.GetComponent[fort_trace_weapon_component]):
            Comp.SetEjectionPortOffset(transform{})
```
