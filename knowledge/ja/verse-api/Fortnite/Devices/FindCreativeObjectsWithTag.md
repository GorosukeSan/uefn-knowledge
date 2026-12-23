# Devices.FindCreativeObjectsWithTag

> 要約: `tag_type` のタグを持つ全クリエイティブオブジェクトの `creative_object_interface` を `generator` で返す。シーンにない `entity` で呼ぶと何も見つからない。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Generates a `creative_object_interface` for every creative object that has any tag of type `tag_type`. Will not find anything if called on an `entity` that is not in the scene.
(InEntity:entity).FindCreativeObjectsWithTag<native><public>(tag_type:castable_subtype(tag))<transacts>:generator(creative_object_interface)

@deprecated {Message := "Use the overload that takes a tag type instead of a tag instance."}
# DEPRECATED - use corresponding extension methods that takes a tag type instead of a tag instance.
# Generates a `creative_object_interface` for every creative object that has been marked with the specified `Tag`. Will not find anything if called on an `entity` that is not in the scene.
(InEntity:entity).FindCreativeObjectsWithTag<native><public>(Tag:tag)<transacts>:generator(creative_object_interface)
```

- オーバーロード: 2 個

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `entity` の値に対して `X.FindCreativeObjectsWithTag(...)` と呼ぶ
- `@deprecated {Message := "Use the overload that takes a tag type instead of a tag instance."}`: 非推奨

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `どこにも付けていないタグで、型で探す / 値で探す（entity から）` → `byType=0 byValue=0`

## 注意点
- タグインスタンスを取るオーバーロードは非推奨

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation/Tags }

door_tag := class(tag){}

# シミュレーション entity から、door_tag を持つオブジェクトを探す。
findcreativeobjectswithtag_example := class(creative_device):

    OnBegin<override>()<suspends>:void =
        if (Entity := GetSimulationEntity[]):
            var Count:int = 0
            for (Object : Entity.FindCreativeObjectsWithTag(door_tag)):
                set Count += 1
            Print("door_tag のオブジェクト: {Count} 個")
```
