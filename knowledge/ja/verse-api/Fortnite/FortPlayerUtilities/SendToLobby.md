# FortPlayerUtilities.SendToLobby

> 要約: `InPlayer` をメインのゲームロビーに戻す。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/FortPlayerUtilities`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Sends `InPlayer` back to the main game lobby.
(InPlayer:player).SendToLobby<native><public>()<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `player` の値に対して `X.SendToLobby(...)` と呼ぶ
