# fort_playspace.GetTeamCollection

> 要約: 現在の `fort_playspace` の `fort_team_collection` を返す。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Playspaces`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Get the `fort_team_collection` for the current `fort_playspace`.
GetTeamCollection<public>()<transacts>:fort_team_collection
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
