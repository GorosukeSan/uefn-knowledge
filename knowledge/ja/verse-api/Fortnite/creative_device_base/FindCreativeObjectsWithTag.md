# creative_device_base.FindCreativeObjectsWithTag

> 要約: `tag_type` のタグを持つ全クリエイティブオブジェクトの `creative_object_interface` を `generator` で返す。既定構築されたオブジェクトで呼ぶと何も見つからない。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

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

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `AddTag(probe_tag_a{}) → ContainsTag / ContainsAnyTag / ContainsAllTags / FindCreativeObjectsWithTag → RemoveTag ×2` → `before=0 afterAdd=1 any=1 all=0 found=1 afterRemove=0 removeAgain=0`（creative_device の中で `FindCreativeObjectsWithTag(...)` と書いた呼び出し。どの宣言に解決されたかは未確認）

## 注意点
- タグインスタンスを取るオーバーロードは非推奨

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /Verse.org/Simulation/Tags }

door_tag := class(tag){}

# creative_device_base の型（button_device など）から、door_tag を持つオブジェクトを探す。
findcreativeobjectswithtag_example := class(creative_device):
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        for (Object : Button.FindCreativeObjectsWithTag(door_tag)):
            Print("見つけた")
```
