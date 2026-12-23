# fort_trace_weapon_component.SetMaxRange

> 要約: 武器の最大射程を`float`で設定する。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Armory`

## 宣言
```verse
SetMaxRange<native><public>(Val:float):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- v44.00: `SetMaxRange(2.5)・(-1.0) → MaxRange を読み返す → 戻す（シーンの外 / 中）` → `offScene: default=27500.000000 set2.5=2.500000 setNeg=0.000000 inScene: default=27500.000000 set2.5=2.500000 setNeg=0.000000 `

## 例
```verse
using { /Fortnite.com/Armory }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 武器の最大射程を`float`で設定する。
setmaxrange_example := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Comp := Entity.GetComponent[fort_trace_weapon_component]):
            Comp.SetMaxRange(1.0)
```
