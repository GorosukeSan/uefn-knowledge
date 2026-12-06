# navigatable.StopNavigation

> 要約: ナビゲーションを停止する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`

## 宣言
```verse
@deprecated {Message := "Use `npc_actions_component.StopNavigation` instead."}
# Stop navigation
StopNavigation<public>():void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
- `@deprecated {Message := "Use `npc_actions_component.StopNavigation` instead."}`: 非推奨

## 注意点
- 非推奨：`npc_actions_component.StopNavigation`を使う。
