# tracker_device.Complete

> 要約: CompleteEvent を出し、agent の割り当てを外す。値は変わらず、HasReachedTarget も成功にならない。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# The objective immediately completes.
Complete<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Assign → CompleteEvent を購読して Complete(P)` → `completeEvents=1 reached=false value=0 active=false`
- 片側だけ確認（v44.00 実機）: `Complete を呼ばず、目標 2 に Increment を 2 回して自然に達成させ、CompleteEvent と状態を見る` → `naturalComplete completeEvents=1 reached=true value=2 active=false`
<!-- CHK:BEGIN -->

## 注意点
- 2 人を割り当てて P だけ Complete すると、Q の割り当ては残った。
- 目標まで Increment して自然に達成した場合は、CompleteEvent が 1 回出て、HasReachedTarget は成功し、値は目標のままで、割り当ては外れた。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

complete_example := class(creative_device):
    @editable
    Device:tracker_device = tracker_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Device.CompleteEvent.Subscribe(OnComplete)
        Device.Assign(Agent)
        Device.Complete(Agent)

    OnComplete(Agent:agent):void =
        Print("トラッカー完了")
```
