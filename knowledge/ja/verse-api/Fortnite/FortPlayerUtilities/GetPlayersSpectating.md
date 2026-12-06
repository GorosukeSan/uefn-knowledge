# FortPlayerUtilities.GetPlayersSpectating

> 要約: `InPlayer` を観戦している `player` の配列を返す。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/FortPlayerUtilities`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Returns an `[]player`s currently spectating `InPlayer`.
(InPlayer:player).GetPlayersSpectating<native><public>()<transacts>:[]player
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `player` の値に対して `X.GetPlayersSpectating(...)` と呼ぶ
