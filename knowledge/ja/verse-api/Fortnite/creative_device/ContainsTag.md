# creative_device.ContainsTag

> 要約: `tag_type` のタグがこのデバイスに1つでもあれば成功し、なければ失敗する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Succeeds if at least one tag of type `tag_type` is found on this device, fails otherwise.
ContainsTag<override><native><final>(tag_type:castable_subtype(tag))<decides><reads>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- 基底の関数の上書き
- `<final>`: 派生で上書きできない
- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 確認済み（v44.00 実機、ContainsTag と FindCreativeObjectsWithTag）: `AddTag(probe_tag_a{}) → ContainsTag / ContainsAnyTag[a,b] / ContainsAllTags[a,b] / FindCreativeObjectsWithTag(a) の数 → RemoveTag ×2` → `before=0 afterAdd=1 any=1 all=0 found=1 afterRemove=0 removeAgain=0`（実行中に AddTag したタグも Find で見つかる。2 回目の RemoveTag は失敗）
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /Verse.org/Simulation/Tags }

door_tag := class(tag){}
other_tag := class(tag){}

# 指定した種類のタグが付いているかを調べる。
containstag_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        if (Self.ContainsTag[door_tag]):
            Print("door_tag が付いている")
        else:
            Print("door_tag は付いていない")
```
