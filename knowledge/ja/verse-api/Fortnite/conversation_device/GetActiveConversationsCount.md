# conversation_device.GetActiveConversationsCount

> 要約: このデバイスで現在進行中の会話の数を返す。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns the count of currently-active conversations with this device.
GetActiveConversationsCount<public>()<transacts>:int = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# このデバイスで現在進行中の会話の数を返す。
getactiveconversationscount_example := class(creative_device):
    @editable
    Target:conversation_device = conversation_device{}

    OnBegin<override>()<suspends>:void =
        Value := Target.GetActiveConversationsCount()
        Print("GetActiveConversationsCount の値: {Value}")
```
