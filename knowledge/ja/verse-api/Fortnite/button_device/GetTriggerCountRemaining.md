# button_device.GetTriggerCountRemaining

> 要約: ボタンが無効になるまでにあと何回操作できるかを返す。最大回数が無制限なら `0` を返す。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns the number of times that this button can still be interacted with before it will be disabled. Will return `0` if `GetMaxTriggerCount` is unlimited.
GetTriggerCountRemaining<public>()<transacts>:int = external {}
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

# ボタンが無効になるまでにあと何回操作できるかを返す。最大回数が無制限なら `0` を返す。
gettriggercountremaining_example := class(creative_device):
    @editable
    Target:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Value := Target.GetTriggerCountRemaining()
        Print("GetTriggerCountRemaining の値: {Value}")
```
