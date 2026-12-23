# creative_object.RemoveAllTags

> 要約: `tag_type` のタグインスタンスをすべて削除する。1つでも削除できれば成功し、なければ失敗する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Removes all tag instances of type `tag_type`, succeeds if at least one instance was removed, fails otherwise.
RemoveAllTags<override><native><final>(tag_type:castable_subtype(tag))<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き
- `<final>`: 派生で上書きできない
- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: 派生の creative_device（検証デバイス自身）で `AddTag a ×2・b → RemoveAllTags[probe_tag_a] → ContainsTag a / b → 後始末` → `removed=1 afterA=0 afterB=1`（creative_object そのものでは未確認）

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /Verse.org/Simulation/Tags }

door_tag := class(tag){}
other_tag := class(tag){}

# 指定した種類のタグをすべて外す。
removealltags_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        Prop.AddTag(door_tag{})
        Prop.AddTag(door_tag{})
        if (Prop.RemoveAllTags[door_tag]):
            Print("door_tag をすべて外した")
        else:
            Print("外すタグが無かった")
```
