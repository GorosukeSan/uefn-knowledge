# creative_device.FindCreativeObjectsWithTag

> 要約: `tag_type` のタグを持つ全クリエイティブオブジェクトの `creative_object_interface` を `generator` で返す。既定構築されたオブジェクトで呼ぶと何も見つからない。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Generates a `creative_object_interface` for every creative object that has any tag of type `tag_type`. Will not find anything if called on a default constructed object.
(InCreativeDevice:creative_device).FindCreativeObjectsWithTag<public>(tag_type:castable_subtype(tag))<transacts>:generator(creative_object_interface) = external {}

@deprecated {Message := "Use the overload that takes a tag type instead of a tag instance."}
# DEPRECATED - use corresponding extension methods that takes a tag type instead of a tag instance.
# Generates a `creative_object_interface` for every creative object that has been marked with the specified `Tag`. Will not find anything if called on a default constructed object.
(InCreativeDevice:creative_device).FindCreativeObjectsWithTag<public>(Tag:tag)<transacts>:generator(creative_object_interface) = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `creative_device` の値に対して `X.FindCreativeObjectsWithTag(...)` と呼ぶ
- `@deprecated {Message := "Use the overload that takes a tag type instead of a tag instance."}`: 非推奨

## 実機での挙動
- 確認済み（v44.00 実機、ContainsTag と FindCreativeObjectsWithTag）: `AddTag(probe_tag_a{}) → ContainsTag / ContainsAnyTag[a,b] / ContainsAllTags[a,b] / FindCreativeObjectsWithTag(a) の数 → RemoveTag ×2` → `before=0 afterAdd=1 any=1 all=0 found=1 afterRemove=0 removeAgain=0`（実行中に AddTag したタグも Find で見つかる。2 回目の RemoveTag は失敗）

## 注意点
- タグインスタンスを取るオーバーロードは非推奨

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /Verse.org/Simulation/Tags }

door_tag := class(tag){}

# このデバイスから、door_tag を持つオブジェクトを探す。
findcreativeobjectswithtag_example := class(creative_device):

    OnBegin<override>()<suspends>:void =
        var Count:int = 0
        for (Object : FindCreativeObjectsWithTag(door_tag)):
            set Count += 1
        Print("door_tag のオブジェクト: {Count} 個")
```
