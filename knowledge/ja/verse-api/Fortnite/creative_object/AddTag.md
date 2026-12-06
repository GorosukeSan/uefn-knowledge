# creative_object.AddTag

> 要約: この `creative_object` に `tag` のインスタンスを追加し、そのインスタンス固有の `tag_key` を返す。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Adds a `tag` instance to this object. Returns a `tag_key` that is uniquely associated with the added instance.
AddTag<override><native><final>(Tag:tag)<transacts>:tag_key
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き
- `<final>`: 派生で上書きできない
- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）
