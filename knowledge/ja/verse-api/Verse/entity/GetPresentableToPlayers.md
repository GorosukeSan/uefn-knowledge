# entity.GetPresentableToPlayers

> 要約: 表示を許すプレイヤーの一覧を返す。false は全員。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
# Get the players that this entity is currently be presented to. False = presentable to everyone, array = presentable to no one.
(Entity:entity).GetPresentableToPlayers<native><public>()<transacts>:?[]player
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `@available {MinUploadedAtFNVersion := 3800}`（v38.00 以降にアップロードしたプロジェクトで使える）
- 拡張関数: `entity` の値に対して `X.GetPresentableToPlayers(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `何もしていない entity の GetPresentableToPlayers()` → `false(all)`
