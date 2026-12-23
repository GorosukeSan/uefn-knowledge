# button_device.SetMaxTriggerCount

> 要約: ボタンが無効になるまでに操作できる最大回数を設定する。`MaxCount` は `0` から `10000` で、`0` は無制限。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the maximum amount of times this button can be interacted with before it will be disabled.
# * `MaxCount` must be between `0` and `10000`.
# * `0` indicates no limit on trigger count.
SetMaxTriggerCount<public>(MaxCount:int):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 確認済み（v44.00 実機、GetMaxTriggerCount と GetTriggerCountRemaining の両方で読み返し、負の値も）: `既定 / SetMaxTriggerCount(3) / (-5) の後の Get〜` → `max0=0 remain0=0 max3=3 remain3=3 maxNeg=0`
<!-- CHK:BEGIN -->

## 注意点
- `MaxCount` は0〜10000

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# ボタンが無効になるまでに操作できる最大回数を設定する。
setmaxtriggercount_example := class(creative_device):
    @editable
    Target:button_device = button_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.SetMaxTriggerCount(3)
```
