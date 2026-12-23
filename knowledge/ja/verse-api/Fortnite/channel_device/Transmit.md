# channel_device.Transmit

> 要約: `ReceivedTransmitEvent` を呼び出す。`Agent` を instigator として渡せる。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Calls `ReceivedTransmitEvent`, optionally with `Agent` as the instigator.
Transmit<public>(Agent:?agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# チャンネルに信号を送る。送り主の agent を渡せる（無しでも送れる）。
transmit_example := class(creative_device):
    @editable
    Channel:channel_device = channel_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Channel.Transmit(option{Agent})
```
