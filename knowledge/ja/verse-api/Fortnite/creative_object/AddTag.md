# creative_object.AddTag

> 要約: この `creative_object` に `tag` のインスタンスを追加し、そのインスタンス固有の `tag_key` を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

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

## 実機での挙動
- 片側だけ確認（v44.00 実機）: 派生の creative_device（検証デバイス自身）で `AddTag(probe_tag_a{}) → ContainsTag / ContainsAnyTag / ContainsAllTags / FindCreativeObjectsWithTag → RemoveTag ×2` → `before=0 afterAdd=1 any=1 all=0 found=1 afterRemove=0 removeAgain=0`（creative_object そのものでは未確認）

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /Verse.org/Simulation/Tags }

door_tag := class(tag){}
other_tag := class(tag){}

# オブジェクトにタグを付ける。外すときに使う tag_key が返る。
addtag_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        Key := Prop.AddTag(door_tag{})
        if (Prop.ContainsTag[door_tag]):
            Print("door_tag が付いた")
        if (Prop.RemoveTag[Key]):
            Print("door_tag を外した")
```
