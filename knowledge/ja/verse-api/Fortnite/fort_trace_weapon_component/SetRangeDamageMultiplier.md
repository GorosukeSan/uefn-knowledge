# fort_trace_weapon_component.SetRangeDamageMultiplier

> 要約: 距離に応じたダメージ倍率`fort_range_damage_multiplier`の配列を設定する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Armory`

## 宣言
```verse
SetRangeDamageMultiplier<native><public>(Val:[]fort_range_damage_multiplier):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetRangeDamageMultiplier(array{}) → RangeDamageMultiplier.Length → 戻す（シーンの外 / 中）` → `offScene: defaultLen=5 setEmptyLen=0 inScene: defaultLen=5 setEmptyLen=0 `

## 例
```verse
using { /Fortnite.com/Armory }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 距離に応じたダメージ倍率`fort_range_damage_multiplier`の配列を設定する。
setrangedamagemultiplier_example := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Comp := Entity.GetComponent[fort_trace_weapon_component]):
            Comp.SetRangeDamageMultiplier(array{})
```
