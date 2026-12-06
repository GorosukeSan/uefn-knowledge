# npc_actions_component.Idle

> 要約: 指定した時間（`?Duration`）だけ何もせず待機する（`<suspends>`）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Stay idle for a specific duration.
Idle<native><public>(?Duration:float = external {})<suspends>:void
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）
