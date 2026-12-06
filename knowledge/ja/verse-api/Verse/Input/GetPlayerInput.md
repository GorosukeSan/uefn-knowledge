# Input.GetPlayerInput

> 要約: プレイヤーの入力（入力マッピングの追加・入力イベント）を取る。取れなければ失敗。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Input`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
# Access input-related data and settings for a player.
GetPlayerInput<native><public>(Player:player)<transacts><decides>:player_input
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `プレイヤーで GetPlayerInput[]` → `ok`
