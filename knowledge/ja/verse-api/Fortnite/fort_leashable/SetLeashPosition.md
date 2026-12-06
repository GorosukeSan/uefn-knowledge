# fort_leashable.SetLeashPosition

> 要約: リーシュの中心を任意の位置に設定する。`InnerRadius` は 0.0〜20000.0（cm）、`OuterRadius` は 0.0〜20000.0（cm）で `InnerRadius` 以上。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`

## 宣言
```verse
@deprecated {Message := "Use `guard_actions_component.Tether` instead."}
# Set custom leash position.
# 'InnerRadius' ranges from 0.0 to 20000.0 (in centimeters).
# 'OuterRadius' ranges from 0.0 to 20000.0 (in centimeters) and no less than 'InnerRadius'.
SetLeashPosition<public>(Location:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, InnerRadius:float, OuterRadius:float):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
- `@deprecated {Message := "Use `guard_actions_component.Tether` instead."}`: 非推奨

## 注意点
- 非推奨。`guard_actions_component.Tether` を使う
