# timer_device.CompleteForAll

> 要約: 全員のタイマーをすぐ終わらせる（SuccessEvent）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Completes the timer for all `agent`s.
CompleteForAll<public>(Agent:agent):void = external {}

# Completes the timer for all `agent`s.
CompleteForAll<public>():void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Start → CompleteForAll → SuccessEvent の回数` → `successEvents=1 activeAfter=10.000000`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

completeforall_example := class(creative_device):
    @editable
    Device:timer_device = timer_device{}

    OnBegin<override>()<suspends>:void =
        Device.SuccessEvent.Subscribe(OnSuccess)
        Device.StartForAll()
        Device.CompleteForAll()

    OnSuccess(Agent:?agent):void =
        Print("全員のタイマー完了")
```
