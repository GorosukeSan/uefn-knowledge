# nitro_barrel_spawner_device

> 要約: 飛ばすと爆発し、周りの人や物にニトロを与える樽を出すデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
乗り物のコースの途中や、混戦をかき回す仕掛けに使います。ダメージを与える爆発が欲しい場合の選び方は[wilds_plant_device](../wilds_plant_device/README.md)にあります。

## 使い方
次の例は、爆発するたびに少しずつ遠くへ飛ぶようになる樽です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

growing_barrel_device := class(creative_device):

    @editable
    Barrel:nitro_barrel_spawner_device = nitro_barrel_spawner_device{}

    @editable
    StepMultiplier:float = 0.25

    OnBegin<override>()<suspends>:void =
        Barrel.AllowRespawn()
        Barrel.SetRespawnDelay(10.0)
        var Force:float = 1.0
        loop:
            Barrel.SetLaunchForceMultiplier(Force)
            Barrel.ExplodedEvent.Await()
            set Force = Min(Force + StepMultiplier, 2.0)
```

倍率は0.25〜2.0の範囲に収められるので、上げ続けても2倍で止まります。例では`Min`で同じ上限を付け、手元の値も範囲から外れないようにしています。

### 復活を止める
`DisallowRespawn`を呼ぶと、次の樽は出ません。復活を待っている途中で呼んでも、その回の樽は出なくなります。

## 動きと注意点
- 復活までの時間は0〜1000秒です。待っている途中で`SetRespawnDelay`を呼ぶと、その待ち時間にも効きます。
- `Disable`を呼ぶと、置いてある樽が消え、復活までの待ち時間もリセットされます。`Enable`で新しい樽が出ます。

## 宣言
```verse
# Used to create an environmental prop that applies Nitro to those around it when it is destroyed.
nitro_barrel_spawner_device<public> := class<concrete><final>(creative_device_base):
    # Triggers when an `agent` launches the barrel. Sends the launching `agent`.If the launcher is a non-agent, sends `false`.
    LaunchedEvent<public>:listenable(?agent) = external {}

    # Triggers when the barrel explodes after being launched. Sends the launching `agent`.If the launcher is a non-agent, sends `false`.
    ExplodedEvent<public>:listenable(?agent) = external {}

    # Enables and shows the barrel.Enabling the device when it's disabled will spawn a new barrel.
    Enable<public>():void = external {}

    # Disables and hides the barrel.Disabling the device will remove an existing barrel and reset the respawn delay.
    Disable<public>():void = external {}

    # Succeeds if the barrel is enabled and visible.
    IsEnabled<public>()<transacts><decides>:void = external {}

    # Sets the multiplier applied to the force used when launching.This is clamped between `0.25` and `2.0`.
    SetLaunchForceMultiplier<public>(LaunchForceMultiplier:float):void = external {}

    # Returns the force multiplier to launch the barrel.
    GetLaunchForceMultiplier<public>():float = external {}

    # Allows the barrel to respawn after it explodes, waiting *RespawnDelay* seconds.
    AllowRespawn<public>():void = external {}

    # Prevents the barrel from respawning.The *RespawnDelay* countdown will not start. If the countdown has already started, the barrel will not respawn when it ends.
    DisallowRespawn<public>():void = external {}

    # Succeeds if the barrel has respawn allowed.
    IsRespawnAllowed<public>()<transacts><decides>:void = external {}

    # Sets the delay time to respawn the barrel, clamped between `0.0` and `1000.0` seconds.This will override the delay timer if set during the delay countdown.
    SetRespawnDelay<public>(RespawnDelay:float):void = external {}

    # Returns the delay between exploding and respawning (if allowed), in seconds.
    GetRespawnDelay<public>():float = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `LaunchedEvent` | `listenable(?agent)` | 樽が飛ばされたときに届く。人が飛ばしたのでなければ`false`。 |
| `ExplodedEvent` | `listenable(?agent)` | 飛ばされた樽が爆発したときに届く。渡すのは飛ばした人。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 樽を出して有効にする。 |
| `Disable` | 樽を消して無効にする。 |
| `IsEnabled` | 樽が有効で、見えていれば成功する。 |
| `SetLaunchForceMultiplier` | 飛ばす力の倍率を決める（0.25〜2.0）。 |
| `GetLaunchForceMultiplier` | 飛ばす力の倍率を返す。 |
| `AllowRespawn` | 爆発の後に樽が復活するようにする。 |
| `DisallowRespawn` | 樽が復活しないようにする。 |
| `IsRespawnAllowed` | 復活する設定なら成功する。 |
| `SetRespawnDelay` | 爆発してから復活するまでの秒数を決める（0〜1000）。 |
| `GetRespawnDelay` | 爆発してから復活するまでの秒数を返す。 |
