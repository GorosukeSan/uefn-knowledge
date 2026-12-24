# trigger_base_device

> 要約: トリガーの仲間に共通する、回数の上限・待ち時間・遅れをまとめた親の型です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
この型を直接作ることはできません（`<epic_internal>`）。`@editable`には、受け継いだ型を書きます。

- [trigger_device](../trigger_device/README.md): 踏む、またはコードの`Trigger`で作動する
- [perception_trigger_device](../perception_trigger_device/README.md): 見た・見られたことで作動する
- [attribute_evaluator_device](../attribute_evaluator_device/README.md): 人の状態が条件に合うかを調べる

作動したことを受け取るイベントは、それぞれの型のページにあります。

## 使い方
何度踏まれても2秒に1回だけ、全部で5回まで作動する罠です。使い切ったら、ボタンで補充します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

limited_trap_device := class(creative_device):

    @editable
    TrapTrigger:trigger_device = trigger_device{}

    @editable
    RefillButton:button_device = button_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        TrapTrigger.SetMaxTriggerCount(5)
        TrapTrigger.SetResetDelay(2.0)
        set Subscriptions = array{RefillButton.InteractedWithEvent.Subscribe(OnRefill)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnRefill(Agent:agent):void =
        # 作動した回数を数え直す
        TrapTrigger.Reset()
```

回数の上限は0〜20で、`0`は無制限です。20回より多く数えたいなら、イベントを受けて自分の変数で数えます。

`GetTriggerCountRemaining`の`0`には、「使い切った」と「上限なし」の2つの意味があります。残り回数を画面に出すなら、先に`GetMaxTriggerCount`が`0`でないかを見ます。

### 待ち時間と遅れ
`SetResetDelay`は、作動してから次に作動できるまでの秒数です。`SetTransmitDelay`は、作動してからほかのデバイスに伝わるまでの秒数です。後者はVerseのイベントも遅らせます。0.5秒にすると、0.2秒後にはまだ届かず、0.8秒後には届いていました（v44.00）。

## 動きと注意点
- 無効の間は、コードから`Trigger`を呼んでも作動しません（v44.00）。
- `Reset`のdigestには「残りの回数が`0`に戻る」とあります。v44.00で上限を2にして使い切ってから呼ぶと、残りは2に戻り、また作動しました。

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
| 関数 | 説明 |
| --- | --- |
| `Enable` | 有効にする。 |
| `Disable` | 無効にする。無効の間は作動しない。 |
| `Reset` | 作動した回数を数え直す。 |
| `SetMaxTriggerCount` | 作動できる回数の上限を決める（0〜20）。`0`は無制限。 |
| `GetMaxTriggerCount` | 作動できる回数の上限を返す。`0`は無制限。 |
| `GetTriggerCountRemaining` | あと何回作動できるかを返す。無制限のときは`0`。 |
| `SetResetDelay` | 次に作動できるまでの秒数を決める。 |
| `GetResetDelay` | 次に作動できるまでの秒数を返す。 |
| `SetTransmitDelay` | 作動してから伝わるまでの秒数を決める。 |
| `GetTransmitDelay` | 作動してから伝わるまでの秒数を返す。 |
