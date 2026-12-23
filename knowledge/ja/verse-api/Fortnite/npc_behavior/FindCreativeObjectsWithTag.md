# npc_behavior.FindCreativeObjectsWithTag

> 要約: `tag_type`のタグを持つすべてのクリエイティブオブジェクトを`generator(creative_object_interface)`として返す。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`

## 宣言
```verse
# Generates a `creative_object_interface` for every creative object that has any tag of type `tag_type`. Will not find anything if called on an `npc_behavior` that is not simulating.
(InNPCBehavior:npc_behavior).FindCreativeObjectsWithTag<native><public>(tag_type:castable_subtype(tag))<transacts>:generator(creative_object_interface)

@available {MinUploadedAtFNVersion := 3300}
@deprecated {Message := "Use the overload that takes a tag type instead of a tag instance."}
# DEPRECATED - use corresponding extension methods that takes a tag type instead of a tag instance.
# Generates a `creative_object_interface` for every creative object that has been marked with the specified `Tag`. Will not find anything if called on an `npc_behavior` that is not simulating.
(InNPCBehavior:npc_behavior).FindCreativeObjectsWithTag<native><public>(Tag:tag)<transacts>:generator(creative_object_interface)
```

- オーバーロード: 2 個

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `npc_behavior` の値に対して `X.FindCreativeObjectsWithTag(...)` と呼ぶ
- `@available {MinUploadedAtFNVersion := 3300}`（v33.00 以降にアップロードしたプロジェクトで使える）
- `@deprecated {Message := "Use the overload that takes a tag type instead of a tag instance."}`: 非推奨

## 注意点
- シミュレーション中でない`npc_behavior`で呼ぶと何も見つからない。`tag`インスタンスを取るオーバーロードは非推奨で、タグの型を取るほうを使う。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/AI }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }
using { /Verse.org/Simulation/Tags }
using { /UnrealEngine.com/Temporary/Diagnostics }

patrol_point_tag := class(tag){}

findcreativeobjectswithtag_behavior := class(npc_behavior):
    OnBegin<override>()<suspends>:void =
        for (Point : FindCreativeObjectsWithTag(patrol_point_tag)):
            Print("巡回点を見つけた")
```
