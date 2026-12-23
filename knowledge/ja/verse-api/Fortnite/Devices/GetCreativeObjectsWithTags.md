# Devices.GetCreativeObjectsWithTags

> 要約: `SearchCriteria` に一致するタグを持つクリエイティブオブジェクトの配列を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
@deprecated {Message := "Use `FindCreativeObjectsWithTag` instead."}
# DEPRECATED - use `FindCreativeObjectsWithTag` instead.
# Returns an array containing creative objects which have tag(s) matching the specified `SearchCriteria`.
GetCreativeObjectsWithTags<native><public>(SearchCriteria:tag_search_criteria)<transacts>:[]creative_object_interface
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `@deprecated {Message := "Use `FindCreativeObjectsWithTag` instead."}`: 非推奨

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `タグなし → 検証デバイスに AddTag(A) → GetCreativeObjectsWithTag・GetCreativeObjectsWithTags（必須 A / 必須 A・除外 A / 必須 A と B）・FindCreativeObjectsWithTag の数 → RemoveTag → 数` → `before=0 added tag=1 tags=1 exclude=0 aAndB=0 find=1 | removed=1 tag=0`

## 注意点
- 非推奨。`FindCreativeObjectsWithTag` を使う
