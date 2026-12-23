# creative_device.RemoveTag

> 要約: `tag_key` に対応するタグインスタンスを削除する。削除できれば成功し、できなければ失敗する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Removes the tag instance associated with the `tag_key`, succeeds if an instance was removed, fails otherwise.
RemoveTag<override><native><final>(Key:tag_key)<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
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

# AddTag が返した tag_key に対応するタグを外す。外せたら成功する。
removetag_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Key := Self.AddTag(door_tag{})
        if (Self.RemoveTag[Key]):
            Print("タグを外した")
        else:
            Print("外すタグが無かった")
```
