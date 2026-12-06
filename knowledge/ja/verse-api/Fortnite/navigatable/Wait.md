# navigatable.Wait

> 要約: 指定した時間（`?Duration`）だけ待機する（`<suspends>`）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`

## 宣言
```verse
@deprecated {Message := "Use `npc_actions_component.Idle` instead."}
# Wait for a specific duration
Wait<public>(?Duration:float = external {})<suspends>:void
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）
- `@deprecated {Message := "Use `npc_actions_component.Idle` instead."}`: 非推奨

## 注意点
- 非推奨：`npc_actions_component.Idle`を使う。
