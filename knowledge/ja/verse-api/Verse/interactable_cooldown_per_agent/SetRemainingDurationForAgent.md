# interactable_cooldown_per_agent.SetRemainingDurationForAgent

> 要約: その agent の個人クールダウンの残り秒を設定する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Set the remaining per agent cooldown duration in seconds, for the agent supplied.When a cooldown starts on the component for an agent, if there is an in progress interaction for that agent, it is canceled.
SetRemainingDurationForAgent<final><native><public>(Agent:agent, InRemainingDuration:float)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `<final>`: 派生で上書きできない
- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `component に付けていない interactable_cooldown_per_agent で Set(3.5) → Get` → `get=0.000000`
- 片側だけ確認（v44.00 実機）: `component に付けた個人クールダウンを 2.0 に設定 → CanInteract → 0 に戻す` → `get=2.000000 canWhileCooling=fail afterZero=ok`

## 仕様
- インタラクトしていない agent にも設定でき、時間で減り、0 を書けば即解除（確認の記録、v43.00 実機: `0 → 5 を設定 → 1 秒後 4 → 0 を設定 → 0`）。
- component に付けた個人クールダウンを 2.0 にすると `Get` も 2.0 を返し、`CanInteract[]` は失敗する。0 に戻すと成功に戻る（UEFN 実機の記録）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 特定の agent のクールダウンを解除する
Reset(Cd:interactable_cooldown_per_agent, A:agent)<transacts>:void =
    Cd.SetRemainingDurationForAgent(A, 0.0)
```
