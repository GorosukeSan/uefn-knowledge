# nitro_hoop_device

> 要約: くぐった人や乗り物を加速させ、ニトロを与える炎のリングです。使われた後のクールダウンをVerseから細かく決められます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
コースの途中に置く加速の仕掛けです。触れた物を上へ跳ね上げるなら[bouncer_device](../bouncer_device/README.md)、Rocket Racingの乗り物だけが相手なら[boost_pad_rocketracing_device](../boost_pad_rocketracing_device/README.md)を選びます。

クールダウンがあるので、「先に通った人だけが得をする」取り合いを作れるのがこのデバイスの持ち味です。

## 使い方
誰かが通ると、少し待ってから（クールダウンの遅れ）、決めた秒数だけ使えなくなります。次の例は、普段は8秒に1回しか使えないリングを、ボタンが押された後の15秒間だけ通り放題にします。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

hoop_bonus_time_device := class(creative_device):

    @editable
    Hoop:nitro_hoop_device = nitro_hoop_device{}

    @editable
    BonusButton:button_device = button_device{}

    @editable
    BonusSeconds:float = 15.0

    OnBegin<override>()<suspends>:void =
        Hoop.SetDefaultCooldownDuration(8.0)
        Hoop.SetCooldownDelay(0.5)
        # クールダウンはデフォルトで無効なので、ここで有効にする
        Hoop.AllowCooldown()
        loop:
            BonusButton.InteractedWithEvent.Await()
            # クールダウン中でも、ここですぐ使えるようになる
            Hoop.DisallowCooldown()
            Sleep(BonusSeconds)
            Hoop.AllowCooldown()
