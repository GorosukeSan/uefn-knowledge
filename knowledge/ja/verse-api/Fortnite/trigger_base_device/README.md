# trigger_base_device

> 要約: 各種トリガーデバイスの基底クラス。派生に `trigger_device` や `perception_trigger_device` などがある。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Base class for various specialized trigger devices. See also: * `trigger_device` * `perception_trigger_device` * `attribute_evaluator_device`
trigger_base_device<public> := class<abstract><epic_internal>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Resets the number of times this device has been activated. This will set `GetTriggerCountRemaining` back to `0`
    (/Fortnite.com/Devices/trigger_base_device:)Reset<public>():void = external {}

    # Sets the maximum amount of times this device can trigger.
    #  * `0` can be used to indicate no limit on trigger count.
    #  * `MaxCount` is clamped between [0,20].
    SetMaxTriggerCount<public>(MaxCount:int):void = external {}

    # Gets the maximum amount of times this device can trigger.
    #  * `0` indicates no limit on trigger count.
    GetMaxTriggerCount<public>()<transacts>:int = external {}

    # Returns the number of times that this device can still be triggered before hitting `GetMaxTriggerCount`.
    # Returns `0` if `GetMaxTriggerCount` is unlimited.
    GetTriggerCountRemaining<public>()<transacts>:int = external {}

    # Sets the time (in seconds) after triggering, before the device can be triggered again (if `MaxTrigger` count allows).
    SetResetDelay<public>(Time:float):void = external {}

    # Gets the time (in seconds) before the device can be triggered again (if `MaxTrigger` count allows).
    GetResetDelay<public>()<transacts>:float = external {}

    # Sets the time (in seconds) which must pass after triggering, before this device informs other external devices that it has been triggered.
    SetTransmitDelay<public>(Time:float):void = external {}

    # Gets the time (in seconds) which must pass after triggering, before this device informs other external devices that it has been triggered.
    GetTransmitDelay<public>()<transacts>:float = external {}
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | このデバイスを有効にする。 |
| [Disable](Disable.md) | このデバイスを無効にする。無効の間は `Trigger` しても発動しない。 |
| [Reset](Reset.md) | 作動した回数を数え直す。残りの回数は、`SetMaxTriggerCount`で決めた上限に戻る（v44.00）。 |
| [SetMaxTriggerCount](SetMaxTriggerCount.md) | 発動できる回数の上限を設定する。`0` は無制限で、指定した値は [0,20] の範囲に収められる。 |
| [GetMaxTriggerCount](GetMaxTriggerCount.md) | このデバイスがトリガーできる最大回数を返す。`0` は回数に上限がないことを表す。 |
| [GetTriggerCountRemaining](GetTriggerCountRemaining.md) | `GetMaxTriggerCount` に達するまでに、あと何回トリガーできるかを返す。`GetMaxTriggerCount` が無制限なら `0` を返す。 |
| [SetResetDelay](SetResetDelay.md) | 発動してから、もう一度発動できるようになるまでの秒数を設定する（回数の上限に達していない場合）。 |
| [GetResetDelay](GetResetDelay.md) | 発動してから、もう一度発動できるようになるまでの秒数を返す（回数の上限に達していない場合）。 |
| [SetTransmitDelay](SetTransmitDelay.md) | 発動してから、外部のデバイスに発動を伝えるまでの秒数を設定する。 |
| [GetTransmitDelay](GetTransmitDelay.md) | 発動してから、外部のデバイスに発動を伝えるまでの秒数を返す。 |

## 注意点
- `Reset`のdigestのコメントには「`GetTriggerCountRemaining`が`0`に戻る」とあります。v44.00で上限を2にして使い切ってから呼ぶと、残りは`0`ではなく2になり、また鳴らせました。
- `<epic_internal>` のためユーザーコードから直接継承・利用できない。
