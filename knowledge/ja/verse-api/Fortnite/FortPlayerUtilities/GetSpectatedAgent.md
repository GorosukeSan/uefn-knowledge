# FortPlayerUtilities.GetSpectatedAgent

> 要約: 観戦者が観戦している `agent` を返す。観戦していない場合や `agent` を観戦していない場合は失敗する（`<decides>`）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/FortPlayerUtilities`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Returns the agent a spectator is currently spectating, fails if the spectator isn't spectating or isn't spectating an agent.
(InAgent:agent).GetSpectatedAgent<native><public>()<decides><reads>:agent
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- 拡張関数: `agent` の値に対して `X.GetSpectatedAgent(...)` と呼ぶ
