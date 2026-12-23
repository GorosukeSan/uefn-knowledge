# button_device.GetMaxTriggerCount

> 要約: ボタンが無効になるまでに操作できる最大回数を返す。`0` から `10000` の範囲で、`0` は無制限。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns the maximum amount of times this button can be interacted with before it will be disabled.
# * `GetTriggerMaxCount` will be between `0` and `10000`.
# * `0` indicates no limit on trigger count.
GetMaxTriggerCount<public>()<transacts>:int = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 確認済み（v44.00 実機、GetMaxTriggerCount と GetTriggerCountRemaining の両方で読み返し、負の値も）: `既定 / SetMaxTriggerCount(3) / (-5) の後の Get〜` → `max0=0 remain0=0 max3=3 remain3=3 maxNeg=0`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# ボタンが無効になるまでに操作できる最大回数を返す。`0` から `10000` の範囲で、`0` は無制限。
getmaxtriggercount_example := class(creative_device):
    @editable
    Target:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Value := Target.GetMaxTriggerCount()
        Print("GetMaxTriggerCount の値: {Value}")
```
