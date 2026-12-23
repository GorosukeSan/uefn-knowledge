# Devices.GetCreativeObjectsWithTag

> 要約: 指定した `Tag` が付いた全クリエイティブオブジェクトの配列を返す。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
@deprecated {Message := "Use `FindCreativeObjectsWithTag` instead."}
# DEPRECATED - use `FindCreativeObjectsWithTag` instead.
# Returns an array containing all creative objects which have been marked with the specified `Tag`.
GetCreativeObjectsWithTag<native><public>(Tag:tag)<transacts>:[]creative_object_interface
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `@deprecated {Message := "Use `FindCreativeObjectsWithTag` instead."}`: 非推奨

## 実機での挙動
- 確認済み（v44.00 実機、付ける前・付けた後・外した後の数と、FindCreativeObjectsWithTag の数の一致）: `タグなし → 検証デバイスに AddTag(A) → GetCreativeObjectsWithTag・GetCreativeObjectsWithTags（必須 A / 必須 A・除外 A / 必須 A と B）・FindCreativeObjectsWithTag の数 → RemoveTag → 数` → `before=0 added tag=1 tags=1 exclude=0 aAndB=0 find=1 | removed=1 tag=0`

## 注意点
- 非推奨。`FindCreativeObjectsWithTag` を使う

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/Simulation/Tags }
using { /UnrealEngine.com/Temporary/Diagnostics }

door_tag := class(tag){}

# タグを持つオブジェクトを配列で返す（非推奨。FindCreativeObjectsWithTag を使う）。
getcreativeobjectswithtag_example := class(creative_device):

    OnBegin<override>()<suspends>:void =
        Objects := GetCreativeObjectsWithTag(door_tag{})
        Print("door_tag のオブジェクト: {Objects.Length} 個")
```
