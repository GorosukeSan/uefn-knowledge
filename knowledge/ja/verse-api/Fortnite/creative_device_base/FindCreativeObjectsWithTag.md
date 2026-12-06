# creative_device_base.FindCreativeObjectsWithTag

> 要約: `tag_type` のタグを持つ全クリエイティブオブジェクトの `creative_object_interface` を `generator` で返す。既定構築されたオブジェクトで呼ぶと何も見つからない。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Generates a `creative_object_interface` for every creative object that has any tag of type `tag_type`. Will not find anything if called on a default constructed object.
(InCreativeDevice:creative_device_base).FindCreativeObjectsWithTag<public>(tag_type:castable_subtype(tag))<transacts>:generator(creative_object_interface) = external {}

@deprecated {Message := "Use the overload that takes a tag type instead of a tag instance."}
# DEPRECATED - use corresponding extension methods that takes a tag type instead of a tag instance.
# Generates a `creative_object_interface` for every creative object that has been marked with the specified `Tag`. Will not find anything if called on a default constructed object.
(InCreativeDevice:creative_device_base).FindCreativeObjectsWithTag<public>(Tag:tag)<transacts>:generator(creative_object_interface) = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `creative_device_base` の値に対して `X.FindCreativeObjectsWithTag(...)` と呼ぶ
- `@deprecated {Message := "Use the overload that takes a tag type instead of a tag instance."}`: 非推奨

## 注意点
- タグインスタンスを取るオーバーロードは非推奨
