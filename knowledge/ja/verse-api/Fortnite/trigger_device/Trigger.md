# trigger_device.Trigger

> 要約: トリガーを発動する（TriggeredEvent が出る。agent を渡すとその agent が発動したことになる）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Triggers this device with `Agent` being passed as the `agent` that triggered the action. Use an `agent` reference when this device is setup to require one (for instance, you want to trigger the device only with a particular `agent`.
Trigger<public>(Agent:agent):void = external {}

# Triggers this device, causing it to activate its `TriggeredEvent` event.
Trigger<public>():void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v43.12 実機）: `TriggeredEvent を購読して Trigger()` → `events=1`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

trigger_example := class(creative_device):
    @editable
    Device:trigger_device = trigger_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Device.Trigger(Agent)
```
