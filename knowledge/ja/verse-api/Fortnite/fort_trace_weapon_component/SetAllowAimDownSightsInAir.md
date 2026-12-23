# fort_trace_weapon_component.SetAllowAimDownSightsInAir

> 要約: 空中でのADSを許可するかを`logic`で設定する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Armory`

## 宣言
```verse
SetAllowAimDownSightsInAir<native><public>(Val:logic):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetAllowAimDownSightsInAir(反転) → AllowAimDownSightsInAir を読み返す → 戻す（シーンの外 / 中）` → `offScene: default=0 toggled=1 inScene: default=0 toggled=1 `

## 例
```verse
using { /Fortnite.com/Armory }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 空中でのADSを許可するかを`logic`で設定する。
setallowaimdownsightsinair_example := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Comp := Entity.GetComponent[fort_trace_weapon_component]):
            Comp.SetAllowAimDownSightsInAir(true)
```
