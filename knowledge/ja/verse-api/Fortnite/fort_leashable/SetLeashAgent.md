# fort_leashable.SetLeashAgent

> 要約: `Agent` をリーシュの新しい中心にする。`InnerRadius` は 0.0〜20000.0（cm）、`OuterRadius` は 0.0〜20000.0（cm）で `InnerRadius` 以上。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`

## 宣言
```verse
@deprecated {Message := "Use `guard_actions_component.Tether` instead."}
# Set the agent to be the new center of the leash.
# 'InnerRadius' ranges from 0.0 to 20000.0 (in centimeters).
# 'OuterRadius' ranges from 0.0 to 20000.0 (in centimeters) and no less than 'InnerRadius'.
SetLeashAgent<public>(Agent:agent, InnerRadius:float, OuterRadius:float):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
- `@deprecated {Message := "Use `guard_actions_component.Tether` instead."}`: 非推奨

## 注意点
- 非推奨。`guard_actions_component.Tether` を使う
