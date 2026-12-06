# fort_playspace.GetPlayers

> 要約: 島にいるプレイヤーの一覧（GetParticipants は AI などの参加者も含む）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Playspaces`

## 宣言
```verse
# Get all human `player`s that are in the current `fort_playspace`.
GetPlayers<public>()<transacts>:[]player
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v43.12 実機）: `GetPlayers / GetParticipants の数` → `players=1 participants=1`
