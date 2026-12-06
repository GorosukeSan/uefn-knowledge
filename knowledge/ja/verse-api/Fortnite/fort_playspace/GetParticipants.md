# fort_playspace.GetParticipants

> 要約: 現在の `fort_playspace` の体験に参加している全 `agent` を返す。参加者は人間の `player` の場合も、参加者数に登録されたAI制御のキャラクターの場合もある。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Playspaces`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Get all `agent`s that are participating in the current `fort_playspace` experience. Participants might be human players (of `player` type) or AI-controlled characters (of `agent` type) that are registered and affecting the participant's count.
GetParticipants<public>()<transacts>:[]agent
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
