# fort_trace_weapon_component.SetShotAmmoCost

> 要約: 1発の発射で消費する弾数を`int`で設定する。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Armory`

## 宣言
```verse
SetShotAmmoCost<native><public>(Val:int):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- v44.00: `SetShotAmmoCost(7)・(-3) → ShotAmmoCost を読み返す → 戻す（シーンの外 / 中）` → `offScene: default=1 set7=7 setNeg=0 inScene: default=1 set7=7 setNeg=0 `

## 仕様（宣言）
- そのフィールドの `@editable_number` は最小 0・最大 10（digest）。

## 例
```verse
using { /Fortnite.com/Armory }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 1発の発射で消費する弾数を`int`で設定する。
setshotammocost_example := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Comp := Entity.GetComponent[fort_trace_weapon_component]):
            Comp.SetShotAmmoCost(1)
```
