# creative_object.RemoveAllTagsExcept

> 要約: `tag_type` 以外のタグインスタンスをすべて削除する。1つでも削除できれば成功し、なければ失敗する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Removes all tag instances that are not of type `tag_type`, succeeds if at least one instance was removed, fails otherwise.
RemoveAllTagsExcept<override><native><final>(tag_type:castable_subtype(tag))<transacts><decides>:void

@available {MinUploadedAtFNVersion := 4300}
# Removes all tag instances that are not of any of the types in `tag_types`, succeeds if at least one instance was removed, fails otherwise.
RemoveAllTagsExcept<override><native><final>(tag_types:[]castable_subtype(tag))<transacts><decides>:void
```

- オーバーロード: 2 個

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き
- `<final>`: 派生で上書きできない
- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: 派生の creative_device（検証デバイス自身）で `AddTag a・b・c → RemoveAllTagsExcept[probe_tag_b] → ContainsTag a / b / c → 後始末` → `removed=1 a=0 b=1 c=0`（creative_object そのものでは未確認）

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /Verse.org/Simulation/Tags }

door_tag := class(tag){}
other_tag := class(tag){}

# 指定した種類以外のタグをすべて外す。
removealltagsexcept_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        Prop.AddTag(door_tag{})
        Prop.AddTag(other_tag{})
        if (Prop.RemoveAllTagsExcept[door_tag]):
            Print("door_tag 以外を外した")
        else:
            Print("外すタグが無かった")
```
