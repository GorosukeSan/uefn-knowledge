# fort_trace_weapon_component.SetExpansionRateMultiplierPerShot

> 要約: 1発ごとの拡散の広がり速度の倍率を`float`で設定する。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Armory`

## 宣言
```verse
SetExpansionRateMultiplierPerShot<native><public>(Val:float):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 確認済み（v44.00 実機、代表の値と負の値をシーンの外・中の 2 つの状態で読み返し）: `SetExpansionRateMultiplierPerShot(2.5)・(-1.0) → ExpansionRateMultiplierPerShot を読み返す → 戻す（シーンの外 / 中）` → `offScene: default=1.000000 set2.5=2.500000 setNeg=0.000000 inScene: default=1.000000 set2.5=2.500000 setNeg=0.000000 `

## 仕様（宣言）
- そのフィールドの `@editable_number` は最小 0.000000・最大 10.000000（digest）。この範囲の外の値を `SetExpansionRateMultiplierPerShot` に渡したときの扱いは実機では未確認。

## 例
```verse
using { /Fortnite.com/Armory }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 1発ごとの拡散の広がり速度の倍率を`float`で設定する。
setexpansionratemultiplierpershot_example := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Comp := Entity.GetComponent[fort_trace_weapon_component]):
            Comp.SetExpansionRateMultiplierPerShot(1.0)
```
