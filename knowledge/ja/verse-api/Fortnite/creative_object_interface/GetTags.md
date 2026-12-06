# creative_object_interface.GetTags

> 要約: `CreativeObject` のタグを調べられる `tag_view` を返す。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
@deprecated {Message := "Use the `has_tags` interface on the creative object instead of `GetTags`."}
# Returns a queryable `tag_view` which can be used to query the tags on `CreativeObject`.
(CreativeObject:creative_object_interface).GetTags<native><public>()<transacts>:tag_view
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `@deprecated {Message := "Use the `has_tags` interface on the creative object instead of `GetTags`."}`: 非推奨
- 拡張関数: `creative_object_interface` の値に対して `X.GetTags(...)` と呼ぶ

## 注意点
- 非推奨。クリエイティブオブジェクトの `has_tags` インターフェースを使う
