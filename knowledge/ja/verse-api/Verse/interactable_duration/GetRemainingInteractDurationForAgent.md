# interactable_duration.GetRemainingInteractDurationForAgent

> 要約: 長押しインタラクトの残り秒。インタラクト中でなければ失敗。v43.12 の実機では、Verse の `Start[]` が長押しを待たずに成功まで進むため、Start の直後も失敗した。プレイヤーが長押ししている最中の値は未検証。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Returns an agent’s remaining duration, in seconds, for interaction. Fails if the agent is not interacting with this component.Returns the same value when called multiple times within a transaction.
GetRemainingInteractDurationForAgent<final><native><public>(Agent:agent)<decides><reads>:float
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `長押し 3 秒で Start 前と Start 0.5 秒後` → `before=fail afterStart=fail`
- 片側だけ確認（v44.00 実機）: `長押し 3 秒で Start 前と Start 0.5 秒後` → `before=fail after0.5s=fail`

## 仕様
- Verse の `Start[]` は長押しを待たずに成功まで進むので、v44.00 の実機では Start の前も 0.5 秒後も失敗した（UEFN 実機の記録）。長押しの途中の値は未確認。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 残りがあるときだけ秒数を返す
RemainingOr(D:interactable_duration, A:agent, Default:float)<reads>:float =
    if (R := D.GetRemainingInteractDurationForAgent[A]) then R else Default
```
