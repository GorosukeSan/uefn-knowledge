# fort_trace_weapon_component.SetFireRate

> 要約: 武器の発射レートを`float`で設定する。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Armory`

## 宣言
```verse
SetFireRate<native><public>(Val:float):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- v44.00: `SetFireRate(2.5)・(-1.0) → FireRate を読み返す → 戻す（シーンの外 / 中）` → `offScene: default=3.900000 set2.5=2.500000 setNeg=0.000000 inScene: default=3.900000 set2.5=2.500000 setNeg=0.000000 `

## 仕様（宣言）
- そのフィールドの `@editable_number` は最小 0.000000・最大 25.000000（digest）。

## 例
```verse
using { /Fortnite.com/Armory }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 武器の発射レートを`float`で設定する。
setfirerate_example := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Comp := Entity.GetComponent[fort_trace_weapon_component]):
            Comp.SetFireRate(1.0)
```
