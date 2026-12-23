# interactable_duration.SetRemainingInteractDurationForAgent

> 要約: 長押しインタラクトの残り秒を設定する。v43.12 の実機では、Verse の `Start[]` がその場で成功まで進むため、長押し中に設定する検証はできていない。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Sets an agent’s remaining duration, in seconds, for interaction. Fails if the agent is not interacting with this component.
SetRemainingInteractDurationForAgent<final><native><public>(Agent:agent, RemainingDuration:float)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `長押し中に残りを 0.2 秒にして 0.6 秒待つ` → `interactingAfter=0 remain=fail`
- 片側だけ確認（v44.00 実機）: `長押し中に残りを 0.2 秒に縮めて 0.6 秒待つ` → `interacting=0 started=1 succeeded=1 canceled=0`

## 仕様
- Verse の `Start[]` は長押しを待たずに成功まで進むため、長押し中に残りを 0.2 秒に縮めて 0.6 秒待つ検証では `interacting=0 started=1 succeeded=1` で、設定の効果は見えなかった（UEFN 実機の記録）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 長押しの残りを短くする（インタラクト中の agent だけに効く）
Hurry(D:interactable_duration, A:agent)<transacts>:void =
    D.SetRemainingInteractDurationForAgent(A, 0.2)
```