```

遅れを0.5秒にしているのは、すぐ後ろを走る仲間も一緒に通れるようにするためです。`0.0`にすると、最初の1人が通った時点で閉まります。

クールダウンはデフォルトでは無効です（「クールダウンを有効化」（*Enable Cooldown*））。先頭の`AllowCooldown`を忘れると、長さだけ決めてもクールダウンに入りません。

`DisallowCooldown`は、これからのクールダウンを止めるだけではありません。クールダウンの途中なら、その場で使えるようにします。そのため、ボタンを押した瞬間から使えます。

### コードからクールダウンに入れるとき
`StartCooldown(秒数)`は、その1回だけ長さを決めてクールダウンに入れます。クールダウン中に呼ぶと、そこから数えて指定の秒数後に復帰します。いつ戻すかを自分で決めたい場合は、`Disable`と`Enable`を使います。

### 通った人を知るとき
歩いて通れば`PlayerTriggeredEvent`、乗り物なら`VehicleTriggeredEvent`と、イベントが分かれています。両方に反応させるなら、2つともサブスクライブします。乗り物の方は、運転手がいなければ`false`が届きます。

## 動きと注意点
- デフォルトのクールダウンは1〜60秒、遅れは0〜5秒の範囲に収められます。`StartCooldown`の下限は1秒です。
- 遅れが効くのは、人や乗り物が通って始まるクールダウンだけです。`StartCooldown`と`Disable`では、すぐに使えなくなります。
- `CooldownStartEvent`は、`Disable`を呼んだときには届きません。`EnabledEvent`の方は、クールダウンが明けたときにも、`Enable`で戻したときにも届きます。
- 詳細設定の威力に負の値を入れて、一方通行のリングを作る方法もあります（[クラシックデバイスの動きのメモ](../../../uefn/04_Gameplay_Platform/ClassicDeviceBehaviorNotes.md)）。

## 宣言
```verse
# Use to create a flaming hoop that accelerates and applies nitro to players and vehicles.
nitro_hoop_device<public> := class<concrete><final>(creative_device_base):
    # Triggers when a player triggers the device.
    # Sends the triggering `agent`.
    PlayerTriggeredEvent<public>:listenable(agent) = external {}

    # Triggers when a vehicle triggers the device.
    # Sends the driver as the triggering `agent`. If the vehicle has no driver then `false` is returned.
    VehicleTriggeredEvent<public>:listenable(?agent) = external {}

    # Triggers when the device enters the cooldown state, becoming disabled.
    # This is not triggered by manually calling `Disable`.
    CooldownStartEvent<public>:listenable(tuple()) = external {}

    # Triggers when the device becomes enabled after being disabled, potentially through the cooldown state.
    EnabledEvent<public>:listenable(tuple()) = external {}

    # Enable the device. If the device is currently in the cooldown state, this also ends the cooldown state.
    Enable<public>():void = external {}

    # Disable the device. This causes the device to enter the cooldown state until the device is re-enabled by `Enable`, `DisallowCooldown`, or `Enable on Phase`.
    Disable<public>():void = external {}

    # Allow the device to enter the cooldown state after a player or vehicle triggers it.
    AllowCooldown<public>():void = external {}

    # Prevent the device from entering the cooldown state after use. Until `AllowCooldown` is called, triggering the device will not begin cooldown.
    # If the device is currently in the cooldown state, this ends the cooldown state and re-enables the device.
    DisallowCooldown<public>():void = external {}

    # Enter the cooldown state for `Seconds` seconds. If the device is already in the cooldown state, re-enable it after `Seconds` seconds.
    # `Seconds` is clamped to a minimum of `1.0`.
    StartCooldown<public>(Seconds:float):void = external {}

    # Succeeds if the device is currently enabled.
    # The device is not enabled if it is in the cooldown state, or has otherwise been manually disabled.
    IsEnabled<public>()<transacts><decides>:void = external {}

    # Return the default duration of the cooldown state in seconds.
    GetDefaultCooldownDuration<public>():float = external {}

    # Set the default duration of the cooldown state to `Seconds`.
    #  * `Seconds` is clamped between `1.0` and `60.0`.
    SetDefaultCooldownDuration<public>(Seconds:float):void = external {}

    # Return the duration of the cooldown delay in seconds. This is the delay between triggering a cooldown and entering the cooldown phase.
    GetCooldownDelay<public>():float = external {}

    # Set the duration of the cooldown delay to `Seconds`. This is the delay between triggering a cooldown and entering the cooldown phase.
    #  * The cooldown delay does not apply to cooldowns triggered by *StartCooldown* or *Disable*.
    #  * `Seconds` is clamped between `0.0` and `5.0`.
    SetCooldownDelay<public>(Seconds:float):void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `PlayerTriggeredEvent` | `listenable(agent)` | 人が通ったときに届く。通った人を渡す。 |
| `VehicleTriggeredEvent` | `listenable(?agent)` | 乗り物が通ったときに届く。運転手を渡し、いなければ`false`。 |
| `CooldownStartEvent` | `listenable(tuple())` | クールダウンに入ったときに届く。`Disable`では届かない。 |
| `EnabledEvent` | `listenable(tuple())` | 使えない状態から、また使えるようになったときに届く。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 使えるようにする。クールダウンの途中でも終わらせる。 |
| `Disable` | `Enable`などで戻すまで使えなくする。 |
| `AllowCooldown` | 使われたらクールダウンに入るようにする。 |
| `DisallowCooldown` | 使われてもクールダウンに入らないようにする。途中なら終わらせる。 |
| `StartCooldown` | 指定した秒数（1秒以上）だけクールダウンさせる。 |
| `IsEnabled` | 今使えるなら成功する。クールダウン中は失敗する。 |
| `GetDefaultCooldownDuration` | デフォルトのクールダウンの秒数を返す。 |
| `SetDefaultCooldownDuration` | デフォルトのクールダウンの秒数を決める（1〜60）。 |
| `GetCooldownDelay` | 通ってからクールダウンに入るまでの秒数を返す。 |
| `SetCooldownDelay` | 通ってからクールダウンに入るまでの秒数を決める（0〜5）。 |
