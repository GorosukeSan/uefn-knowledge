# equipped_sidekick_component.GetMood

> 要約: サイドキックの現在のムードを `sidekick_mood` で返す。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Get the Sidekick's current mood.
GetMood<override><native>()<reads>:sidekick_mood
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- 基底の関数の上書き
