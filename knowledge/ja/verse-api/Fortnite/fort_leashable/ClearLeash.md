# fort_leashable.ClearLeash

> 要約: 現在のリーシュ（係留）を解除する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`

## 宣言
```verse
@deprecated {Message := "Use `guard_actions_component.Untether` instead."}
# Removes the current leash.
ClearLeash<public>():void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
- `@deprecated {Message := "Use `guard_actions_component.Untether` instead."}`: 非推奨

## 注意点
- 非推奨。`guard_actions_component.Untether` を使う
